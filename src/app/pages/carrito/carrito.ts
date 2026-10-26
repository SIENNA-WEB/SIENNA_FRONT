
import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  ArticuloCarrito,
  CompraDemoService,
} from '../../services/compra-demo.service';

@Component({
  selector: 'app-carrito',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.scss',
})
export class Carrito {

  readonly compra = inject(CompraDemoService);
  readonly mensaje = signal('');

  modificarCantidad(
    articulo: ArticuloCarrito,
    cambio: number
  ): void {

    this.mensaje.set('');

    const error = this.compra.cambiarCantidad(
      articulo.clave,
      articulo.cantidad + cambio
    );

    if (error) {
      this.mensaje.set(error);
    }
  }

  eliminarArticulo(clave: string): void {
    this.compra.quitarProducto(clave);
    this.mensaje.set('');
  }
}
