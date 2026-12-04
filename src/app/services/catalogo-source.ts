import { CatalogoGestionDemoService } from './catalogo-gestion-demo.service';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, map } from 'rxjs';
import { CategoriaProducto, ProductoDemo } from '../data/productos-demo';

export interface CatalogoQuery { q?: string; categoria_id?: string; categoria?: CategoriaProducto; talla?: string; color?: string; precio_min?: number; precio_max?: number; pagina?: number; por_pagina?: number; }
export interface CatalogoPage<T> { data: T[]; meta: { pagina: number; por_pagina: number; total: number }; }
export interface CatalogoApiVariant { id: number; sku: string; talla: string; color: string; precio: string; moneda: string; disponible: boolean; }
export interface CatalogoApiProduct { id: number; nombre: string; descripcion: string; categoria: { id: number; nombre: string } | string; imagenes: Array<{ url: string; texto_alternativo?: string; variante_id?: number | null }>; variantes: CatalogoApiVariant[]; }
export interface CatalogoApiCard { id: number; nombre: string; imagen: string; precio_desde: string; }

/** Fuente intercambiable: demo explícita por defecto; HTTP solo cuando se configure su URL. */
@Injectable({ providedIn: 'root' })
export class CatalogoSource {
  private readonly catalogoGestion = inject(CatalogoGestionDemoService);
  private readonly http = inject(HttpClient);
  private readonly baseUrl = (globalThis as typeof globalThis & { SIENNA_API_URL?: string }).SIENNA_API_URL;
  readonly isDemo = !this.baseUrl;

  list(query: CatalogoQuery): Observable<CatalogoPage<ProductoDemo | CatalogoApiCard>> {
    if (!this.baseUrl) {
      let products = this.catalogoGestion.publicados().filter(p => (!query.q || `${p.nombre} ${p.categoria} ${p.color}`.toLocaleLowerCase('es-MX').includes(query.q.toLocaleLowerCase('es-MX')))
        && (!query.talla || p.variantes.some(v => v.talla === query.talla))
        && (!query.color || p.variantes.some(v => v.color === query.color))
        && (query.precio_min === undefined || p.precio >= query.precio_min)
        && (query.precio_max === undefined || p.precio <= query.precio_max));
      if (query.categoria) products = products.filter(p => p.categoria === query.categoria);
      const page = query.pagina ?? 1, size = query.por_pagina ?? 20;
      return of({ data: products.slice((page - 1) * size, page * size), meta: { pagina: page, por_pagina: size, total: products.length } });
    }
    let params = new HttpParams();
    for (const [key, value] of Object.entries(query)) if (key !== 'categoria' && value !== undefined && value !== '') params = params.set(key, value);
    return this.http.get<CatalogoPage<CatalogoApiCard>>(`${this.baseUrl}/api/v1/productos`, { params });
  }

  detail(id: string): Observable<ProductoDemo | CatalogoApiProduct | undefined> {
    if (!this.baseUrl) return of(this.catalogoGestion.publicados().find(p => String(p.id) === id));
    if (!/^\d+$/.test(id)) return of(undefined);
    return this.http.get<{ data: CatalogoApiProduct }>(`${this.baseUrl}/api/v1/productos/${id}`).pipe(map(response => response.data));
  }

  categories(): Observable<Array<{ id?: number; nombre: string }>> {
    if (!this.baseUrl) return of([{ nombre: 'Mujer' }, { nombre: 'Hombre' }, { nombre: 'Infantil' }]);
    return this.http.get<{ data: Array<{ id: number; nombre: string }> }>(`${this.baseUrl}/api/v1/categorias`).pipe(map(response => response.data));
  }
}
