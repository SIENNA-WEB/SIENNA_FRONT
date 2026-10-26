
import { Component, inject, signal } from '@angular/core';
import { filter } from 'rxjs';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);

  // Señal reactiva: actualiza la navegación superior al cambiar de ruta.
  private readonly rutaActual = signal(this.router.url);

  constructor() {
    this.router.events.pipe(filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd))
      .subscribe(evento => { this.rutaActual.set(evento.urlAfterRedirects); this.menuAbierto.set(false); });
  }

  esPersonal(): boolean { return this.rutaActual().startsWith('/personal'); }
  esAdmin(): boolean { return this.rutaActual().startsWith('/administracion'); }
  esOperativo(): boolean { return this.esPersonal() || this.esAdmin(); }

  readonly menuAbierto = signal(false);
  readonly busquedaAbierta = signal(false);

  terminoBusqueda = '';

  actualizarBusqueda(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.terminoBusqueda = input.value;
  }

  buscar(event: Event): void {
    event.preventDefault();

    const q = this.terminoBusqueda.trim();

    void this.router.navigate(['/catalogo'], {
      queryParams: q ? { q } : {},
    });

    this.busquedaAbierta.set(false);
    this.menuAbierto.set(false);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
