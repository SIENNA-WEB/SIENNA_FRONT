import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductoDemo } from '../../data/productos-demo';
import { colorPrenda } from '../../utils/color-producto';
import { ComercioConectadoService } from '../../services/comercio-conectado.service';
import { FavoritosDemoService } from '../../services/favoritos-demo.service';

@Component({
  selector: 'app-producto-card',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './producto-card.html',
  styleUrl: './producto-card.scss',
})
export class ProductoCard {
  readonly favoritos = inject(FavoritosDemoService);
  readonly comercio=inject(ComercioConectadoService);
  readonly marcado=computed(()=>this.product().demo?this.favoritos.contiene(this.product().id):this.comercio.contiene(this.product()));
  alternar(){const p=this.product();if(p.demo)this.favoritos.toggle(p.id);else void this.comercio.alternarFavorito(p);}
  readonly product = input.required<ProductoDemo>();
  readonly image = input('/imagenes/sin-imagen.svg');
  readonly alt = input('Imagen de prenda');
  readonly available = input(true);
  readonly colorNames = input('');
  readonly sizeNames = input('');
  readonly selectedColor = signal('');
  readonly colors = computed(() => [...new Set(this.product().variantes.map((v) => v.color))]);
  readonly activeColor = computed(() =>
    this.colors().includes(this.selectedColor()) ? this.selectedColor() : this.product().color,
  );
  readonly colorAvailable = computed(
    () =>
      this.available() &&
      this.product().variantes.some((v) => v.color === this.activeColor() && v.disponible),
  );
  readonly photos = computed(() =>
    this.product().imagenes.filter((i) => i.color === this.activeColor()),
  );
  readonly front = computed(
    () => this.photos().find((i) => i.vista === 'frontal') ?? this.photos()[0],
  );
  readonly back = computed(() => this.photos().find((i) => i.vista === 'posterior'));
  readonly colorPrenda = colorPrenda;

  fallback(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.onerror = null;
    img.src = '/imagenes/sin-imagen.svg';
  }
}
