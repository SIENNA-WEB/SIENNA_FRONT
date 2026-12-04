import { CatalogoComercialService } from '../../services/catalogo-comercial.service';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductoDemo } from '../../data/productos-demo';
import { CATEGORIAS_CATALOGO } from '../../data/catalogo-taxonomia';
import { ProductoCard } from '../../components/producto-card/producto-card';
import { ImagenEditorial } from '../../components/imagen-editorial/imagen-editorial';
import { CATEGORY_CAMPAIGNS } from '../../data/home-editorial';
import { COLECCIONES_EDITORIALES, ColeccionEditorialId } from '../../data/colecciones-editoriales';

@Component({
  selector: 'app-catalogo',
  imports: [ProductoCard, ImagenEditorial],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  readonly catalogoGestion = inject(CatalogoComercialService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });
  get categorias(){return this.catalogoGestion.categorias();}
  readonly productos = this.catalogoGestion.publicados;
  readonly filtrosAbiertos = signal(false);
  readonly loading = this.catalogoGestion.loading;
  readonly error = this.catalogoGestion.error;
  readonly perPage = signal(12);

  // Una sola fuente de estado para URL directa, recarga, pestañas y menú.
  readonly categoria = computed(() => {
    const value = this.params().get('categoria')?.toLocaleLowerCase('es-MX');
    return this.categorias.find((c) => c.nombre.toLocaleLowerCase('es-MX') === value)?.nombre ?? '';
  });
  readonly categoryCampaign = computed(() =>
    this.categoria()
      ? CATEGORY_CAMPAIGNS[this.categoria() as keyof typeof CATEGORY_CAMPAIGNS]
      : undefined,
  );
  readonly coleccion = computed(() => this.params().get('coleccion') ?? '');
  readonly editorial = computed(() =>
    Object.prototype.hasOwnProperty.call(COLECCIONES_EDITORIALES, this.coleccion())
      ? COLECCIONES_EDITORIALES[this.coleccion() as ColeccionEditorialId]
      : undefined,
  );
  readonly subcategoria = computed(
    () => this.params().get('subcategoria')?.toLocaleLowerCase('es-MX') ?? '',
  );
  readonly subcategorias = computed(
    () => this.categorias.find((c) => c.nombre === this.categoria())?.subcategorias ?? [],
  );
  readonly subcategoriaNombre = computed(
    () => this.subcategorias().find((s) => s.id === this.subcategoria())?.nombre ?? '',
  );
  readonly seleccionValida = computed(
    () =>
      (!this.params().get('categoria') || !!this.categoria()) &&
      (!this.subcategoria() || this.subcategorias().some((s) => s.id === this.subcategoria())) &&
      (!this.coleccion() || !!this.editorial()),
  );
  readonly busqueda = computed(() => this.params().get('q') ?? '');
  readonly talla = computed(() => this.params().get('talla') ?? '');
  readonly color = computed(() => this.params().get('color') ?? '');
  readonly minimo = computed(() => this.numeroPrecio('precio_min'));
  readonly maximo = computed(() => this.numeroPrecio('precio_max'));
  readonly filtrosResumen = computed(() =>
    [this.talla(), this.color(), this.busqueda()].filter(Boolean).join(' / '),
  );
  readonly filtered = computed(() => {
    if (!this.seleccionValida()) return [];
    const q = this.busqueda().trim().toLocaleLowerCase('es-MX');
    return this.productos().filter(
      (p) =>
        (!this.categoria() || p.categoria === this.categoria()) &&
        (!this.subcategoria() || p.subcategoria === this.subcategoria()) &&
        (!this.coleccion() || this.editorial()!.productoIds.includes(p.id)) &&
        p.variantes.some(
          (v) =>
            (!this.talla() || v.talla === this.talla()) &&
            (!this.color() || v.color === this.color()),
        ) &&
        (this.minimo() === null || p.precio >= this.minimo()!) &&
        (this.maximo() === null || p.precio <= this.maximo()!) &&
        (!q ||
          [p.nombre, p.categoria, ...p.variantes.map((v) => v.color)]
            .join(' ')
            .toLocaleLowerCase('es-MX')
            .includes(q)),
    );
  });
  readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.filtered().length / this.perPage())),
  );
  readonly page = computed(() => {
    const page = Number(this.params().get('pagina') ?? 1);
    return Math.min(this.pageCount(), Number.isSafeInteger(page) && page > 0 ? page : 1);
  });
  readonly visible = computed(() =>
    this.filtered().slice((this.page() - 1) * this.perPage(), this.page() * this.perPage()),
  );
  readonly scopeProducts = computed(() =>
    this.productos().filter(
      (p) =>
        (!this.categoria() || p.categoria === this.categoria()) &&
        (!this.subcategoria() || p.subcategoria === this.subcategoria()) &&
        (!this.coleccion() || !!this.editorial()?.productoIds.includes(p.id)),
    ),
  );
  readonly colors = computed(() => [
    ...new Set(this.scopeProducts().flatMap((p) => p.variantes.map((v) => v.color))),
  ]);
  readonly sizes = computed(() => [...new Set(this.scopeProducts().flatMap((p) => p.tallas))]);

  seleccionarCategoria(categoria: string): Promise<boolean> {
    return this.navegar({
      categoria: categoria || null,
      coleccion: null,
      subcategoria: null,
      q: null,
      talla: null,
      color: null,
      pagina: null,
    });
  }
  seleccionarSubcategoria(subcategoria: string): Promise<boolean> {
    return this.navegar({
      subcategoria: subcategoria || null,
      talla: null,
      color: null,
      pagina: null,
    });
  }
  filtrar(campo: 'q' | 'talla' | 'color', value: string): Promise<boolean> {
    return this.navegar({ [campo]: value || null, pagina: null }, campo === 'q');
  }
  precio(event: Event, campo: 'min' | 'max'): void {
    const value = (event.target as HTMLInputElement).value;
    void this.navegar(
      {
        [campo === 'min' ? 'precio_min' : 'precio_max']:
          value === '' ? null : Math.max(0, Number(value)),
        pagina: null,
      },
      true,
    );
  }
  setPage(page: number): void {
    void this.navegar({ pagina: Math.min(this.pageCount(), Math.max(1, page)) });
    document.querySelector('.catalogo')?.scrollIntoView({ behavior: 'smooth' });
  }
  reset(): Promise<boolean> {
    return this.navegar({
      talla: null,
      color: null,
      q: null,
      precio_min: null,
      precio_max: null,
      pagina: null,
    });
  }
  verTodo(): Promise<boolean> {
    return this.router.navigate(['/catalogo']);
  }
  private navegar(queryParams: Params, replaceUrl = false): Promise<boolean> {
    return this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl,
    });
  }
  private numeroPrecio(campo: string): number | null {
    const value = this.params().get(campo);
    const number = value === null || value === '' ? NaN : Number(value);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }
  image(p: ProductoDemo): string {
    return p.imagenes[0]?.src ?? '/imagenes/sin-imagen.svg';
  }
  alt(p: ProductoDemo): string {
    return p.imagenes[0]?.alt ?? 'Fotografía pendiente de ' + p.nombre;
  }
  colorNames(p: ProductoDemo): string {
    return [...new Set(p.variantes.map((v) => v.color))].join(' · ');
  }
  sizeNames(p: ProductoDemo): string {
    return p.tallas.join(' / ');
  }
  available(p: ProductoDemo): boolean {
    return p.variantes.some((v) => v.disponible);
  }
}
