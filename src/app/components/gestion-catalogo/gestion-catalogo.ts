import { ESTILOS, OCASIONES, type Estilo, type Ocasion, type TipoPrenda } from '../../data/style-studio';
import { Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CATEGORIAS_CATALOGO, CategoriaProducto } from '../../data/catalogo-taxonomia';
import { ImagenProductoDemo, VarianteDemo } from '../../data/productos-demo';
import { CatalogoGestionDemoService, ProductoEdicion, ProductoGestion } from '../../services/catalogo-gestion-demo.service';

@Component({selector:'app-gestion-catalogo', imports:[FormsModule,RouterLink], templateUrl:'./gestion-catalogo.html', styleUrl:'./gestion-catalogo.scss'})
export class GestionCatalogo {
  readonly estilosStyle=ESTILOS;readonly ocasionesStyle=OCASIONES;
  readonly tiposStyle:{id:TipoPrenda;nombre:string}[]=[{id:'superior',nombre:'Prenda superior'},{id:'inferior',nombre:'Prenda inferior'},{id:'capa',nombre:'Capa exterior'},{id:'completa',nombre:'Vestido o conjunto completo'},{id:'otra',nombre:'No recomendar en outfits'}];
  readonly modo = input<'productos'|'inventario'>('productos');
  readonly store = inject(CatalogoGestionDemoService);
  get categorias(){return this.store.categorias();}
  readonly responsable=input('Administrador demo');
  readonly estado=signal(''); readonly subfiltro=signal(''); readonly pagina=signal(1); readonly porPagina=signal(10); readonly historial=signal(false);
  readonly totalStock=computed(()=>this.store.variantes().reduce((n,r)=>n+r.variante.stock,0));
  readonly bajoStock=computed(()=>this.store.variantes().filter(r=>r.variante.stock>0&&r.variante.stock<6).length);
  readonly agotado=computed(()=>this.store.variantes().filter(r=>r.variante.stock===0).length);
  readonly filas=computed(()=>this.modo()==='productos'?this.productos().length:this.inventario().length);
  readonly paginas=computed(()=>Math.max(1,Math.ceil(this.filas()/this.porPagina())));
  readonly actual=computed(()=>Math.min(this.pagina(),this.paginas()));
  readonly productosPagina=computed(()=>this.productos().slice((this.actual()-1)*this.porPagina(),this.actual()*this.porPagina()));
  readonly inventarioPagina=computed(()=>this.inventario().slice((this.actual()-1)*this.porPagina(),this.actual()*this.porPagina()));
  cambiarFiltro(v:string){this.filtro.set(v);this.subfiltro.set('');this.pagina.set(1);}
  get subfiltros(){return this.categorias.find(c=>c.nombre===this.filtro())?.subcategorias??[];}
  existente(id:string){return this.store.todos().find(p=>p.id===this.id())?.variantes.some(v=>v.id===id)??false;}
  nombreSub(c:string,id:string){return this.categorias.find(x=>x.nombre===c)?.subcategorias.find(s=>s.id===id)?.nombre??id;}
  readonly q = signal(''); readonly filtro = signal(''); readonly aviso = signal(''); readonly error = signal('');
  readonly editando = signal(false); readonly id = signal<number|null>(null); readonly cargando = signal(false);
  private secuencia = 0;
  private revision = 0;
  borrador: ProductoEdicion = this.vacio();
  colorFoto = ''; vistaFoto: NonNullable<ImagenProductoDemo['vista']> = 'frontal';
  readonly productos = computed(() => this.store.todos().filter(p => (!this.filtro() || p.categoria === this.filtro()) && (!this.subfiltro()||p.subcategoria===this.subfiltro()) && (!this.estado()||(this.estado()==='activo')===p.activo) && `${p.nombre} ${p.id} ${p.categoria} ${p.subcategoria}`.toLowerCase().includes(this.q().trim().toLowerCase())));
  readonly inventario = computed(() => this.store.variantes().filter(({producto:p,variante:v}) => (!this.filtro() || p.categoria === this.filtro()) && (!this.subfiltro()||p.subcategoria===this.subfiltro()) && (!this.estado()||(this.estado()==='agotado'?v.stock===0:this.estado()==='bajo'?v.stock>0&&v.stock<6:v.stock>=6)) && `${p.nombre} ${v.id} ${v.color} ${v.talla}`.toLowerCase().includes(this.q().trim().toLowerCase())));
  get subcategorias() {return this.categorias.find(c => c.nombre === this.borrador.categoria)?.subcategorias ?? [];}
  get colores() {return [...new Set(this.borrador.variantes.map(v=>v.color.trim()).filter(Boolean))];}
  vacio(): ProductoEdicion {return {nombre:'',descripcion:'',categoria:'Mujer',subcategoria:this.categorias[0].subcategorias[0].id,precio:0,color:'',tallas:[],variantes:[],imagenes:[],recomendacion:{estilos:[],ocasiones:[]},activo:false};}
  abrir(p?: ProductoGestion) {this.revision++; this.cargando.set(false); this.id.set(p?.id ?? null); this.borrador = p ? {...p, recomendacion:{...p.recomendacion,estilos:[...(p.recomendacion?.estilos??[])],ocasiones:[...(p.recomendacion?.ocasiones??[])]}, tallas:[...p.tallas], variantes:p.variantes.map(v=>({...v})), imagenes:p.imagenes.map(i=>({...i}))} : this.vacio(); this.colorFoto=this.colores[0]??''; this.vistaFoto='frontal'; this.error.set(''); this.aviso.set(''); this.editando.set(true); if(!p)this.agregarVariante();}
  cerrar() {this.revision++; this.cargando.set(false); this.editando.set(false); this.error.set('');}
  alternarEstilo(e:Estilo){const r=this.borrador.recomendacion??(this.borrador.recomendacion={});r.estilos=r.estilos?.includes(e)?r.estilos.filter(x=>x!==e):[...(r.estilos??[]),e];}
  alternarOcasion(o:Ocasion){const r=this.borrador.recomendacion??(this.borrador.recomendacion={});r.ocasiones=r.ocasiones?.includes(o)?r.ocasiones.filter(x=>x!==o):[...(r.ocasiones??[]),o];}
  cambiarCategoria(c: CategoriaProducto) {this.borrador.categoria=c; this.borrador.subcategoria=this.subcategorias[0].id;}
  agregarVariante() {const v: VarianteDemo = {id:`local-${Date.now()}-${++this.secuencia}`,talla:'',color:'',precio:this.borrador.precio || 0,stock:0,disponible:false}; this.borrador.variantes.push(v);}
  quitarVariante(index:number) {this.borrador.variantes.splice(index,1);}
  quitarFoto(index:number) {this.borrador.imagenes.splice(index,1);}
  async foto(event:Event) {const el=event.target as HTMLInputElement; const file=el.files?.[0]; el.value=''; if(!file)return; const color=this.colorFoto; const vista=this.vistaFoto; if(!this.colores.includes(color)){this.error.set('Selecciona un color de la variante.');return;} if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>2*1024*1024){this.error.set('Selecciona JPG, PNG o WebP de máximo 2 MB.');return;} const revision=this.revision; this.cargando.set(true); this.error.set(''); try{const src=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file);}); await new Promise<void>((resolve,reject)=>{const image=new Image();image.onload=()=>resolve();image.onerror=()=>reject(new Error('Imagen inválida'));image.src=src;}); if(revision!==this.revision)return; const i={src,alt:`${this.borrador.nombre} · ${color} · ${vista}`,color,vista}; this.borrador.imagenes=[...this.borrador.imagenes.filter(x=>!(x.color===color&&(x.vista??'frontal')===vista)),i];}catch{if(revision===this.revision)this.error.set('No se pudo leer la imagen.');}finally{if(revision===this.revision)this.cargando.set(false);}}
  guardar(){if(this.cargando())return;const error=this.store.guardar(this.id(),this.borrador);if(error){this.error.set(error);return;}this.aviso.set('Producto guardado en el catálogo de demostración.');this.cerrar();}
  ajustar(p:number,v:string,valor:string,motivo:string){this.aviso.set('');const error=this.store.ajustar(p,v,valor.trim()?Number(valor):NaN,motivo,this.responsable());this.error.set(error??'');if(!error)this.aviso.set('Existencias actualizadas y movimiento registrado.'); return !error;}
  aplicarAjuste(p:number,v:string,delta:HTMLInputElement,motivo:HTMLInputElement){if(this.ajustar(p,v,delta.value,motivo.value)){delta.value='';motivo.value='';}}
  moneda(valor:number){return valor.toLocaleString('es-MX',{style:'currency',currency:'MXN'});}
}
