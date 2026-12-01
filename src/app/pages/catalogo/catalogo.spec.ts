import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Catalogo } from './catalogo';
import { PRODUCTOS_DEMO } from '../../data/productos-demo';
import { CATEGORIAS_CATALOGO } from '../../data/catalogo-taxonomia';

describe('Catálogo: navegación por URL, categoría y subcategoría', () => {
  it('filtra WINTER EDIT por la selección editorial y respeta la categoría padre', async () => {
    const harness = await RouterTestingHarness.create();
    const catalogo = await harness.navigateByUrl('/catalogo?coleccion=winter-edit', Catalogo);
    expect(catalogo.filtered().map((p) => p.id)).toEqual([11, 15, 17, 21]);
    await harness.navigateByUrl('/catalogo?coleccion=winter-edit&categoria=Mujer', Catalogo);
    expect(catalogo.filtered().map((p) => p.id)).toEqual([11]);
    expect(harness.routeNativeElement?.querySelector('.category-campaign h2')?.textContent).toBe(
      'HER STYLE',
    );
  });
  it('identifica Denim como pendiente sin recomendar prendas ajenas a esa colección', async () => {
    const harness = await RouterTestingHarness.create();
    const catalogo = await harness.navigateByUrl('/catalogo?coleccion=denim', Catalogo);
    expect(catalogo.filtered()).toHaveLength(0);
    expect(harness.routeNativeElement?.textContent).toContain('Aún no hay prendas confirmadas');
    expect(harness.routeNativeElement?.querySelectorAll('app-producto-card')).toHaveLength(0);
  });
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'catalogo', component: Catalogo }])],
    }).compileComponents();
  });

  for (const [categoria, count] of [
    ['Mujer', 10],
    ['Hombre', 7],
    ['Infantil', 7],
  ] as const) {
    it(
      'resuelve URL directa de ' + categoria + ', selecciona su pestaña y excluye otras categorías',
      async () => {
        const harness = await RouterTestingHarness.create();
        const catalogo = await harness.navigateByUrl('/catalogo?categoria=' + categoria, Catalogo);
        expect(catalogo.filtered()).toHaveLength(count);
        expect(catalogo.filtered().every((p) => p.categoria === categoria)).toBe(true);
        expect(
          harness.routeNativeElement
            ?.querySelector('.categorias [aria-pressed="true"]')
            ?.textContent?.trim(),
        ).toBe(categoria);
        expect(harness.routeNativeElement?.querySelectorAll('app-producto-card')).toHaveLength(
          count,
        );
      },
    );
  }

  for (const categoria of CATEGORIAS_CATALOGO) {
    for (const sub of categoria.subcategorias) {
      it(
        'filtra por claves exactas ' + categoria.nombre + '/' + sub.id + ' sin depender de q',
        async () => {
          const harness = await RouterTestingHarness.create();
          const catalogo = await harness.navigateByUrl(
            '/catalogo?categoria=' + categoria.nombre + '&subcategoria=' + sub.id,
            Catalogo,
          );
          const expected = PRODUCTOS_DEMO.filter(
            (p) => p.categoria === categoria.nombre && p.subcategoria === sub.id,
          );
          expect(expected.length).toBeGreaterThan(0);
          expect(catalogo.filtered().map((p) => p.id)).toEqual(expected.map((p) => p.id));
          expect(catalogo.busqueda()).toBe('');
          expect(
            harness.routeNativeElement
              ?.querySelector('.subcategorias [aria-pressed="true"]')
              ?.textContent?.trim(),
          ).toBe(sub.nombre);
        },
      );
    }
  }

  it('actualiza URL y resultados al pulsar pestañas y subcategorías sin recrear la página', async () => {
    const harness = await RouterTestingHarness.create();
    const catalogo = await harness.navigateByUrl(
      '/catalogo?categoria=Mujer&subcategoria=vestidos',
      Catalogo,
    );
    const tab = [
      ...harness.routeNativeElement!.querySelectorAll<HTMLButtonElement>('.categorias button'),
    ].find((b) => b.textContent?.trim() === 'Infantil')!;
    tab.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/catalogo?categoria=Infantil');
    expect(catalogo.filtered()).toHaveLength(7);
    const sub = [
      ...harness.routeNativeElement!.querySelectorAll<HTMLButtonElement>('.subcategorias button'),
    ].find((b) => b.textContent?.trim() === 'Conjuntos')!;
    sub.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toContain('subcategoria=conjuntos');
    expect(catalogo.filtered().map((p) => p.id)).toEqual([3, 20]);
  });

  it('sincroniza cambios consecutivos de URL en el mismo componente y restablece la paginación', async () => {
    const harness = await RouterTestingHarness.create();
    const catalogo = await harness.navigateByUrl('/catalogo?pagina=2', Catalogo);
    expect(catalogo.page()).toBe(2);
    await catalogo.seleccionarCategoria('Mujer');
    await harness.fixture.whenStable();
    expect(catalogo.page()).toBe(1);
    await harness.navigateByUrl('/catalogo?categoria=Hombre&subcategoria=camisas', Catalogo);
    expect(catalogo.filtered().map((p) => p.id)).toEqual([2]);
  });

  for (const path of [
    '?categoria=Desconocida',
    '?categoria=Hombre&subcategoria=vestidos',
    '?subcategoria=vestidos',
  ]) {
    it('no amplía al catálogo completo una selección inválida: ' + path, async () => {
      const harness = await RouterTestingHarness.create();
      const catalogo = await harness.navigateByUrl('/catalogo' + path, Catalogo);
      expect(catalogo.seleccionValida()).toBe(false);
      expect(catalogo.filtered()).toHaveLength(0);
    });
  }

  it('combina talla y color sobre la misma variante', async () => {
    const harness = await RouterTestingHarness.create();
    const catalogo = await harness.navigateByUrl(
      '/catalogo?categoria=Mujer&subcategoria=vestidos&talla=G&color=Negro',
      Catalogo,
    );
    expect(catalogo.filtered()).toHaveLength(0);
  });

  it('limpia filtros conservando la colección y la subcategoría elegidas', async () => {
    const harness = await RouterTestingHarness.create();
    const catalogo = await harness.navigateByUrl(
      '/catalogo?categoria=Mujer&subcategoria=vestidos&q=midi&precio_min=100',
      Catalogo,
    );
    await catalogo.reset();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/catalogo?categoria=Mujer&subcategoria=vestidos');
    expect(catalogo.filtered().map((p) => p.id)).toEqual([1, 9]);
  });
});
