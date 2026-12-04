import { Injectable, computed, inject, signal } from '@angular/core';
import { CatalogoComercialService } from './catalogo-comercial.service';
import { ComercioConectadoService } from './comercio-conectado.service';
import { ProductoDemo, VarianteDemo } from '../data/productos-demo';
export interface LineaInvitada { sku:string; cantidad:number; }
const CLAVE='sienna-bolsa-invitado-v1';
export function leerBolsaInvitada(raw:string|null):LineaInvitada[]{
  try { const v=JSON.parse(raw||'[]'); if(!Array.isArray(v))return []; const ids=new Set<string>();return v.filter((x:LineaInvitada)=>{if(!x||typeof x.sku!=='string'||!/^SIENNA-\d+-V\d+$/i.test(x.sku)||!Number.isSafeInteger(x.cantidad)||x.cantidad<1||x.cantidad>999||ids.has(x.sku))return false;ids.add(x.sku);return true;}).slice(0,100).map(x=>({sku:x.sku,cantidad:x.cantidad})); }catch{return [];}
}
@Injectable({providedIn:'root'})
export class BolsaInvitadoService {
  private readonly catalogo=inject(CatalogoComercialService);
  private readonly comercio=inject(ComercioConectadoService);
  private readonly datos=signal<LineaInvitada[]>(this.leer());
  readonly lineas=this.datos.asReadonly();
  readonly busy=signal(false);readonly mensaje=signal('');
  readonly unidades=computed(()=>this.lineas().reduce((s,l)=>s+l.cantidad,0));
  readonly articulos=computed(()=>this.lineas().map(l=>{const p=this.catalogo.publicados().find(x=>!x.demo&&x.variantes.some(v=>v.sku===l.sku));const v=p?.variantes.find(x=>x.sku===l.sku);return {...l,p,v,subtotal:(v?.precio||0)*l.cantidad};}));
  readonly subtotal=computed(()=>this.articulos().reduce((s,l)=>s+l.subtotal,0));
  readonly valida=computed(()=>this.articulos().every(l=>!!l.v?.disponible&&l.v.stock>=l.cantidad));
  private leer(){try{return leerBolsaInvitada(sessionStorage.getItem(CLAVE));}catch{return [];}}
  private guardar(v:LineaInvitada[]){this.datos.set(v);try{sessionStorage.setItem(CLAVE,JSON.stringify(v));}catch{/* En memoria si el navegador bloquea almacenamiento. */}}
  agregar(p:ProductoDemo,v:VarianteDemo,cantidad:number):boolean {
    if(this.busy()||this.comercio.cuenta()||p.demo||!this.catalogo.conectado()||!v.sku||!Number.isSafeInteger(cantidad)||cantidad<1||!this.catalogo.publicados().some(x=>!x.demo&&x.id===p.id&&x.variantes.some(y=>y.sku===v.sku&&y.backendId===v.backendId)))return false;
    return this.cambiar(v.sku,(this.lineas().find(x=>x.sku===v.sku)?.cantidad||0)+cantidad);
  }
  cambiar(sku:string,cantidad:number):boolean {
    if(this.busy()||!Number.isSafeInteger(cantidad)||cantidad<1||cantidad>999)return false;
    const v=this.catalogo.publicados().filter(p=>!p.demo).flatMap(p=>p.variantes).find(x=>x.sku===sku);
    const anterior=this.lineas().find(l=>l.sku===sku);
    if((!v?.disponible||cantidad>v.stock)&&!(anterior&&cantidad<anterior.cantidad)){this.mensaje.set('No hay existencias suficientes para esa cantidad.');return false;}
    const prev=this.lineas(); if(!prev.some(l=>l.sku===sku)&&prev.length>=100)return false;
    this.guardar([...prev.filter(l=>l.sku!==sku),{sku,cantidad}]);this.mensaje.set('');return true;
  }
  quitar(sku:string){if(!this.busy()){this.guardar(this.lineas().filter(l=>l.sku!==sku));this.mensaje.set('');}}
  /** Unión idempotente: conserva la mayor cantidad por SKU, no suma dos bolsas. */
  async incorporar():Promise<boolean>{
    const cuenta=this.comercio.cuenta();if(!cuenta||this.busy()||!this.catalogo.conectado()||this.catalogo.loading())return false;
    this.busy.set(true);this.mensaje.set('');
    try{
      if(!await this.comercio.cargarCarrito()||this.comercio.cuenta()!==cuenta)throw new Error('No se pudo consultar tu bolsa.');
      for(const l of this.articulos()){
        if(this.comercio.cuenta()!==cuenta)throw new Error('La sesión cambió.');
        if(!l.p||!l.v?.backendId||!l.v.disponible||l.cantidad>l.v.stock)continue;
        const actual=this.comercio.carrito().dato?.items.find(x=>x.variant_id===l.v!.backendId);
        const objetivo=Math.max(actual?.quantity||0,l.cantidad);
        if(objetivo>l.v.stock)continue;
        const ok=actual?.quantity===objetivo?true:actual?await this.comercio.cambiar(actual.id,objetivo):await this.comercio.agregar(l.p,l.v,objetivo);
        if(this.comercio.cuenta()!==cuenta)throw new Error('La sesión cambió.');
        if(!ok)throw new Error('No se confirmó la incorporación. Actualiza e inténtalo de nuevo.');
        const verificada=this.comercio.carrito().dato?.items.find(x=>x.variant_id===l.v!.backendId);
        if(!verificada||verificada.quantity<objetivo)throw new Error('El servidor no confirmó la cantidad solicitada.');
        this.guardar(this.lineas().filter(x=>x.sku!==l.sku));
      }
      this.mensaje.set(this.lineas().length?'Hay prendas pendientes por disponibilidad. Revisa sus cantidades o elimínalas.':'Tus prendas ya están guardadas en tu cuenta.');return !this.lineas().length;
    }catch(e){this.mensaje.set(e instanceof Error?e.message:'No se pudo incorporar la bolsa.');return false;}
    finally{this.busy.set(false);}
  }
}
