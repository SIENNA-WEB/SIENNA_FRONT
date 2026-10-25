
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import {
  PRODUCTOS_DEMO,
  ProductoDemo,
} from '../../data/productos-demo';

@Component({
  selector: 'app-catalogo',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly parametros = toSignal(
    this.route.queryParamMap,
    { initialValue: this.route.snapshot.queryParamMap }
  );

  readonly productos: ProductoDemo[] = PRODUCTOS_DEMO;

  readonly categorias = ['Todas', 'Mujer', 'Hombre', 'Infantil'];

  readonly tallas = [
    'Todas',
    ...new Set(
      PRODUCTOS_DEMO.flatMap(p =>
        p.variantes.map(v => v.talla)
      )
    ),
  ];

  readonly categoriaActiva = signal('Todas');
  readonly tallaActiva = signal('Todas');
  readonly precioMinimo = signal<number | null>(null);
  readonly precioMaximo = signal<number | null>(null);

  readonly terminoBusqueda = computed(() =>
    (this.parametros().get('q') ?? '')
      .trim()
      .toLocaleLowerCase('es-MX')
  );

  readonly productosFiltrados = computed(() => {
    const categoria = this.categoriaActiva();
    const talla = this.tallaActiva();
    const minimo = this.precioMinimo();
    const maximo = this.precioMaximo();
    const busqueda = this.terminoBusqueda();

    return this.productos.filter(producto => {
      const coincideCategoria =
        categoria === 'Todas' ||
        producto.categoria === categoria;

      const coincideTalla =
        talla === 'Todas' ||
        producto.variantes.some(
          variante =>
            variante.talla === talla &&
            variante.stock > 0
        );

      const coincidePrecio =
        (minimo === null || producto.precio >= minimo) &&
        (maximo === null || producto.precio <= maximo);

      const texto = [
        producto.nombre,
        producto.categoria,
        ...producto.variantes.map(v => v.color),
      ]
        .join(' ')
        .toLocaleLowerCase('es-MX');

      const coincideBusqueda =
        !busqueda || texto.includes(busqueda);

      return (
        coincideCategoria &&
        coincideTalla &&
        coincidePrecio &&
        coincideBusqueda
      );
    });
  });

  seleccionarCategoria(categoria: string): void {
    this.categoriaActiva.set(categoria);
  }

  seleccionarTalla(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.tallaActiva.set(select.value);
  }

  private leerPrecio(event: Event): number | null {
    const valor = (event.target as HTMLInputElement).value;

    if (valor.trim() === '') return null;

    const numero = Number(valor);
    return Number.isFinite(numero)
      ? Math.max(0, numero)
      : null;
  }

  actualizarPrecioMinimo(event: Event): void {
    this.precioMinimo.set(this.leerPrecio(event));
  }

  actualizarPrecioMaximo(event: Event): void {
    this.precioMaximo.set(this.leerPrecio(event));
  }

  restablecerFiltros(): void {
    this.categoriaActiva.set('Todas');
    this.tallaActiva.set('Todas');
    this.precioMinimo.set(null);
    this.precioMaximo.set(null);

    void this.router.navigate(['/catalogo']);
  }

  obtenerImagen(producto: ProductoDemo): string {
    return producto.imagenes[0]?.src
      ?? '/imagenes/sin-imagen.svg';
  }

  obtenerAlt(producto: ProductoDemo): string {
    return producto.imagenes[0]?.alt
      ?? `Imagen de ${producto.nombre}`;
  }

  obtenerExistencia(producto: ProductoDemo): number {
    return producto.variantes.reduce(
      (total, variante) => total + variante.stock,
      0
    );
  }

  obtenerColores(producto: ProductoDemo): string {
    return [
      ...new Set(producto.variantes.map(v => v.color)),
    ].join(', ');
  }

  usarImagenRespaldo(event: Event): void {
    const imagen = event.target as HTMLImageElement;
    const respaldo = '/imagenes/sin-imagen.svg';

    if (imagen.getAttribute('src') !== respaldo) {
      imagen.src = respaldo;
    }
  }
}
