import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, timeout } from 'rxjs';
import { PRODUCTOS_DEMO, ProductoDemo, VarianteDemo, ImagenProductoDemo } from '../data/productos-demo';
import { CATEGORIAS_CATALOGO, CategoriaProducto } from '../data/catalogo-taxonomia';
import { ESTILOS, OCASIONES, type Estilo, type Ocasion } from '../data/style-studio';
import { CatalogoGestionDemoService } from './catalogo-gestion-demo.service';
import { TIENDA_REAL } from './modo-tienda';
import { mensajeApi } from './integration-api.service';
import { siennaApiOrigin, siennaApiUrl } from './api-url';

export interface VarianteLaravel { id:number; sku:string; size:string; color:string; price:string|number; stock:number; available:boolean; }
export interface ImagenLaravel { id:number; variant_id:number|null; url:string; alt?:string|null; sort_order:number; is_primary:boolean; }
export interface ProductoLaravel { id:number; name:string; description:string; active:boolean; category:{id:number;name:string}; tags:{name:string}[]; variants:VarianteLaravel[]; images:ImagenLaravel[]; styles?:string[]|null; occasions?:string[]|null; seasons?:string[]|null; }
interface PaginaLaravel { items:ProductoLaravel[]; meta:{current_page:number;last_page:number;total:number;per_page:number}; }
const MARKER='catalogo-sienna-v62';
function atributosEnumerados<T extends string>(value:unknown,allowed:readonly T[],field:string):T[] {
  if(value==null)return [];
  if(!Array.isArray(value)||value.length>20)throw new Error(`Atributo Laravel incompatible: ${field}.`);
  const result:T[]=[];
  for(const entry of value){
    if(typeof entry!=='string')throw new Error(`Atributo Laravel incompatible: ${field}.`);
    const match=allowed.find(option=>option===entry);
    if(match===undefined||result.includes(match))throw new Error(`Atributo Laravel incompatible: ${field}.`);
    result.push(match);
  }
  return result;
}
function temporadasLaravel(value:unknown):string[] {
  if(value==null)return [];
  if(!Array.isArray(value)||value.length>10)throw new Error('Atributo Laravel incompatible: seasons.');
  const result:string[]=[];
  for(const entry of value){
    if(typeof entry!=='string'||!entry.trim()||entry.length>50||result.includes(entry))throw new Error('Atributo Laravel incompatible: seasons.');
    result.push(entry);
  }
  return result;
}
export function imagenLaravel(url:unknown, apiOrigin=siennaApiOrigin()):string {
  if(typeof url!=='string')return '/imagenes/sin-imagen.svg';
  try { const u=new URL(url,'http://localhost'); const path=/^\/storage\/products\/[\w/.-]+\.(webp|png|jpe?g|avif)$/i.test(u.pathname)&&!u.pathname.includes('..')?u.pathname:''; return path?(apiOrigin?new URL(path,apiOrigin).href:path):'/imagenes/sin-imagen.svg'; }
  catch{return '/imagenes/sin-imagen.svg';}
}
/** Los IDs de navegación editorial no son IDs de Laravel. El SKU enlaza ambos catálogos. */
export function adaptarCatalogo(items:ProductoLaravel[]):ProductoDemo[] {
  const resultado:ProductoDemo[]=[];
  const ids=new Set<number>(), backendIds=new Set<number>(), variants=new Set<number>();
  for(const p of items){
    if(!Array.isArray(p.tags)||!p.tags.some(t=>t.name===MARKER)||!p.active)continue;
    if(!Array.isArray(p.variants)||!p.variants.length||!Array.isArray(p.images)||!Number.isSafeInteger(p.id)||p.id<=0||backendIds.has(p.id))throw new Error('Producto Laravel incompatible.');
    const sku=/^SIENNA-(\d+)-V\d+$/i.exec(p.variants[0].sku);
    const base=PRODUCTOS_DEMO.find(x=>x.id===Number(sku?.[1]));
    const categoria=p.category?.name as CategoriaProducto;
    const sub=p.tags.find(t=>t.name.startsWith('subcategoria:'))?.name.slice('subcategoria:'.length);
    if(!base||ids.has(base.id)||!sub||!CATEGORIAS_CATALOGO.some(c=>c.nombre===categoria&&c.subcategorias.some(s=>s.id===sub)))throw new Error('Identidad o taxonomía del lote incompatible.');
    const estilos=atributosEnumerados<Estilo>(p.styles,ESTILOS,'styles');
    const ocasiones=atributosEnumerados<Ocasion>(p.occasions,OCASIONES,'occasions');
    const temporadas=temporadasLaravel(p.seasons);
    const vs:VarianteDemo[]=p.variants.map(v=>{
      const k=/^SIENNA-(\d+)-V(\d+)$/i.exec(v.sku); const precio=Number(v.price);
      if(!k||Number(k[1])!==base.id||!Number.isSafeInteger(v.id)||v.id<=0||variants.has(v.id)||!v.size||!v.color||!Number.isFinite(precio)||precio<=0||!Number.isSafeInteger(v.stock)||v.stock<0||typeof v.available!=='boolean')throw new Error('Variante Laravel incompatible.');
      variants.add(v.id);
      return {id:`demo-${String(base.id).padStart(2,'0')}-v${Number(k[2])}`,backendId:v.id,sku:v.sku,talla:v.size,color:v.color,precio,stock:v.available?v.stock:0,disponible:v.available&&v.stock>0};
    });
    if(new Set(vs.map(v=>v.id)).size!==vs.length)throw new Error('SKU duplicado en catálogo.');
    const fotos:ImagenProductoDemo[]=[...p.images].sort((a,b)=>a.sort_order-b.sort_order).flatMap(im=>{
      const src=imagenLaravel(im.url); const color=vs.find(v=>v.backendId===im.variant_id)?.color;
      if(!color||src==='/imagenes/sin-imagen.svg')return [];
      const alt=im.alt||`${p.name} · ${color}`;
      const vista= /posterior|espalda/i.test(alt)?'posterior':/detalle|tejido/i.test(alt)?'detalle':'frontal';
      return [{src,alt,color,vista} as ImagenProductoDemo];
    });
    ids.add(base.id);backendIds.add(p.id);
    resultado.push({...base,id:base.id,backendId:p.id,demo:false,nombre:p.name,descripcion:p.description,categoria,subcategoria:sub,recomendacion:{...base.recomendacion,estilos,ocasiones},temporadas,precio:Math.min(...vs.map(v=>v.precio)),color:vs.some(v=>v.color===base.color)?base.color:vs[0].color,tallas:[...new Set(vs.map(v=>v.talla))],variantes:vs,imagenes:fotos});
  }
  return resultado.sort((a,b)=>a.id-b.id);
}
@Injectable({providedIn:'root'})
export class CatalogoComercialService {
  private readonly demo=inject(CatalogoGestionDemoService);
  private readonly http=inject(HttpClient,{optional:true});
  private readonly real=signal<ProductoDemo[]>([]);
  readonly tiendaReal=inject(TIENDA_REAL);
  private readonly modo=signal(false);
  readonly conectado=this.modo.asReadonly();
  readonly revision=signal(0);
  readonly loading=signal(false);
  readonly error=signal('');
  readonly publicados=computed(()=>this.conectado()?this.real():this.demo.publicados());
  readonly categorias=computed(()=>this.conectado()?CATEGORIAS_CATALOGO:this.demo.categorias());
  constructor(){if(this.tiendaReal)void this.activar();}
  async activar(){ if(!this.conectado()){this.modo.set(true);this.revision.update(n=>n+1);} await this.recargar(); }
  desactivar(){if(this.tiendaReal)return;this.revision.update(n=>n+1);this.modo.set(false);this.real.set([]);this.loading.set(false);this.error.set('');}
  async recargar(){
    if(!this.conectado()||this.loading())return;
    const revision=this.revision();this.loading.set(true);this.error.set('');this.real.set([]);
    try{
      if(!this.http)throw new Error('No está configurado el cliente HTTP.');
      const items:ProductoLaravel[]=[];let page=1,last=1;
      do{const r=await firstValueFrom(this.http.get<PaginaLaravel>(siennaApiUrl('/api/v1/products'),{params:{per_page:100,page}}).pipe(timeout(15000)));if(this.revision()!==revision)return;
        if(!Array.isArray(r.items)||r.meta?.current_page!==page||!Number.isSafeInteger(r.meta.last_page)||r.meta.last_page<1||r.meta.last_page>50)throw new Error('Paginación Laravel incompatible.');
        items.push(...r.items);last=r.meta.last_page;page++;
      }while(page<=last);
      const mapped=adaptarCatalogo(items);if(!mapped.length)throw new Error('No se encontró el lote SIENNA V6.2 en Laravel.');
      if(this.revision()===revision)this.real.set(mapped);
    }catch(e){if(this.revision()===revision)this.error.set(mensajeApi(e));}
    finally{if(this.revision()===revision)this.loading.set(false);}
  }
}
