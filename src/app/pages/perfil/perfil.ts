import { CatalogoGestionDemoService } from '../../services/catalogo-gestion-demo.service';

import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  ProductoDemo,
} from '../../data/productos-demo';

type Categoria = ProductoDemo['categoria'];

@Component({
  selector: 'app-perfil',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss',
})
export class Perfil {
  private readonly catalogoGestion = inject(CatalogoGestionDemoService);
  // Datos ficticios. No existe una sesión autenticada.
  readonly nombre = signal('Cliente de ejemplo');
  readonly correo = signal('cliente@ejemplo.com');
  readonly mensaje = signal('');

  readonly tallas = ['CH', 'M', 'G', 'XG'];
  readonly colores = ['Beige', 'Negro', 'Blanco', 'Azul'];

  readonly categorias: Categoria[] = [
    'Mujer',
    'Hombre',
    'Infantil',
  ];

  readonly tallaPreferida = signal('M');
  readonly colorPreferido = signal('Beige');
  readonly categoriasSeleccionadas = signal<Categoria[]>(['Mujer']);

  readonly favoritosIds = signal<number[]>([1]);

  readonly favoritos = computed(() =>
    this.catalogoGestion.publicados().filter(producto =>
      this.favoritosIds().includes(producto.id)
    )
  );

  // Historial ficticio para demostrar la interfaz.
  readonly vistosRecientemente = this.catalogoGestion.publicados().slice(0, 2);

  // Recomendación sencilla, sin inteligencia artificial.
  readonly recomendaciones = computed(() => {
    const categorias = this.categoriasSeleccionadas();

    return this.catalogoGestion.publicados().filter(producto =>
      categorias.includes(producto.categoria)
    ).slice(0, 4);
  });

  actualizarNombre(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.nombre.set(input.value);
    this.mensaje.set('');
  }

  actualizarCorreo(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.correo.set(input.value);
    this.mensaje.set('');
  }

  guardarDatos(event: Event): void {
    event.preventDefault();

    const nombre = this.nombre().trim();
    const correo = this.correo().trim();

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

    if (!nombre || !correoValido) {
      this.mensaje.set(
        'Ingresa un nombre y un correo electrónico válido.'
      );
      return;
    }

    this.mensaje.set(
      'Cambios aplicados únicamente en esta demostración. ' +
      'No se guardaron en una cuenta ni en una base de datos.'
    );
  }

  seleccionarTalla(talla: string): void {
    this.tallaPreferida.set(talla);
  }

  seleccionarColor(color: string): void {
    this.colorPreferido.set(color);
  }

  alternarCategoria(categoria: Categoria): void {
    this.categoriasSeleccionadas.update(actuales =>
      actuales.includes(categoria)
        ? actuales.filter(valor => valor !== categoria)
        : [...actuales, categoria]
    );
  }

  esFavorito(id: number): boolean {
    return this.favoritosIds().includes(id);
  }

  alternarFavorito(id: number): void {
    this.favoritosIds.update(actuales =>
      actuales.includes(id)
        ? actuales.filter(valor => valor !== id)
        : [...actuales, id]
    );
  }
}
