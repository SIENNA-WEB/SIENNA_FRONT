import type { CategoriaProducto, ProductoDemo, VarianteDemo } from './productos-demo';

export const ESTILOS = ['Casual', 'Elegante', 'Streetwear', 'Minimalista'] as const;
export const OCASIONES = ['Diario', 'Trabajo / escuela', 'Evento', 'Fin de semana'] as const;
export type Estilo = typeof ESTILOS[number];
export type Ocasion = typeof OCASIONES[number];
export interface PreferenciasStyle {
  categoria: CategoriaProducto;
  estilos: Estilo[];
  subcategorias: string[];
  tallaSuperior: string;
  tallaInferior: string;
  colores: string[];
  ocasion: Ocasion;
  presupuesto: number;
}
export const preferenciasIniciales = (): PreferenciasStyle => ({ categoria:'Mujer', estilos:[], subcategorias:[], tallaSuperior:'', tallaInferior:'', colores:[], ocasion:'Diario', presupuesto:2500 });
export interface PiezaLook { producto: ProductoDemo; variante: VarianteDemo; }
export interface Look { id:string; piezas:PiezaLook[]; total:number; puntuacion:number; }
export interface ReferenciaPieza { productoId:number; varianteId:string; }
export interface LookGuardado { id:string; piezas:ReferenciaPieza[]; }
export type TipoPrenda = 'superior'|'inferior'|'capa'|'completa'|'otra';
export const TIPOS_PRENDA:TipoPrenda[]=['superior','inferior','capa','completa','otra'];
export interface EtiquetasStyle {tipo?:TipoPrenda;estilos?:Estilo[];ocasiones?:Ocasion[];}
export function tipoPrenda(p:ProductoDemo):TipoPrenda {
  if(p.recomendacion?.tipo&&TIPOS_PRENDA.includes(p.recomendacion.tipo))return p.recomendacion.tipo;
  if (['vestidos','conjuntos'].includes(p.subcategoria)) return 'completa';
  if (['pantalones','faldas','shorts','bermudas'].includes(p.subcategoria)) return 'inferior';
  if (p.subcategoria==='sobrecamisas'||/cardigan|cárdigan|chaqueta|blazer/i.test(p.nombre)) return 'capa';
  if (['camisas','blusas','tops','playeras','polos','sudaderas','punto'].includes(p.subcategoria)) return 'superior';
  return 'otra';
}
const neutros = new Set(['beige','negro','blanco','crudo','arena','natural','caqui','gris']);
function normal(s:string){return s.trim().toLowerCase();}
export function compatibilidadColor(a:string,b:string):number {
  a=normal(a); b=normal(b);
  if(a===b) return 1;
  if(neutros.has(a)||neutros.has(b)) return 1;
  if(['olivo','terracota','coral'].includes(a)&&['olivo','terracota','coral'].includes(b)) return .7;
  return .35;
}
export function combinables(a:ProductoDemo,b:ProductoDemo):boolean {
  if(a.id===b.id||a.categoria!==b.categoria) return false;
  const tipos=[tipoPrenda(a),tipoPrenda(b)];
  return (tipos.includes('superior')&&tipos.includes('inferior')) || (tipos.includes('completa')&&tipos.includes('capa'));
}
function etiquetas(p:ProductoDemo):Estilo[] {
  if(p.recomendacion?.estilos?.length)return p.recomendacion.estilos;
  const s=p.subcategoria;
  const estilos:Estilo[]=['Casual'];
  if(['vestidos','camisas','blusas','pantalones','faldas','polos','punto','sobrecamisas'].includes(s)) estilos.push('Elegante','Minimalista');
  if(['playeras','sudaderas','sobrecamisas','shorts','bermudas','tops'].includes(s)||/oversize/i.test(p.nombre)) estilos.push('Streetwear');
  if(['playeras','tops','conjuntos'].includes(s)) estilos.push('Minimalista');
  return estilos;
}
function ocasionAfin(p:ProductoDemo,o:Ocasion):number {
  if(p.recomendacion?.ocasiones?.length)return p.recomendacion.ocasiones.includes(o)?1:0;
  if(o==='Evento') return etiquetas(p).includes('Elegante')?1:0;
  if(o==='Trabajo / escuela') return ['camisas','blusas','pantalones','polos','vestidos','conjuntos','punto'].includes(p.subcategoria)?1:.4;
  if(o==='Fin de semana') return etiquetas(p).includes('Casual')?1:.5;
  return 1;
}
export function imagenPieza(p:PiezaLook):string {
  return p.producto.imagenes.find(i=>i.color===p.variante.color&&(!i.vista||i.vista==='frontal'))?.src || '/imagenes/sin-imagen.svg';
}
export function variantesElegibles(p:ProductoDemo,pref:PreferenciasStyle):VarianteDemo[] {
  const t=tipoPrenda(p)==='inferior'?pref.tallaInferior:pref.tallaSuperior;
  return p.variantes.filter(v=>v.stock>0&&v.disponible&&(!t||v.talla===t)&&Number.isFinite(v.precio)&&v.precio>0);
}
function media(xs:number[]){return xs.reduce((a,b)=>a+b,0)/xs.length;}
export function puntuarLook(piezas:PiezaLook[],pref:PreferenciasStyle):number {
  const estilo=media(piezas.map(p=>pref.estilos.length?pref.estilos.filter(s=>etiquetas(p.producto).includes(s)).length/pref.estilos.length:1));
  const compat=piezas.length===1?1:media(piezas.flatMap((p,i)=>piezas.slice(i+1).map(q=>compatibilidadColor(p.variante.color,q.variante.color))));
  const color=media(piezas.map(p=>!pref.colores.length||pref.colores.includes(p.variante.color)?1:neutros.has(normal(p.variante.color)) ? .6 : 0));
  const ocasion=media(piezas.map(p=>ocasionAfin(p.producto,pref.ocasion)));
  const total=piezas.reduce((s,p)=>s+p.variante.precio,0);
  const ahorro=1-total/pref.presupuesto;
  const interes=media(piezas.map(p=>!pref.subcategorias.length||pref.subcategorias.includes(p.producto.subcategoria)?1:0));
  return 30*estilo+25*compat+20*color+15*ocasion+10*(.7*ahorro+.3*interes);
}
/** Catálogo publicado recibido del servicio. No crea productos ni modifica existencias. */
export function generarLooks(productos:ProductoDemo[],pref:PreferenciasStyle,ancla?:number,orden: 'afinidad'|'precio'='afinidad'):Look[] {
  if(!Number.isFinite(pref.presupuesto)||pref.presupuesto<=0) return [];
  const prendas=productos.filter(p=>p.categoria===pref.categoria&&tipoPrenda(p)!=='otra').map(p=>({p,vs:variantesElegibles(p,pref)})).filter(x=>x.vs.length);
  const mejores=new Map<string,Look>();
  const evaluar=(piezas:PiezaLook[])=>{
    if(ancla!==undefined&&!piezas.some(p=>p.producto.id===ancla))return;
    const total=piezas.reduce((s,p)=>s+p.variante.precio,0);
    if(total>pref.presupuesto)return;
    const grupo=piezas.map(p=>p.producto.id).sort((a,b)=>a-b).join(':');
    const look:Look={id:piezas.map(p=>p.variante.id).sort().join('|'),piezas,total,puntuacion:puntuarLook(piezas,pref)};
    const previo=mejores.get(grupo);
    if(!previo||(orden==='precio'?look.total<previo.total:look.puntuacion>previo.puntuacion))mejores.set(grupo,look);
  };
  for(let i=0;i<prendas.length;i++){
    const a=prendas[i];
    if(tipoPrenda(a.p)==='completa')for(const v of a.vs)evaluar([{producto:a.p,variante:v}]);
    for(let j=i+1;j<prendas.length;j++){
      const b=prendas[j]; if(!combinables(a.p,b.p))continue;
      for(const va of a.vs)for(const vb of b.vs){
        const par=[{producto:a.p,variante:va},{producto:b.p,variante:vb}];evaluar(par);
        if([tipoPrenda(a.p),tipoPrenda(b.p)].includes('superior'))for(const c of prendas.filter(x=>tipoPrenda(x.p)==='capa'))for(const vc of c.vs)evaluar([...par,{producto:c.p,variante:vc}]);
      }
    }
  }
  return [...mejores.values()].sort((a,b)=>(orden==='precio'?a.total-b.total:b.puntuacion-a.puntuacion)||a.total-b.total||a.id.localeCompare(b.id)).slice(0,12);
}
