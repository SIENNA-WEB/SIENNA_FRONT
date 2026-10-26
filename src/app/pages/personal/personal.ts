import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OperacionDemoService, ProductoDemo, UsuarioDemo, EstadoPedido } from '../../services/operacion-demo.service';

@Component({
  imports: [RouterLink],
  selector: 'app-personal',
  styleUrl: './personal.scss',
  templateUrl: './personal.html',
})
export class Personal {
  readonly demo = inject(OperacionDemoService); private route = inject(ActivatedRoute); private router = inject(Router);
  readonly seccion = signal('pedidos'); readonly pedidoId = signal<number | null>(null); readonly filtro = signal('Todos'); readonly busqueda = signal(''); readonly busquedaSku = signal(''); readonly aviso = signal(''); readonly confirmado = signal(false); readonly folio = signal(''); readonly folioError = signal(false);
  readonly estados: EstadoPedido[] = ['Recibido', 'En preparación', 'Listo para recoger', 'Entregado'];
  readonly pedidosVisibles = computed(() => this.demo.pedidos().filter(p => (this.filtro() === 'Todos' || p.estado === this.filtro()) && `${p.id} ${p.cliente}`.toLowerCase().includes(this.busqueda().toLowerCase())));
  readonly variantesVisibles = computed(() => this.demo.productos().filter(p => `${p.sku} ${p.nombre} ${p.categoria}`.toLowerCase().includes(this.busquedaSku().toLowerCase())));
  readonly pedido = computed(() => this.demo.pedidos().find(p => p.id === this.pedidoId()));
  readonly variante = computed(() => this.demo.productos().find(p => p.id === this.pedidoId()));
  constructor() { this.route.paramMap.subscribe(params => { this.seccion.set(params.get('seccion') || 'pedidos'); this.pedidoId.set(params.get('id') ? Number(params.get('id')) : null); this.aviso.set(''); this.confirmado.set(false); this.folio.set(''); this.folioError.set(false); }); }
  contar(estado: string) { return this.demo.pedidos().filter(p => p.estado === estado).length; }
  filtrar(e: Event) { this.filtro.set((e.target as HTMLSelectElement).value) }
  buscar(e: Event) { this.busqueda.set((e.target as HTMLInputElement).value) }
  buscarSku(e: Event) { this.busquedaSku.set((e.target as HTMLInputElement).value) }
  elegirEstado(e: string) { this.filtro.set(this.filtro() === e ? 'Todos' : e) }
  claseEstado(e: string) { return e === 'Recibido' ? 'recibido' : e === 'En preparación' ? 'preparacion' : e === 'Listo para recoger' ? 'listo' : 'entregado' }
  cambiar(id: number, estado: EstadoPedido) { this.demo.cambiarEstado(id, estado); this.aviso.set(`Pedido #${id} actualizado a ${estado}.`); void this.router.navigate(['/personal/pedidos']); }
  confirmarEntrega() { const p = this.pedido(); if (!p || p.estado !== 'Listo para recoger') return; if (!this.folio().trim()) { this.folioError.set(true); return; } this.folioError.set(false); this.demo.cambiarEstado(p.id, 'Entregado'); this.confirmado.set(true); this.aviso.set(`Entrega del pedido #${p.id} confirmada.`); }
  actualizarStock(id: number, valor: string) { if (!valor.trim()) { this.aviso.set('Indica una cantidad.'); return; } const cantidad = Number(valor); const v = this.demo.productos().find(x => x.id === id); if (!v || !Number.isInteger(cantidad) || cantidad === 0) { this.aviso.set('Introduce un ajuste entero distinto de cero.'); return; } if (v.stock + cantidad < 0) { this.aviso.set('El ajuste no puede dejar existencias negativas.'); return; } this.demo.ajustarStock(id, cantidad); this.aviso.set(`Inventario actualizado: ${v.sku} (${cantidad > 0 ? '+' : ''}${cantidad}).`); }
  guardarVariante(id: number, sku: string, nombre: string, categoria: string, marca: string, precio: string, stock: string, reservados: string, talla: string, color: string, activo: string) { const v = this.demo.productos().find(x => x.id === id); const st = Number(stock), res = Number(reservados), pr = Number(precio); if (!v || !sku.trim() || !nombre.trim() || !Number.isInteger(st) || st < 0 || !Number.isInteger(res) || res < 0 || res > st || !Number.isFinite(pr) || pr < 0) { this.aviso.set('Revisa los campos: existencias y reservados deben ser válidos y reservados no puede superar existencias.'); return; } this.demo.guardarVariante({ ...v, sku: sku.trim(), nombre: nombre.trim(), categoria: categoria.trim(), marca: marca.trim(), precio: pr, stock: st, reservados: res, talla: talla.trim(), color: color.trim(), activo: activo === 'true' }); this.aviso.set('Variante actualizada correctamente (demostración).'); }
}
