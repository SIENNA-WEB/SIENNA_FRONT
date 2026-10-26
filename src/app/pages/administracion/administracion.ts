import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OperacionDemoService, ProductoDemo, UsuarioDemo, EstadoPedido } from '../../services/operacion-demo.service';

@Component({
  imports: [RouterLink],
  selector: 'app-administracion',
  styleUrl: './administracion.scss',
  templateUrl: './administracion.html',
})
export class Administracion {
  readonly demo = inject(OperacionDemoService); private route = inject(ActivatedRoute); private router = inject(Router);
  readonly seccion = signal('inicio'); readonly id = signal<number | null>(null); readonly accion = signal(''); readonly aviso = signal(''); readonly busqueda = signal(''); readonly busquedaSku = signal(''); readonly filtro = signal('Todos'); readonly confirmado = signal(false); readonly folio = signal(''); readonly folioError = signal(false);
  readonly bajoStock = computed(() => this.demo.productos().filter(p => p.stock < 6).length);
  readonly estados: EstadoPedido[] = ['Recibido', 'En preparación', 'Listo para recoger', 'Entregado'];
  readonly usuario = computed(() => this.demo.usuarios().find(u => u.id === this.id())); readonly producto = computed(() => this.demo.productos().find(p => p.id === this.id()));
  readonly pedido = computed(() => this.demo.pedidos().find(p => p.id === this.id())); readonly variante = computed(() => this.demo.productos().find(p => p.id === this.id()));
  readonly usuariosVisibles = computed(() => this.demo.usuarios().filter(u => `${u.nombre} ${u.correo}`.toLowerCase().includes(this.busqueda().toLowerCase())));
  readonly productosVisibles = computed(() => this.demo.productos().filter(p => `${p.id} ${p.nombre} ${p.categoria} ${p.marca}`.toLowerCase().includes(this.busqueda().toLowerCase())));
  readonly variantesVisibles = computed(() => this.demo.productos().filter(p => `${p.sku} ${p.nombre} ${p.categoria}`.toLowerCase().includes(this.busquedaSku().toLowerCase())));
  readonly pedidosVisibles = computed(() => this.demo.pedidos().filter(p => (this.filtro() === 'Todos' || p.estado === this.filtro()) && `${p.id} ${p.cliente}`.toLowerCase().includes(this.busqueda().toLowerCase())));
  nombre = ''; correo = ''; rol: UsuarioDemo['rol'] = 'Cliente'; activo = true; productoNombre = ''; categoria = ''; marca = ''; productoActivo = true;
  constructor() { this.route.paramMap.subscribe(params => { this.seccion.set(params.get('seccion') || 'inicio'); this.id.set(params.get('id') && /^\d+$/.test(params.get('id')!) ? Number(params.get('id')) : null); this.accion.set(params.get('accion') || ''); this.busqueda.set(''); this.aviso.set(''); this.confirmado.set(false); this.folio.set(''); this.folioError.set(false); const u = this.demo.usuarios().find(x => x.id === this.id()); if (u) { this.nombre = u.nombre; this.correo = u.correo; this.rol = u.rol; this.activo = u.activo; } const v = this.demo.productos().find(x => x.id === this.id()); if (v) { this.productoNombre = v.nombre; this.categoria = v.categoria; this.marca = v.marca; this.productoActivo = v.activo; } }); }
  buscar(e: Event) { this.busqueda.set((e.target as HTMLInputElement).value) }
  buscarSku(e: Event) { this.busquedaSku.set((e.target as HTMLInputElement).value) }
  filtrar(e: Event) { this.filtro.set((e.target as HTMLSelectElement).value) }
  elegirEstado(e: string) { this.filtro.set(this.filtro() === e ? 'Todos' : e) }
  contar(e: string) { return this.demo.pedidos().filter(p => p.estado === e).length }
  claseEstado(e: string) { return e === 'Recibido' ? 'recibido' : e === 'En preparación' ? 'preparacion' : e === 'Listo para recoger' ? 'listo' : 'entregado' }
  cambiar(id: number, estado: EstadoPedido) { this.demo.cambiarEstado(id, estado); this.aviso.set(`Pedido #${id} actualizado a ${estado}.`) }
  confirmarEntrega() { const p = this.pedido(); if (!p || p.estado !== 'Listo para recoger') return; if (!this.folio().trim()) { this.folioError.set(true); return; } this.folioError.set(false); this.demo.cambiarEstado(p.id, 'Entregado'); this.confirmado.set(true); this.aviso.set(`Entrega del pedido #${p.id} confirmada.`); }
  guardarUsuario() { const u = this.usuario(); if (!u || !this.nombre.trim() || !this.correo.includes('@')) { this.aviso.set('Revisa nombre y correo.'); return; } if (u.rol === 'Cliente' && this.rol !== 'Cliente') { this.aviso.set('Una cuenta de Cliente no puede convertirse en Personal o Administrador desde este panel.'); return; } this.demo.guardarUsuario({ ...u, nombre: this.nombre.trim(), correo: this.correo.trim(), rol: this.rol, activo: this.activo }); void this.router.navigate(['/administracion/usuarios', u.id]); }
  guardarProducto() { const p = this.producto(); if (!p || !this.productoNombre.trim() || !this.categoria.trim() || !this.marca.trim()) { this.aviso.set('Completa nombre, marca y categoría.'); return; } this.demo.guardarProducto({ ...p, nombre: this.productoNombre.trim(), categoria: this.categoria.trim(), marca: this.marca.trim(), activo: this.productoActivo }); void this.router.navigate(['/administracion/productos', p.id]); }
  cambiarStock(id: number, valor: string) { if (!valor.trim()) { this.aviso.set('Indica una cantidad.'); return; } const v = Number(valor); const p = this.demo.productos().find(x => x.id === id); if (!p || !Number.isInteger(v) || v === 0) { this.aviso.set('Ingresa un ajuste entero distinto de cero.'); return; } if (p.stock + v < 0) { this.aviso.set('No puedes dejar existencias negativas.'); return; } this.demo.ajustarStock(id, v); this.aviso.set(`Inventario actualizado: ${p.sku} (${v > 0 ? '+' : ''}${v}).`); }
  imagenProducto(id: number) { const fotos: Record<number, string> = { 1: 'vestido-beige-1.png', 2: 'blusa-negra.png', 3: 'camisa-blanca.png', 4: 'conjunto-azul.png', 5: 'vestido-negro-1.png' }; return '/imagenes/productos/' + (fotos[id] || 'vestido-beige-1.png'); }
  guardarVariante(id: number, sku: string, nombre: string, categoria: string, marca: string, precio: string, stock: string, reservados: string, talla: string, color: string, activo: string) { const v = this.demo.productos().find(x => x.id === id); const st = Number(stock), res = Number(reservados), pr = Number(precio); if (!v || !sku.trim() || !nombre.trim() || !Number.isInteger(st) || st < 0 || !Number.isInteger(res) || res < 0 || res > st || !Number.isFinite(pr) || pr < 0) { this.aviso.set('Revisa los campos: existencias y reservados deben ser válidos y reservados no puede superar existencias.'); return; } this.demo.guardarVariante({ ...v, sku: sku.trim(), nombre: nombre.trim(), categoria: categoria.trim(), marca: marca.trim(), precio: pr, stock: st, reservados: res, talla: talla.trim(), color: color.trim(), activo: activo === 'true' }); this.aviso.set('Variante actualizada correctamente (demostración).'); }
}