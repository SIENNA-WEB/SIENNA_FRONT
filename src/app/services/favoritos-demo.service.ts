import { Injectable, signal } from '@angular/core';

/** Favoritos locales del catálogo demo, compartidos entre tarjetas y detalle. */
@Injectable({ providedIn: 'root' })
export class FavoritosDemoService {
  private readonly ids = signal<ReadonlySet<number>>(new Set());
  contiene(id: number): boolean {
    return this.ids().has(id);
  }
  toggle(id: number): void {
    this.ids.update((actual) => {
      const siguiente = new Set(actual);
      siguiente.has(id) ? siguiente.delete(id) : siguiente.add(id);
      return siguiente;
    });
  }
}
