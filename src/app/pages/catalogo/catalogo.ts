
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-catalogo',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private readonly route = inject(ActivatedRoute);

  private readonly parametros = toSignal(
    this.route.queryParamMap,
    { initialValue: this.route.snapshot.queryParamMap }
  );

  readonly categorias = ['Todas', 'Mujer', 'Hombre', 'Infantil'];
  readonly categoriaActiva = signal('Todas');

  readonly productos = [
    {
      id: 1,
      nombre: 'Vestido midi de lino',
      categoria: 'Mujer',
      precio: 1299,
      color: 'Beige',
      tallas: ['CH', 'M', 'G'],
    },
    {
      id: 2,
      nombre: 'Camisa de algodón',
      categoria: 'Hombre',
      precio: 899,
      color: 'Blanco',
      tallas: ['CH', 'M', 'G', 'XG'],
    },
    {
      id: 3,
      nombre: 'Conjunto casual infantil',
      categoria: 'Infantil',
      precio: 749,
      color: 'Azul',
      tallas: ['4', '6', '8', '10'],
    },
    {
      id: 4,
      nombre: 'Blusa de manga larga',
      categoria: 'Mujer',
      precio: 699,
      color: 'Negro',
      tallas: ['CH', 'M', 'G'],
    },
  ];

  readonly productosFiltrados = computed(() => {
    const categoria = this.categoriaActiva();
    const busqueda = (this.parametros().get('q') ?? '')
      .trim()
      .toLocaleLowerCase('es-MX');

    return this.productos.filter(producto => {
      const coincideCategoria =
        categoria === 'Todas' || producto.categoria === categoria;

      const texto = `${producto.nombre} ${producto.categoria} ${producto.color}`
        .toLocaleLowerCase('es-MX');

      return coincideCategoria && texto.includes(busqueda);
    });
  });
}
