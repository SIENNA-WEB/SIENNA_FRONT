import { Injectable, inject, signal } from '@angular/core';
import { CatalogoGestionDemoService } from './catalogo-gestion-demo.service';
import { CatalogoComercialService } from './catalogo-comercial.service';
import { TIENDA_REAL } from './modo-tienda';
import { CompraDemoService } from './compra-demo.service';
import { ESTILOS, OCASIONES, Look, LookGuardado, PiezaLook, PreferenciasStyle, ReferenciaPieza, combinables, tipoPrenda, compatibilidadColor, generarLooks, preferenciasIniciales, variantesElegibles } from '../data/style-studio';
import type { ProductoDemo } from '../data/productos-demo';
const KEY='sienna.style-studio.demo.v1';
function leer():{preferencias:PreferenciasStyle|null;guardados:LookGuardado[];vistos:number[]} {
  const vacio={preferencias:null,guardados:[],vistos:[]};
  try {
    const raw=JSON.parse(sessionStorage.getItem(KEY)||'null'); if(!raw)return vacio;
    const p=raw.preferencias;
    const strings=(x:unknown):x is string[]=>Array.isArray(x)&&x.every(v=>typeof v==='string');
    const preferencias=p&&['Mujer','Hombre','Infantil'].includes(p.categoria)&&strings(p.estilos)&&p.estilos.every((s:string)=>ESTILOS.some(e=>e===s))&&strings(p.subcategorias)&&strings(p.colores)&&typeof p.tallaSuperior==='string'&&typeof p.tallaInferior==='string'&&OCASIONES.includes(p.ocasion)&&Number.isFinite(p.presupuesto)&&p.presupuesto>0?p as PreferenciasStyle:null;
    const guardados=Array.isArray(raw.guardados)?raw.guardados.filter((l:LookGuardado)=>typeof l?.id==='string'&&Array.isArray(l.piezas)&&l.piezas.length>=1&&l.piezas.length<=3&&l.piezas.every(p=>Number.isSafeInteger(p?.productoId)&&typeof p?.varianteId==='string')).slice(0,20):[];
    const vistos=Array.isArray(raw.vistos)?raw.vistos.filter(Number.isSafeInteger).slice(0,12):[];
    return {preferencias,guardados,vistos};
  } catch{return vacio;}
}
@Injectable({providedIn:'root'})
export class StyleStudioService {
  private readonly catalogo=inject(CatalogoGestionDemoService);
  private readonly real=inject(TIENDA_REAL)?inject(CatalogoComercialService):null;
  private publicados(){return this.real?this.real.publicados():this.catalogo.publicados();}
  private readonly compra=inject(CompraDemoService);
  private readonly inicial=leer();
  private readonly prefState=signal<PreferenciasStyle|null>(this.inicial.preferencias);
  private readonly guardadosState=signal<LookGuardado[]>(this.inicial.guardados);
  private readonly vistosState=signal<number[]>(this.inicial.vistos);
  readonly preferencias=this.prefState.asReadonly();
  readonly guardados=this.guardadosState.asReadonly();
  readonly vistos=this.vistosState.asReadonly();
  private persistir(){try{sessionStorage.setItem(KEY,JSON.stringify({preferencias:this.preferencias(),guardados:this.guardados(),vistos:this.vistos()}));}catch{/* La sesión Angular sigue funcionando. */}}
  guardarPreferencias(p:PreferenciasStyle){this.prefState.set({...p,estilos:[...p.estilos],colores:[...p.colores],subcategorias:[...p.subcategorias]});this.persistir();}
  limpiar(){this.prefState.set(null);this.guardadosState.set([]);this.vistosState.set([]);this.persistir();}
  registrarVista(id:number){if(this.vistos()[0]===id)return;this.vistosState.update(xs=>[id,...xs.filter(x=>x!==id)].slice(0,12));this.persistir();}
  generar(p:PreferenciasStyle,ancla?:number){return generarLooks(this.publicados(),p,ancla);}
  paraTi():ProductoDemo[]{const pref=this.preferencias();if(!pref)return [];const ids=[...new Set(this.generar(pref).flatMap(l=>l.piezas.map(p=>p.producto.id)))];return ids.map(id=>this.publicados().find(p=>p.id===id)!).filter(Boolean).slice(0,8);}
  complementos(p:ProductoDemo,color:string):ProductoDemo[]{return this.publicados().filter(x=>(combinables(p,x)||(p.id!==x.id&&p.categoria===x.categoria&&((tipoPrenda(p)==='capa'&&['superior','inferior'].includes(tipoPrenda(x)))||(tipoPrenda(x)==='capa'&&['superior','inferior'].includes(tipoPrenda(p))))))&&x.variantes.some(v=>v.stock>0&&v.disponible)).sort((a,b)=>Math.max(...b.variantes.filter(v=>v.stock>0).map(v=>compatibilidadColor(color,v.color)))-Math.max(...a.variantes.filter(v=>v.stock>0).map(v=>compatibilidadColor(color,v.color)))).slice(0,3);}
  referencias(piezas:PiezaLook[]):ReferenciaPieza[]{return piezas.map(p=>({productoId:p.producto.id,varianteId:p.variante.id}));}
  resolver(refs:ReferenciaPieza[]):PiezaLook[]|null {
    const piezas:PiezaLook[]=[];
    for(const r of refs){const producto=this.publicados().find(p=>p.id===r.productoId);const variante=producto?.variantes.find(v=>v.id===r.varianteId&&v.stock>0&&v.disponible);if(!producto||!variante)return null;piezas.push({producto,variante});}
    return piezas.length?piezas:null;
  }
  nombreGuardado(l:LookGuardado):string{return l.piezas.map(r=>(this.real?this.real.publicados():this.catalogo.todos()).find(p=>p.id===r.productoId)?.nombre??'Prenda retirada').join(' + ');}
  toggleGuardado(piezas:PiezaLook[]):string {
    const refs=this.referencias(piezas);const id=refs.map(r=>r.varianteId).sort().join('|');
    if(this.guardados().some(l=>l.id===id))this.guardadosState.update(xs=>xs.filter(l=>l.id!==id));
    else if(this.resolver(refs))this.guardadosState.update(xs=>[{id,piezas:refs},...xs].slice(0,20));
    this.persistir();return id;
  }
  quitarGuardado(id:string){this.guardadosState.update(xs=>xs.filter(l=>l.id!==id));this.persistir();}
  agregarLook(piezas:PiezaLook[],presupuesto?:number):string|null {
    const vigentes=this.resolver(this.referencias(piezas));if(!vigentes)return 'Alguna prenda ya no está disponible. Actualiza tu selección.';
    if(vigentes.some((p,i)=>p.variante.precio!==piezas[i].variante.precio))return 'El precio cambió. Vuelve a consultar el look.';
    if(presupuesto!==undefined&&vigentes.reduce((s,p)=>s+p.variante.precio,0)>presupuesto)return 'El look supera tu presupuesto.';
    return this.compra.agregarLote(vigentes.map(p=>({producto:p.producto,color:p.variante.color,talla:p.variante.talla,cantidad:1})));
  }
}
