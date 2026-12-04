import { CatalogoGestionDemoService } from '../../services/catalogo-gestion-demo.service';

import { StyleStudioService } from '../../services/style-studio.service';
import { FavoritosDemoService } from '../../services/favoritos-demo.service';
import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';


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

  readonly studio = inject(StyleStudioService);
  private readonly favoritosService = inject(FavoritosDemoService);
  readonly preferencias = this.studio.preferencias;
  readonly favoritos = computed(() => this.catalogoGestion.publicados().filter(p=>this.favoritosService.contiene(p.id)));
  readonly vistosRecientemente = computed(() => this.studio.vistos().map(id=>this.catalogoGestion.publicados().find(p=>p.id===id)).filter(p=>p!==undefined));
  readonly recomendaciones = computed(() => this.studio.paraTi());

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

  esFavorito(id:number):boolean{return this.favoritosService.contiene(id);}
  alternarFavorito(id:number):void{this.favoritosService.toggle(id);}
}
