import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomeTile } from '../../data/home-editorial';
import { ImagenEditorial } from '../imagen-editorial/imagen-editorial';

@Component({
  selector: 'app-editorial-enlace',
  imports: [RouterLink, ImagenEditorial],
  template: `
    <a
      class="editorial-link"
      [class.pending]="!!tile().pendiente"
      [routerLink]="tile().pendiente ? null : (tile().ruta ?? '/catalogo')"
      [queryParams]="tile().ruta ? null : tile().query"
      [attr.aria-disabled]="tile().pendiente ? 'true' : null"
    >
      <app-imagen-editorial
        [image]="tile().imagen"
        (loaded)="provisional = $event && tile().imagen.fallbackTone !== 'dark'"
      />
      <span class="editorial-shade" aria-hidden="true"></span>
      <div class="editorial-copy" [class.provisional]="provisional">
        <h2>{{ tile().titulo }}</h2>
        @if (tile().subtitulo) {
          <p>{{ tile().subtitulo }}</p>
        }
        <span class="editorial-action">{{
          tile().pendiente ? 'Próximamente' : (tile().cta ?? 'Ver colección')
        }}</span>
        @if (tile().pendiente) {
          <small>{{ tile().pendiente }}</small>
        }
      </div>
    </a>
  `,
  styleUrl: './editorial-enlace.scss',
})
export class EditorialEnlace {
  readonly tile = input.required<HomeTile>();
  provisional = false;
}
