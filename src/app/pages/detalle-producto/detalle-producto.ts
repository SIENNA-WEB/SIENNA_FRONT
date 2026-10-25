
import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { PRODUCTOS_DEMO } from '../../data/productos-demo';

@Component({
  selector: 'app-detalle-producto',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.scss',
})
export class DetalleProducto {
  private readonly route = inject(ActivatedRoute);

  private readonly parametros = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly producto = computed(() => {
    const id = Number(this.parametros().get('id'));
    return PRODUCTOS_DEMO.find(p => p.id === id);
  });

  readonly colores = computed(() =>
    [...new Set(this.producto()?.variantes.map(v => v.color) ?? [])]
  );

  readonly tallas = computed(() =>
    [...new Set(this.producto()?.variantes.map(v => v.talla) ?? [])]
  );

  readonly colorSeleccionado = signal('');
  readonly tallaSeleccionada = signal('');
  readonly cantidad = signal(1);
  readonly mensaje = signal('');

  // GALERÍA DE FOTOGRAFÍAS

  readonly indiceImagen = signal(0);

  readonly imagenesVisibles = computed(() => {
    const producto = this.producto();

    if (!producto) {
      return [];
    }

    const color = this.colorSeleccionado() || producto.color;

    return producto.imagenes.filter(
      imagen => imagen.color === color
    );
  });

  readonly imagenActiva = computed(() => {
    const imagenes = this.imagenesVisibles();

    return imagenes[this.indiceImagen()] ?? imagenes[0];
  });

  seleccionarImagen(indice: number): void {
    if (indice >= 0 && indice < this.imagenesVisibles().length) {
      this.indiceImagen.set(indice);
    }
  }

  // VARIANTES Y EXISTENCIAS

  readonly variante = computed(() =>
    this.producto()?.variantes.find(v =>
      v.color === this.colorSeleccionado() &&
      v.talla === this.tallaSeleccionada()
    )
  );

  readonly existencia = computed(() =>
    this.variante()?.stock ?? 0
  );

  readonly puedeAgregar = computed(() =>
    !!this.variante() &&
    this.existencia() > 0 &&
    this.cantidad() <= this.existencia()
  );

  seleccionarColor(color: string): void {
    this.colorSeleccionado.set(color);
    this.indiceImagen.set(0);
    this.cantidad.set(1);
    this.mensaje.set('');
  }

  seleccionarTalla(talla: string): void {
    this.tallaSeleccionada.set(talla);
    this.cantidad.set(1);
    this.mensaje.set('');
  }

  cambiarCantidad(cambio: number): void {
    const nuevaCantidad = this.cantidad() + cambio;

    if (
      nuevaCantidad >= 1 &&
      nuevaCantidad <= this.existencia()
    ) {
      this.cantidad.set(nuevaCantidad);
    }

    this.mensaje.set('');
  }

  simularAgregado(): void {
    if (!this.puedeAgregar()) {
      return;
    }

    this.mensaje.set(
      'Variante y cantidad verificadas. ' +
      'La integración con el carrito está pendiente.'
    );
  }
}
