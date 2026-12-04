import { SUCURSAL_DEMO } from '../data/sucursal-demo';
import { OperacionDemoService, EstadoPedido } from './operacion-demo.service';
import { CatalogoGestionDemoService } from './catalogo-gestion-demo.service';

import { Injectable, computed, inject, signal } from '@angular/core';
import {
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
  estado: EstadoPedido;
}

@Injectable({
  providedIn: 'root',
})
export class CompraDemoService {
  private readonly operacion = inject(OperacionDemoService);
  private readonly catalogoGestion = inject(CatalogoGestionDemoService);
  private readonly articulosState =
    signal<ArticuloCarrito[]>([]);

  private readonly pedidosState =
    signal<PedidoDemo[]>([]);

  readonly articulos = this.articulosState.asReadonly();
  readonly pedidos = computed(()=>this.pedidosState().map(p=>({...p,estado:this.operacion.pedidos().find(o=>o.folio===p.folio)?.estado??p.estado})));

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
    const producto = this.catalogoGestion.publicados().find(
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
    if (!producto.demo) return 'Usa el carrito conectado cuando esté disponible.';
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      return 'La cantidad no es válida.';
    }

    const vigente=this.catalogoGestion.publicados().find(p=>p.id===producto.id);
    const variante = vigente?.variantes.find(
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
        precio: variante.precio,
        imagen,
        color,
        talla,
        cantidad,
      },
    ]);

    return null;
  }

  /** Alta conjunta: valida cada pieza con las mismas reglas del carrito y revierte el lote ante un error. */
  agregarLote(piezas: { producto: ProductoDemo; color: string; talla: string; cantidad: number }[]): string | null {
    if (!piezas.length) return 'Selecciona al menos una prenda.';
    const anterior = this.articulos();
    for (const p of piezas) {
      const error = this.agregarProducto(p.producto, p.color, p.talla, p.cantidad);
      if (error) { this.articulosState.set(anterior); return error; }
    }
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

    const actualizados=articulos.map(a=>{const p=this.catalogoGestion.publicados().find(p=>p.id===a.productoId)!;const v=p.variantes.find(v=>v.color===a.color&&v.talla===a.talla)!;return {...a,precio:v.precio,nombre:p.nombre};});
    if(actualizados.some((a,i)=>a.precio!==articulos[i].precio)){this.articulosState.set(actualizados);return {pedido:null,error:'El precio cambió. Revisa el total actualizado y vuelve a confirmar.'};}
    const operacion=this.operacion.registrarCompra({cliente:nombre.trim(),correo:correo.trim(),fecha:new Date().toLocaleDateString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric'}),total:this.total(),articulos:actualizados.map(a=>`${a.cantidad} × ${a.nombre} (${a.talla} / ${a.color})`).join(' · '),sucursal:SUCURSAL_DEMO.nombre});
    for(const a of actualizados){const v=this.catalogoGestion.publicados().find(p=>p.id===a.productoId)!.variantes.find(v=>v.color===a.color&&v.talla===a.talla)!;this.catalogoGestion.ajustar(a.productoId,v.id,-a.cantidad,`Compra ${operacion.folio}`,'Checkout demo');}

    const pedido: PedidoDemo = {
      folio: operacion.folio!,
      fecha: new Date().toLocaleString('es-MX'),
      clienteNombre: nombre.trim(),
      clienteCorreo: correo.trim(),
      articulos: actualizados,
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
