import { GestionCatalogo } from '../../components/gestion-catalogo/gestion-catalogo';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OperacionDemoService, EstadoPedido } from '../../services/operacion-demo.service';

@Component({
  imports: [RouterLink, GestionCatalogo],
  selector: 'app-personal',
  styleUrl: './personal.scss',
  templateUrl: './personal.html',
})
export class Personal {
  readonly demo = inject(OperacionDemoService); private route = inject(ActivatedRoute);
  readonly seccion = signal('pedidos'); readonly pedidoId = signal<number | null>(null); readonly filtro = signal('Todos'); readonly busqueda = signal(''); readonly busquedaSku = signal(''); readonly aviso = signal(''); readonly confirmado = signal(false); readonly folio = signal(''); readonly folioError = signal(false);
  readonly estados: EstadoPedido[] = ['Recibido', 'En preparación', 'Listo para recoger', 'Entregado'];
  readonly pedidosVisibles = computed(() => this.demo.pedidos().filter(p => (this.seccion() === 'historial' ? p.estado === 'Entregado' : (this.filtro() === 'Todos' || p.estado === this.filtro())) && `${p.id} ${p.cliente}`.toLowerCase().includes(this.busqueda().toLowerCase())));
  readonly pedido = computed(() => this.demo.pedidos().find(p => p.id === this.pedidoId()));
  constructor() { this.route.paramMap.subscribe(params => { this.seccion.set(params.get('seccion') || 'pedidos'); this.filtro.set('Todos'); this.busqueda.set(''); this.pedidoId.set(params.get('id') ? Number(params.get('id')) : null); this.aviso.set(''); this.confirmado.set(false); this.folio.set(''); this.folioError.set(false); }); }
  contar(estado: string) { return this.demo.pedidos().filter(p => p.estado === estado).length; }
  filtrar(e: Event) { this.filtro.set((e.target as HTMLSelectElement).value) }
  buscar(e: Event) { this.busqueda.set((e.target as HTMLInputElement).value) }
  elegirEstado(e: string) { this.filtro.set(this.filtro() === e ? 'Todos' : e) }
  iconoEstado(e: string): string {
    return e === 'Recibido' ? 'M3 5h18v14H3zM3 13h5l2 3h4l2-3h5' : e === 'En preparación' ? 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10' : e === 'Listo para recoger' ? 'M5 8h14l1 13H4zM9 9V6a3 3 0 0 1 6 0v3' : 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 12l3 3 5-6';
  }
  claseEstado(e: string) { return e === 'Recibido' ? 'recibido' : e === 'En preparación' ? 'preparacion' : e === 'Listo para recoger' ? 'listo' : 'entregado' }
  cambiar(id: number, estado: EstadoPedido) { if (!this.demo.cambiarEstado(id, estado)) { this.aviso.set('El cambio de estado no está permitido.'); return; } this.aviso.set(`Pedido #${id} actualizado a ${estado}.`); }
  confirmarEntrega() { const p = this.pedido(); if (!p || p.estado !== 'Listo para recoger') return; if (!this.demo.confirmarEntrega(p.id,this.folio())) { this.folioError.set(true); return; } this.folioError.set(false); this.confirmado.set(true); this.aviso.set(`Entrega del pedido #${p.id} confirmada.`); }
}
