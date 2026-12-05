import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { IntegrationApi, PreferenciasApi, mensajeApi } from './integration-api.service';
import { ESTILOS, OCASIONES, PreferenciasStyle, preferenciasIniciales } from '../data/style-studio';
import { CATEGORIAS_CATALOGO } from '../data/catalogo-taxonomia';
const uniq=(xs:string[])=>[...new Set(xs.filter(Boolean))];
export function preferenciasParaApi(p:PreferenciasStyle):PreferenciasApi {
  return {preferred_sizes:uniq([p.tallaSuperior,p.tallaInferior]),preferred_colors:uniq(p.colores),preferred_categories:uniq([p.categoria,...p.subcategorias]),preferred_styles:uniq(p.estilos),preferred_occasions:[p.ocasion],min_budget:0,max_budget:p.presupuesto};
}
export function preferenciasDesdeApi(p:PreferenciasApi):PreferenciasStyle {
  const d=preferenciasIniciales();const categoria=CATEGORIAS_CATALOGO.find(c=>p.preferred_categories.includes(c.nombre));
  return {...d,categoria:categoria?.nombre??d.categoria,subcategorias:categoria?.subcategorias.filter(s=>p.preferred_categories.includes(s.id)).map(s=>s.id)??[],estilos:ESTILOS.filter(s=>p.preferred_styles.includes(s)),colores:[...p.preferred_colors],ocasion:OCASIONES.find(o=>p.preferred_occasions.includes(o))??d.ocasion,presupuesto:typeof p.max_budget==='number'&&p.max_budget>0?p.max_budget:d.presupuesto};
}
function validar(p:PreferenciasApi):PreferenciasApi {
  if(!p||![p.preferred_sizes,p.preferred_colors,p.preferred_categories,p.preferred_styles,p.preferred_occasions].every(a=>Array.isArray(a)&&a.every(v=>typeof v==='string'))||![p.min_budget,p.max_budget].every(v=>v===null||typeof v==='number'&&Number.isFinite(v)&&v>=0))throw new Error('Preferencias de Laravel incompatibles.');return p;
}
@Injectable({providedIn:'root'})
export class PreferenciasConectadasService {
  private readonly api=inject(IntegrationApi);
  private readonly cliente=computed(()=>this.api.esCliente()?this.api.cuenta()?.id??null:null);
  private version=0;
  private readonly state=signal<{id:number|null;dato:PreferenciasApi|null;busy:boolean;error:string}>({id:null,dato:null,busy:false,error:''});
  readonly dato=computed(()=>this.state().id===this.cliente()?this.state().dato:null);
  readonly busy=computed(()=>this.state().id===this.cliente()&&this.state().busy);
  readonly error=computed(()=>this.state().id===this.cliente()?this.state().error:'');
  readonly tiene=computed(()=>{const d=this.dato();return !!d&&(d.preferred_categories.length>0||d.preferred_styles.length>0||d.preferred_colors.length>0||d.preferred_sizes.length>0||d.preferred_occasions.length>0||d.max_budget!==null);});
  constructor(){effect(()=>{const id=this.cliente();untracked(()=>{this.version++;this.state.set({id,dato:null,busy:false,error:''});if(id!==null)void this.cargar();});});}
  async cargar(){return this.operar(()=>this.api.preferenciasCliente());}
  async guardar(p:PreferenciasStyle){return this.operar(()=>this.api.guardarPreferenciasCliente(preferenciasParaApi(p)));}
  private async operar(fn:()=>Promise<PreferenciasApi>){const id=this.cliente();if(id===null||this.busy())return false;const version=++this.version;this.state.set({id,dato:this.dato(),busy:true,error:''});try{const dato=validar(await fn());if(version!==this.version||id!==this.cliente())return false;this.state.set({id,dato,busy:false,error:''});return true;}catch(e){if(version===this.version&&id===this.cliente())this.state.set({id,dato:this.dato(),busy:false,error:mensajeApi(e)});return false;}}
}
