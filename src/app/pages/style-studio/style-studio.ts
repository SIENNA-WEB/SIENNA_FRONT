import { TIENDA_REAL } from '../../services/modo-tienda';
import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogoComercialService } from '../../services/catalogo-comercial.service';
import { PreferenciasConectadasService, preferenciasDesdeApi } from '../../services/preferencias-conectadas.service';
import { IntegrationApi } from '../../services/integration-api.service';
import { StyleStudioService } from '../../services/style-studio.service';
import { ESTILOS, OCASIONES, Estilo, Ocasion, PreferenciasStyle, PiezaLook, LookGuardado, imagenPieza, generarLooks, preferenciasIniciales, tipoPrenda, variantesElegibles } from '../../data/style-studio';
import type { CategoriaProducto } from '../../data/productos-demo';
import { colorPrenda } from '../../utils/color-producto';

@Component({selector:'app-style-studio',imports:[CurrencyPipe,RouterLink],templateUrl:'./style-studio.html',styleUrl:'./style-studio.scss'})
export class StyleStudio {
  readonly tiendaReal=inject(TIENDA_REAL);
  readonly studio=inject(StyleStudioService);
  readonly catalogo=inject(CatalogoComercialService);
  readonly api=this.tiendaReal?inject(IntegrationApi):null;
  readonly preferenciasReal=this.tiendaReal?inject(PreferenciasConectadasService):null;
  readonly avisoPreferencias=signal('');
  private readonly route=inject(ActivatedRoute);
  readonly ancla=signal<number|undefined>((()=>{const id=Number(this.route.snapshot.queryParamMap.get('producto'));return Number.isSafeInteger(id)&&id>0&&(this.tiendaReal||this.catalogo.publicados().some(p=>p.id===id))?id:undefined;})());
  readonly pasos=['Estilo','Prendas','Tallas y colores','Ocasión'];
  readonly paso=signal(1);
  readonly estilos=ESTILOS;
  readonly ocasiones=OCASIONES;
  readonly colecciones=['Mujer','Hombre','Infantil'] as const;
  readonly estiloTextos:Record<Estilo,string>={Casual:'Cómodo, relajado y versátil.',Elegante:'Siluetas pulidas y sofisticadas.',Streetwear:'Actitud urbana y prendas relajadas.',Minimalista:'Líneas limpias y básicos atemporales.'};
  readonly pref=signal<PreferenciasStyle>(this.iniciar());
  readonly indice=signal(0);
  readonly excluidos=signal<number[]>([]);
  readonly cambios=signal<Record<number,string>>({});
  readonly guardadoActivo=signal<LookGuardado|null>(null);
  readonly mensaje=signal('');
  readonly agregado=signal(false);
  readonly anclaProducto=computed(()=>this.catalogo.publicados().find(p=>p.id===this.ancla()));
  readonly prendas=computed(()=>this.catalogo.publicados().filter(p=>p.categoria===this.pref().categoria));
  readonly subcategorias=computed(()=>this.catalogo.categorias().find(c=>c.nombre===this.pref().categoria)?.subcategorias??[]);
  readonly tallasSuperior=computed(()=>this.tallasDisponibles('superior'));
  readonly tallasInferior=computed(()=>this.tallasDisponibles('inferior'));
  readonly minimo=computed(()=>generarLooks(this.catalogo.publicados(),{...this.pref(),presupuesto:Number.MAX_SAFE_INTEGER},this.ancla(),'precio')[0]?.total??null);
  readonly alternativasTalla=computed(()=>generarLooks(this.catalogo.publicados(),{...this.pref(),tallaSuperior:'',tallaInferior:'',presupuesto:Number.MAX_SAFE_INTEGER},this.ancla(),'precio').length);
  readonly combinaciones=computed(()=>this.looks().length);
  readonly indiceVisible=computed(()=>this.indice()%Math.max(1,this.looks().length));
  readonly colores=computed(()=>[...new Set(this.prendas().flatMap(p=>p.variantes.filter(v=>v.stock>0&&v.disponible).map(v=>v.color)))]);
  readonly looks=computed(()=>this.studio.generar(this.pref(),this.ancla()));
  readonly look=computed(()=>this.looks()[this.indice()%Math.max(1,this.looks().length)]);
  readonly piezasBase=computed(()=>this.guardadoActivo()?this.studio.resolver(this.guardadoActivo()!.piezas)??[]:this.look()?.piezas??[]);
  readonly piezas=computed(()=>this.piezasBase().filter(p=>!this.excluidos().includes(p.producto.id)).map(p=>({...p,variante:this.opciones(p).find(v=>v.id===this.cambios()[p.producto.id])??p.variante})));
  readonly total=computed(()=>this.piezas().reduce((a,p)=>a+p.variante.precio,0));
  readonly idActual=computed(()=>this.piezas().map(p=>p.variante.id).sort().join('|'));
  readonly estaGuardado=computed(()=>this.studio.guardados().some(l=>l.id===this.idActual()));
  readonly valido=computed(()=>this.piezas().length>0&&this.total()<=this.pref().presupuesto);
  constructor(){if(this.tiendaReal)effect(()=>{const p=this.anclaProducto();const carga=this.catalogo.loading();const fallo=this.catalogo.error();if(!p&&!carga&&!fallo&&this.ancla()!==undefined){untracked(()=>this.ancla.set(undefined));}if(p)untracked(()=>{if(this.pref().categoria!==p.categoria||this.paso()===1){this.pref.set(this.iniciar(this.pref()));}});});}
  private tallasDisponibles(tipo:'superior'|'inferior'){return [...new Set(this.prendas().filter(p=>tipo==='inferior'?tipoPrenda(p)==='inferior':['superior','capa','completa'].includes(tipoPrenda(p))).flatMap(p=>p.variantes.filter(v=>v.stock>0&&v.disponible).map(v=>v.talla)))];}
  fotoColeccion(){return ({Mujer:'/imagenes/home/mujer/hero-everyday-looks-v2-mobile.webp',Hombre:'/imagenes/home/hombre-mobile.webp',Infantil:'/imagenes/home/infantil-mobile.webp'})[this.pref().categoria];}
  fotoSubcategoria(id:string){const p=this.prendas().find(p=>p.subcategoria===id&&p.imagenes.length);return p?.imagenes.find(i=>!i.vista||i.vista==='frontal')?.src??this.fotoColeccion();}
  irPaso(p:number){this.paso.set(p);this.mensaje.set('');if(typeof document!=='undefined')document.getElementById('studio-inicio')?.scrollIntoView({block:'start',behavior:'smooth'});}
  ampliarPresupuesto(){const min=this.minimo();if(min===null)return;this.pref.update(p=>({...p,presupuesto:min}));if(!this.tiendaReal)this.studio.guardarPreferencias(this.pref());this.resetLook();}
  elegirSinTalla(){this.pref.update(p=>({...p,tallaSuperior:'',tallaInferior:''}));if(!this.tiendaReal)this.studio.guardarPreferencias(this.pref());this.resetLook();}
  ajustarTallas(){this.resetLook();this.irPaso(3);}
  ajustarPresupuesto(){this.resetLook();this.irPaso(4);}
  readonly imagenPieza=imagenPieza;
  readonly colorPrenda=colorPrenda;
  private iniciar(base?:PreferenciasStyle):PreferenciasStyle {
    const saved=base??(this.tiendaReal?preferenciasIniciales():this.studio.preferencias()??preferenciasIniciales());
    const anchor=this.catalogo.publicados().find(p=>p.id===this.ancla());
    const c=anchor?.categoria??this.route.snapshot.queryParamMap.get('categoria');
    let pref=c&&['Mujer','Hombre','Infantil'].includes(c)&&c!==saved.categoria?{...saved,categoria:c as CategoriaProducto,subcategorias:[],tallaSuperior:'',tallaInferior:'',colores:[]}: {...saved};
    const talla=this.route.snapshot.queryParamMap.get('talla');const color=this.route.snapshot.queryParamMap.get('color');
    if(anchor&&talla&&anchor.variantes.some(v=>v.talla===talla))pref={...pref,[tipoPrenda(anchor)==='inferior'?'tallaInferior':'tallaSuperior']:talla};
    if(anchor&&color&&anchor.variantes.some(v=>v.color===color))pref={...pref,colores:[color,...pref.colores.filter(c=>c!==color)]};
    return pref;
  }
  cargarPreferencias(){const d=this.preferenciasReal?.dato();if(!d||!this.preferenciasReal?.tiene())return;this.pref.set(this.iniciar(preferenciasDesdeApi(d)));this.resetLook();this.avisoPreferencias.set(d.preferred_sizes.length?'Preferencias recuperadas. Confirma las tallas superior e inferior en el paso 3.':'Preferencias recuperadas de tu cuenta.');this.irPaso(1);}
  async guardarEnCuenta(){if(!this.api?.esCliente()||!this.preferenciasReal||!this.pref().estilos.length||!Number.isFinite(this.pref().presupuesto)||this.pref().presupuesto<=0||this.pref().presupuesto>99999999.99)return;this.avisoPreferencias.set('');const ok=await this.preferenciasReal.guardar(this.pref());this.avisoPreferencias.set(ok?'Preferencias guardadas en tu cuenta.':this.preferenciasReal.error()||'No fue posible guardar las preferencias.');}
  cambiarCategoria(categoria:CategoriaProducto){if(this.anclaProducto()||categoria===this.pref().categoria)return;this.pref.update(p=>({...p,categoria,subcategorias:[],tallaSuperior:'',tallaInferior:'',colores:[]}));}
  alternarEstilo(estilo:Estilo){this.pref.update(p=>({...p,estilos:p.estilos.includes(estilo)?p.estilos.filter(x=>x!==estilo):[...p.estilos,estilo]}));}
  alternarSubcategoria(id:string){this.pref.update(p=>({...p,subcategorias:p.subcategorias.includes(id)?p.subcategorias.filter(x=>x!==id):[...p.subcategorias,id]}));}
  alternarColor(color:string){this.pref.update(p=>({...p,colores:p.colores.includes(color)?p.colores.filter(x=>x!==color):[...p.colores,color]}));}
  talla(tipo:'tallaSuperior'|'tallaInferior',valor:string){this.pref.update(p=>({...p,[tipo]:valor}));}
  ocasion(ocasion:Ocasion){this.pref.update(p=>({...p,ocasion}));}
  presupuesto(valor:string){this.pref.update(p=>({...p,presupuesto:Number(valor)}));}
  avanzar(){this.mensaje.set('');if(this.paso()===1&&!this.pref().estilos.length){this.mensaje.set('Selecciona al menos un estilo.');return;}if(this.paso()===3&&((this.pref().tallaSuperior&&!this.tallasSuperior().includes(this.pref().tallaSuperior))||(this.pref().tallaInferior&&!this.tallasInferior().includes(this.pref().tallaInferior)))){this.mensaje.set('La talla guardada ya no tiene existencias. Elige otra o selecciona cualquier talla.');return;}if(this.paso()===4){if(!Number.isFinite(this.pref().presupuesto)||this.pref().presupuesto<=0){this.mensaje.set('Indica un presupuesto mayor a cero.');return;}if(!this.tiendaReal)this.studio.guardarPreferencias(this.pref());this.resetLook();}this.irPaso(Math.min(5,this.paso()+1));}
  atras(){this.irPaso(Math.max(1,this.paso()-1));}
  editar(){this.resetLook();this.irPaso(1);}
  quitarAncla(){this.ancla.set(undefined);this.resetLook();}
  resetLook(){this.indice.set(0);this.guardadoActivo.set(null);this.excluidos.set([]);this.cambios.set({});this.mensaje.set('');this.agregado.set(false);}
  siguiente(){this.guardadoActivo.set(null);this.indice.update(i=>i+1);this.excluidos.set([]);this.cambios.set({});this.mensaje.set('');this.agregado.set(false);}
  piezaActual(p:PiezaLook):PiezaLook{return this.piezas().find(q=>q.producto.id===p.producto.id)??p;}
  opciones(p:PiezaLook){return this.guardadoActivo()?p.producto.variantes.filter(v=>v.stock>0&&v.disponible):variantesElegibles(p.producto,this.pref());}
  cambiarVariante(id:number,variante:string){this.cambios.update(x=>({...x,[id]:variante}));this.mensaje.set('');this.agregado.set(false);}
  alternarPieza(id:number){this.excluidos.update(xs=>xs.includes(id)?xs.filter(x=>x!==id):[...xs,id]);this.mensaje.set('');this.agregado.set(false);}
  guardar(){if(!this.valido())return;const anterior=this.estaGuardado();this.studio.toggleGuardado(this.piezas());this.mensaje.set(anterior?'Look retirado de tus guardados.':'Look guardado en esta sesión.');}
  abrirGuardado(l:LookGuardado){this.resetLook();this.guardadoActivo.set(l);this.irPaso(5);if(!this.studio.resolver(l.piezas))this.mensaje.set('Este look ya no está disponible completo. Puedes retirarlo o descubrir otro.');}
  agregar(){if(this.tiendaReal){this.mensaje.set('Añade las prendas individualmente desde el catálogo conectado.');return;}if(!this.valido()||this.agregado())return;const error=this.studio.agregarLook(this.piezas(),this.pref().presupuesto);this.mensaje.set(error??'Tu selección está en la bolsa.');this.agregado.set(!error);}
  fotoEstilo(e:Estilo){if(this.pref().categoria==='Hombre')return ({Casual:'/imagenes/home/mosaico-playeras.webp',Elegante:'/imagenes/home/mosaico-camisas-hombre.webp',Streetwear:'/imagenes/home/mosaico-sudaderas.webp',Minimalista:'/imagenes/home/mosaico-pantalones-hombre.webp'})[e];if(this.pref().categoria==='Infantil')return ({Casual:'/imagenes/editorial/menu-infantil.webp',Elegante:'/imagenes/home/infantil.webp',Streetwear:'/imagenes/home/mosaico-denim-infantil.webp',Minimalista:'/imagenes/home/infantil-mobile.webp'})[e];const rutas:Record<Estilo,string>={Casual:'/imagenes/home/mujer/hero-everyday-looks-v2-mobile.webp',Elegante:'/imagenes/home/mujer/hero-girls-night-mobile.webp',Streetwear:'/imagenes/home/mosaico-denim-mujer.webp',Minimalista:'/imagenes/home/mujer/hero-cozy-club-mobile.webp'};return rutas[e];}
}
