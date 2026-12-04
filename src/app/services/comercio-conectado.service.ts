import { Injectable, inject, computed, effect, linkedSignal, untracked, Injector, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IntegrationApi, CuentaApi, CarritoApi, FavoritoApi, mensajeApi } from './integration-api.service';
import { CatalogoComercialService } from './catalogo-comercial.service';
import { ProductoDemo, VarianteDemo } from '../data/productos-demo';
interface Estado<T> { dato:T|null; busy:boolean; error:string; }
const inicial=<T>():Estado<T>=>({dato:null,busy:false,error:''});
const idValido=(id:number|undefined):id is number=>Number.isSafeInteger(id)&&Number(id)>0;
export function validarCarrito(c:CarritoApi):CarritoApi {
  if(!c||!idValido(c.id)||!Array.isArray(c.items)||!c.totals||c.totals.currency!=='MXN'||!Number.isFinite(c.totals.total)||c.totals.total<0||!Number.isFinite(c.totals.subtotal)||c.totals.subtotal<0||!Number.isSafeInteger(c.totals.items_count)||c.totals.items_count<0||c.items.some(i=>!idValido(i.variant_id)||i.id!==i.variant_id||!idValido(i.product_id)||!Number.isSafeInteger(i.quantity)||i.quantity<1||!Number.isFinite(i.unit_price)||i.unit_price<0||!Number.isFinite(i.subtotal)||i.subtotal<0||!Number.isSafeInteger(i.stock)||i.stock<0||typeof i.available!=='boolean')||new Set(c.items.map(i=>i.id)).size!==c.items.length)throw new Error('Formato de carrito incompatible. Actualiza antes de continuar.');
  return c;
}
export function carritoListoParaPago(c:CarritoApi|null):boolean {
  return !!c&&c.items.length>0&&c.items.every(i=>i.available&&i.quantity<=i.stock);
}
const CLAVE_FAVORITOS='sienna-favoritos-invitado-v1';
export function leerFavoritosInvitado(raw:string|null):number[]{
  try{const v=JSON.parse(raw||'[]');return Array.isArray(v)?[...new Set<number>(v.filter((x:unknown)=>typeof x==='number'&&Number.isSafeInteger(x)&&x>0))].slice(0,100):[];}catch{return [];}
}
@Injectable({providedIn:'root'})
export class ComercioConectadoService {
  private readonly injector=inject(Injector);
  private readonly http=inject(HttpClient,{optional:true});
  private readonly catalogo=inject(CatalogoComercialService);
  private get api():IntegrationApi|null {return this.http?this.injector.get(IntegrationApi):null;}
  readonly cuenta=computed(()=>this.api?.esCliente()?this.api.cuenta():null);
  private readonly f=linkedSignal<CuentaApi|null,Estado<FavoritoApi[]>>({source:this.cuenta,computation:()=>inicial()});
  private readonly c=linkedSignal<CuentaApi|null,Estado<CarritoApi>>({source:this.cuenta,computation:()=>inicial()});
  private readonly invitados=signal<number[]>(this.leerInvitados());
  readonly favoritosInvitado=this.invitados.asReadonly();
  readonly fusionando=signal(false);
  readonly avisoFavoritos=signal('');
  private leerInvitados(){try{return leerFavoritosInvitado(sessionStorage.getItem(CLAVE_FAVORITOS));}catch{return [];}}
  private guardarInvitados(ids:number[]){this.invitados.set(ids);try{sessionStorage.setItem(CLAVE_FAVORITOS,JSON.stringify(ids));}catch{/* Memoria temporal. */}}
  readonly favoritos=this.f.asReadonly(); readonly carrito=this.c.asReadonly();
  constructor(){effect(()=>{const conectado=this.catalogo.conectado();const cuenta=this.cuenta();const listos=this.catalogo.publicados().length>0;if(conectado&&cuenta&&listos)untracked(()=>{void this.incorporarFavoritosInvitado();});});}
  contiene(p:ProductoDemo){return !p.demo&&(this.cuenta()?!!this.f().dato?.some(f=>f.product_id===p.backendId):this.invitados().includes(p.id));}
  private productoReal(p:ProductoDemo){return this.catalogo.conectado()&&!p.demo&&idValido(p.backendId)&&this.catalogo.publicados().some(x=>!x.demo&&x.id===p.id&&x.backendId===p.backendId);}
  private validarFavoritos(items:FavoritoApi[]){if(!Array.isArray(items)||items.some(x=>!idValido(x.id)||!idValido(x.product_id))||new Set(items.map(x=>x.product_id)).size!==items.length)throw new Error('Formato de favoritos incompatible.');return items;}
  async cargarFavoritos(){return this.operar(this.f,async api=>this.validarFavoritos((await api.favoritos()).items));}
  async incorporarFavoritosInvitado():Promise<boolean>{
    const cuenta=this.cuenta();if(!cuenta||this.fusionando())return false;
    this.fusionando.set(true);this.avisoFavoritos.set('');
    try{
      if(!await this.cargarFavoritos()||this.cuenta()!==cuenta)return false;
      for(const id of this.invitados()){
        if(this.cuenta()!==cuenta)return false;
        const p=this.catalogo.publicados().find(x=>x.id===id&&!x.demo);
        if(!p||!this.productoReal(p))continue;
        if(!this.contiene(p)){
          const previo=this.f().dato!;
          const ok=await this.operar(this.f,async api=>{const nuevo=await api.agregarFavorito(p.backendId!);if(nuevo.product_id!==p.backendId)throw new Error('Respuesta de favorito incompatible.');return this.validarFavoritos([...previo,nuevo]);});
          if(!ok||this.cuenta()!==cuenta)return false;
        }
        this.guardarInvitados(this.invitados().filter(x=>x!==id));
      }
      return !this.invitados().length;
    }finally{this.fusionando.set(false);if(this.cuenta()===cuenta&&this.invitados().length)this.avisoFavoritos.set('Hay favoritos de invitado pendientes. Vuelve a intentar guardarlos en tu cuenta.');}
  }
  async alternarFavorito(p:ProductoDemo){
    if(!this.productoReal(p)||this.fusionando())return false;
    if(!this.cuenta()){
      const ids=this.invitados();if(!ids.includes(p.id)&&ids.length>=100)return false;
      this.guardarInvitados(ids.includes(p.id)?ids.filter(id=>id!==p.id):[...ids,p.id]);return true;
    }
    if(!this.f().dato)return false;
    const previo=this.f().dato!;const existente=previo.find(f=>f.product_id===p.backendId);
    return this.operar(this.f,async api=>{if(existente){await api.quitarFavorito(existente.id);return previo.filter(f=>f.id!==existente.id);}const nuevo=await api.agregarFavorito(p.backendId!);if(nuevo.product_id!==p.backendId)throw new Error('Respuesta de favorito incompatible.');return this.validarFavoritos([...previo,nuevo]);});
  }
  async cargarCarrito(){return this.operar(this.c,async api=>validarCarrito(await api.carrito()));}
  async agregar(p:ProductoDemo,v:VarianteDemo,qty:number){
    if(this.c().error||!this.productoReal(p)||!idValido(v.backendId)||!p.variantes.some(x=>x.backendId===v.backendId&&x.sku===v.sku)||!Number.isSafeInteger(qty)||qty<1||qty>v.stock||!v.disponible)return false;
    return this.operar(this.c,async api=>validarCarrito(await api.agregarArticulo(v.backendId!,qty)));
  }
  async cambiar(id:number,qty:number){const item=this.c().dato?.items.find(i=>i.id===id);if(!item||!Number.isSafeInteger(qty)||qty<1||qty>item.stock)return false;return this.operar(this.c,async api=>validarCarrito(await api.modificarArticulo(id,qty)));}
  async quitar(id:number){if(!this.c().dato?.items.some(i=>i.id===id))return false;return this.operar(this.c,async api=>{await api.quitarArticulo(id);return validarCarrito(await api.carrito());});}
  private async operar<T>(estado:{():Estado<T>;set(v:Estado<T>):void},accion:(api:IntegrationApi)=>Promise<T>):Promise<boolean>{
    const cuenta=this.cuenta(),api=this.api;if(!cuenta||!api||estado().busy)return false;
    estado.set({...estado(),busy:true,error:''});
    try{const dato=await accion(api);if(this.cuenta()!==cuenta)return false;estado.set({dato,busy:false,error:''});return true;}
    catch(e){if(this.cuenta()===cuenta)estado.set({dato:null,busy:false,error:mensajeApi(e)+' Actualiza para confirmar el estado.'});return false;}
  }
}
