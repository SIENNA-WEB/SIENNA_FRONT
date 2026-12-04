import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-acceso-denegado',
  imports: [RouterLink],
  template: `<section class="int-shell"><header class="int-heading"><p>SIENNA / SEGURIDAD</p><h1>Acceso restringido.</h1><span>403 · Permisos insuficientes</span></header><main class="int-card"><h2>Esta sección no está disponible para tu cuenta.</h2><p>Tu rol actual no tiene acceso a este apartado. Gestiona tu cuenta o vuelve a la tienda.</p><a routerLink="/cuenta-conectada">Gestionar mi cuenta →</a><a routerLink="/catalogo">← Volver a la tienda</a></main></section>`,
  styleUrl: '../pago-conectado/integracion.scss',
})
export class AccesoDenegado {}
