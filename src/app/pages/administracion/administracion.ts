import { FormsModule } from '@angular/forms';
import { CategoriaProducto } from '../../data/catalogo-taxonomia';
import { CatalogoGestionDemoService } from '../../services/catalogo-gestion-demo.service';
import { GestionCatalogo } from '../../components/gestion-catalogo/gestion-catalogo';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OperacionDemoService, UsuarioDemo, EstadoPedido } from '../../services/operacion-demo.service';

@Component({
  imports: [RouterLink, GestionCatalogo, FormsModule],
  selector: 'app-administracion',
  styleUrl: './administracion.scss',
  templateUrl: './administracion.html',
})
export class Administracion {
  readonly demo = inject(OperacionDemoService); private route = inject(ActivatedRoute); private router = inject(Router);
  readonly seccion = signal('inicio'); readonly id = signal<number | null>(null); readonly accion = signal(''); readonly aviso = signal(''); readonly busqueda = signal(''); readonly busquedaSku = signal(''); readonly filtro = signal('Todos'); readonly confirmado = signal(false); readonly folio = signal(''); readonly folioError = signal(false);
  readonly catalogo = inject(CatalogoGestionDemoService);
  readonly pendientes = computed(() => this.demo.pedidos().filter(p => p.estado !== 'Entregado').length);
  readonly categoriasResumen = computed(() => this.catalogo.categorias().map((c,i) => ({...c, cantidad: this.catalogo.todos().filter(p=>p.categoria===c.nombre).length, color:['#5485e8','#36b5b1','#9b83e7'][i] ?? '#94a3b8'})));
  readonly graficaCategorias = computed(() => {
    const total = this.catalogo.todos().length;
    if (!total) return '#e8edf2';
    let acumulado = 0;
    const partes = this.categoriasResumen().map(c => { const inicio = acumulado; acumulado += c.cantidad/total*100; return `${c.color} ${inicio}% ${acumulado}%`; });
    return `conic-gradient(${partes.join(', ')})`;
  });
  readonly recientes = computed(() => [...this.demo.pedidos()].sort((a,b) => b.fecha.split('/').reverse().join('').localeCompare(a.fecha.split('/').reverse().join('')) || b.id-a.id).slice(0,5));
  porcentajeEstado(estado: string): number { return this.contar(estado) / Math.max(1,...this.estados.map(e=>this.contar(e))) * 100; }
  readonly bajoStock = computed(() => this.catalogo.variantes().filter(({variante}) => variante.stock > 0 && variante.stock < 6).length);
  readonly estados: EstadoPedido[] = ['Recibido', 'En preparación', 'Listo para recoger', 'Entregado'];
  readonly usuario = computed(() => this.demo.usuarios().find(u => u.id === this.id()));
  readonly pedido = computed(() => this.demo.pedidos().find(p => p.id === this.id()));
  readonly usuariosVisibles = computed(() => this.demo.usuarios().filter(u => `${u.nombre} ${u.correo}`.toLowerCase().includes(this.busqueda().toLowerCase())));
  readonly pedidosVisibles = computed(() => this.demo.pedidos().filter(p => (this.filtro() === 'Todos' || p.estado === this.filtro()) && `${p.id} ${p.cliente}`.toLowerCase().includes(this.busqueda().toLowerCase())));
  readonly usuariosActivos=computed(()=>this.demo.usuarios().filter(u=>u.activo).length);
  readonly nuevaCuenta=signal(false); readonly rolFiltro=signal(''); readonly estadoUsuario=signal('');
  readonly usuariosFiltrados=computed(()=>this.usuariosVisibles().filter(u=>(!this.rolFiltro()||u.rol===this.rolFiltro())&&(!this.estadoUsuario()||(this.estadoUsuario()==='activo')===u.activo)));
  readonly subEdit=signal<{categoria:CategoriaProducto;id:string|null}|null>(null); subNombre='';
  readonly pagosVisibles=computed(()=>this.demo.pagos().filter(p=>`${p.referencia} ${p.id}`.toLowerCase().includes(this.busqueda().trim().toLowerCase())));
  readonly totalPagos=computed(()=>this.demo.pagos().reduce((n,p)=>n+p.monto,0));
  readonly permisos=[['Comprar y consultar pedidos propios',false,false,true],['Preparar y entregar pedidos',true,true,false],['Consultar y ajustar existencias',true,true,false],['Gestionar productos y categorías',true,false,false],['Administrar cuentas y asignar roles',true,false,false],['Consultar transacciones',true,false,false]];
  abrirSub(categoria:CategoriaProducto,id:string|null,nombre=''){this.subEdit.set({categoria,id});this.subNombre=nombre;this.aviso.set('');}
  guardarSub(){const e=this.subEdit();if(!e)return;const error=this.catalogo.guardarSubcategoria(e.categoria,e.id,this.subNombre);this.aviso.set(error??'Subcategoría guardada.');if(!error)this.subEdit.set(null);}
  retirarSub(categoria:CategoriaProducto,id:string){if(!confirm('¿Retirar esta subcategoría vacía?'))return;this.aviso.set(this.catalogo.quitarSubcategoria(categoria,id)??'Subcategoría retirada.');}
  cantidadSub(categoria:string,id:string){return this.catalogo.todos().filter(p=>p.categoria===categoria&&p.subcategoria===id).length;}
  abrirCuenta(){this.nuevaCuenta.set(true);this.nombre='';this.correo='';this.rol='Personal';this.activo=true;this.aviso.set('');}
  crearCuenta(){const error=this.demo.guardarUsuario({id:0,nombre:this.nombre,correo:this.correo,rol:'Personal',activo:true});this.aviso.set(error??'Cuenta demo de personal creada.');if(!error)this.nuevaCuenta.set(false);}
  moneda(n:number){return n.toLocaleString('es-MX',{style:'currency',currency:'MXN'});}
  nombre = ''; correo = ''; rol: UsuarioDemo['rol'] = 'Cliente'; activo = true;
  constructor() { this.route.paramMap.subscribe(params => { this.seccion.set(params.get('seccion') || 'inicio'); this.nuevaCuenta.set(false);this.subEdit.set(null);this.rolFiltro.set('');this.estadoUsuario.set(''); this.id.set(params.get('id') && /^\d+$/.test(params.get('id')!) ? Number(params.get('id')) : null); this.accion.set(params.get('accion') || ''); this.busqueda.set(''); this.filtro.set('Todos'); this.aviso.set(''); this.confirmado.set(false); this.folio.set(''); this.folioError.set(false); const u = this.demo.usuarios().find(x => x.id === this.id()); if (u) { this.nombre = u.nombre; this.correo = u.correo; this.rol = u.rol; this.activo = u.activo; } }); }
  buscar(e: Event) { this.busqueda.set((e.target as HTMLInputElement).value) }
  filtrar(e: Event) { this.filtro.set((e.target as HTMLSelectElement).value) }
  elegirEstado(e: string) { this.filtro.set(this.filtro() === e ? 'Todos' : e) }
  contar(e: string) { return this.demo.pedidos().filter(p => p.estado === e).length }
  iconoEstado(e: string): string {
    return e === 'Recibido' ? 'M3 5h18v14H3zM3 13h5l2 3h4l2-3h5' : e === 'En preparación' ? 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10' : e === 'Listo para recoger' ? 'M5 8h14l1 13H4zM9 9V6a3 3 0 0 1 6 0v3' : 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 12l3 3 5-6';
  }
  claseEstado(e: string) { return e === 'Recibido' ? 'recibido' : e === 'En preparación' ? 'preparacion' : e === 'Listo para recoger' ? 'listo' : 'entregado' }
  cambiar(id: number, estado: EstadoPedido) { if (!this.demo.cambiarEstado(id, estado)) { this.aviso.set('El cambio de estado no está permitido.'); return; } this.aviso.set(`Pedido #${id} actualizado a ${estado}.`) }
  confirmarEntrega() { const p = this.pedido(); if (!p || p.estado !== 'Listo para recoger') return; if (!this.demo.confirmarEntrega(p.id,this.folio())) { this.folioError.set(true); return; } this.folioError.set(false); this.confirmado.set(true); this.aviso.set(`Entrega del pedido #${p.id} confirmada.`); }
  guardarUsuario() { const u = this.usuario(); if (!u || !this.nombre.trim() || !this.correo.includes('@')) { this.aviso.set('Revisa nombre y correo.'); return; } if (u.rol === 'Cliente' && this.rol !== 'Cliente') { this.aviso.set('Una cuenta de Cliente no puede convertirse en Personal o Administrador desde este panel.'); return; } const error=this.demo.guardarUsuario({ ...u, nombre: this.nombre.trim(), correo: this.correo.trim(), rol: this.rol, activo: this.activo });if(error){this.aviso.set(error);return;} void this.router.navigate(['/administracion/usuarios', u.id]); }
}
