
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);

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
