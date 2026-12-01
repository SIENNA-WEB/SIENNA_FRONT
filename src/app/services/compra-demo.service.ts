
import { Injectable, computed, signal } from '@angular/core';
import {
  PRODUCTOS_DEMO,
  ProductoDemo,
} from '../data/productos-demo';

export interface ArticuloCarrito {
  clave: string;
  productoId: number;
  nombre: string;
  precio: number;
  imagen: string;
  color: string;
  talla: string;
  cantidad: number;
}

export interface PedidoDemo {
  folio: string;
  fecha: string;
  clienteNombre: string;
  clienteCorreo: string;
  articulos: ArticuloCarrito[];
  unidades: number;
  total: number;
  estado: 'Recibido';
}

@Injectable({
  providedIn: 'root',
})
export class CompraDemoService {
  private readonly articulosState =
    signal<ArticuloCarrito[]>([]);

  private readonly pedidosState =
    signal<PedidoDemo[]>([]);

  readonly articulos = this.articulosState.asReadonly();
  readonly pedidos = this.pedidosState.asReadonly();

  readonly totalUnidades = computed(() =>
    this.articulos().reduce(
      (total, articulo) => total + articulo.cantidad,
      0
    )
  );

  readonly subtotal = computed(() =>
    this.articulos().reduce(
      (total, articulo) =>
        total + articulo.precio * articulo.cantidad,
      0
    )
  );

  readonly total = computed(() => this.subtotal());

  stockDisponible(articulo: ArticuloCarrito): number {
    const producto = PRODUCTOS_DEMO.find(
      p => p.id === articulo.productoId
    );

    return producto?.variantes.find(
      v =>
        v.color === articulo.color &&
        v.talla === articulo.talla
    )?.stock ?? 0;
  }

  agregarProducto(
    producto: ProductoDemo,
    color: string,
    talla: string,
    cantidad: number
  ): string | null {
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      return 'La cantidad no es válida.';
    }

    const variante = producto.variantes.find(
      v => v.color === color && v.talla === talla
    );

    if (!variante || variante.stock <= 0) {
      return 'Esta combinación no está disponible.';
    }

    const clave = `${producto.id}|${color}|${talla}`;

    const existente = this.articulos().find(
      a => a.clave === clave
    );

    const cantidadActual = existente?.cantidad ?? 0;

    if (cantidadActual + cantidad > variante.stock) {
      return 'La cantidad solicitada supera la disponibilidad de esta variante.';
    }

    if (existente) {
      this.articulosState.update(actuales =>
        actuales.map(a =>
          a.clave === clave
            ? { ...a, cantidad: a.cantidad + cantidad }
            : a
        )
      );

      return null;
    }

    const imagen =
      producto.imagenes.find(i => i.color === color)?.src ??
      producto.imagenes[0]?.src ??
      '';

    this.articulosState.update(actuales => [
      ...actuales,
      {
        clave,
        productoId: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen,
        color,
        talla,
        cantidad,
      },
    ]);

    return null;
  }

  cambiarCantidad(
    clave: string,
    nuevaCantidad: number
  ): string | null {
    const articulo = this.articulos().find(
      a => a.clave === clave
    );

    if (!articulo) {
      return 'Artículo no encontrado.';
    }

    if (!Number.isInteger(nuevaCantidad) || nuevaCantidad < 1) {
      return 'La cantidad debe ser mayor que cero.';
    }

    if (nuevaCantidad > this.stockDisponible(articulo)) {
      return 'La cantidad supera la existencia disponible.';
    }

    this.articulosState.update(actuales =>
      actuales.map(a =>
        a.clave === clave
          ? { ...a, cantidad: nuevaCantidad }
          : a
      )
    );

    return null;
  }

  quitarProducto(clave: string): void {
    this.articulosState.update(actuales =>
      actuales.filter(a => a.clave !== clave)
    );
  }

  vaciarCarrito(): void {
    this.articulosState.set([]);
  }

  confirmarPedido(
    nombre: string,
    correo: string
  ): { pedido: PedidoDemo | null; error: string | null } {
    const articulos = this.articulos();

    if (articulos.length === 0) {
      return {
        pedido: null,
        error: 'El carrito está vacío.',
      };
    }

    if (!nombre.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      return {
        pedido: null,
        error: 'Revisa el nombre y correo del cliente.',
      };
    }

    const cantidadesValidas = articulos.every(
      a =>
        Number.isInteger(a.cantidad) &&
        a.cantidad >= 1 &&
        a.cantidad <= this.stockDisponible(a)
    );

    if (!cantidadesValidas) {
      return {
        pedido: null,
        error: 'Revisa las existencias de los productos.',
      };
    }

    const numero = this.pedidos().length + 1;

    const pedido: PedidoDemo = {
      folio: `SIENNA-DEMO-${String(numero).padStart(3, '0')}`,
      fecha: new Date().toLocaleString('es-MX'),
      clienteNombre: nombre.trim(),
      clienteCorreo: correo.trim(),
      articulos: articulos.map(a => ({ ...a })),
      unidades: this.totalUnidades(),
      total: this.total(),
      estado: 'Recibido',
    };

    this.pedidosState.update(actuales => [
      pedido,
      ...actuales,
    ]);

    this.vaciarCarrito();

    return { pedido, error: null };
  }
}
