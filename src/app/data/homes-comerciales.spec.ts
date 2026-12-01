import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { Inicio } from '../pages/inicio/inicio';
import { HOMES_COMERCIALES, seleccionHome } from './homes-comerciales';
import { PRODUCTOS_DEMO } from './productos-demo';
import { productosColeccion } from './colecciones-editoriales';

describe('Tres Homes comerciales reutilizables', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  for (const home of Object.values(HOMES_COMERCIALES)) {
    it('resuelve URL directa ' + home.ruta + ' con configuración y productos propios', async () => {
      const harness = await RouterTestingHarness.create();
      const page = await harness.navigateByUrl(home.ruta, Inicio);
      expect(page.home()).toBe(home);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(
        home.campaigns[0].titulo,
      );
      expect(
        harness.routeNativeElement?.querySelectorAll('.campaign-mosaics app-editorial-enlace'),
      ).toHaveLength(4);
      expect(
        harness.routeNativeElement?.querySelectorAll('.secondary-banners app-editorial-enlace'),
      ).toHaveLength(2);
      const selection = seleccionHome(home);
      const products = [...selection.novedades, ...selection.destacados];
      expect(products.length).toBe(home.categoria === 'Mujer' ? 10 : 7);
      expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
      expect(products.every((p) => p.categoria === home.categoria)).toBe(true);
    });

    it('cambia las tres campañas y sus mosaicos sin perder el ámbito de ' + home.id, async () => {
      const harness = await RouterTestingHarness.create();
      const page = await harness.navigateByUrl(home.ruta, Inicio);
      for (let index = 0; index < 3; index++) {
        harness
          .routeNativeElement!.querySelectorAll<HTMLButtonElement>('[role=tab]')
          [index].click();
        harness.detectChanges();
        expect(page.campaign()).toBe(home.campaigns[index]);
        expect(
          [...harness.routeNativeElement!.querySelectorAll('.campaign-mosaics h2')].map(
            (el) => el.textContent,
          ),
        ).toEqual(home.campaigns[index].mosaicos.map((t) => t.titulo));
        expect(
          harness.routeNativeElement?.querySelector('.hero-cta')?.getAttribute('href'),
        ).toContain('/catalogo');
        if (home.categoria) expect(page.campaign().query.categoria).toBe(home.categoria);
      }
    });
  }

  it('restablece campaña e identidad al navegar consecutivamente entre Homes', async () => {
    const harness = await RouterTestingHarness.create();
    for (const home of Object.values(HOMES_COMERCIALES)) {
      const page = await harness.navigateByUrl(home.ruta, Inicio);
      expect(page.activeCampaign()).toBe(0);
      expect(page.home().id).toBe(home.id);
      page.seleccionarCampania(2);
      harness.detectChanges();
    }
    expect(TestBed.inject(Router).url).toBe('/infantil');
  });

  it('la raíz redirige a Mujer y su mosaico filtra la subcategoría exacta', async () => {
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/', Inicio);
    expect(TestBed.inject(Router).url).toBe('/mujer');
    expect(page.home().id).toBe('mujer');
    harness.detectChanges();
    (
      harness.routeNativeElement!.querySelector(
        '.campaign-mosaics a[href*="subcategoria=vestidos"]',
      ) as HTMLAnchorElement
    ).click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/catalogo?categoria=Mujer&subcategoria=vestidos');
    harness.detectChanges();
    expect(harness.routeNativeElement!.querySelector('.count')?.textContent).toContain('2 prendas');
  });

  it('el banner TOPS EDIT mantiene el ámbito de Mujer y Cozy Club enlaza a prendas de punto', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mujer', Inicio);
    (
      harness.routeNativeElement!.querySelector(
        '.secondary-banners a[href*="subcategoria=tops"]',
      ) as HTMLAnchorElement
    ).click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/catalogo?categoria=Mujer&subcategoria=tops');
    const page = await harness.navigateByUrl('/mujer', Inicio);
    page.seleccionarCampania(2);
    harness.detectChanges();
    expect(page.campaign().query).toEqual({ subcategoria: 'punto', categoria: 'Mujer' });
    expect(harness.routeNativeElement?.querySelector('.campaign-pending')).toBeNull();
    expect(page.campaign().mosaicos.map((tile) => tile.titulo)).toEqual(['Pantalones', 'Prendas de punto', 'Tops', 'Camisas']);
  });

  it('documenta dependencias sin fabricar subcategorías ni habilitar enlaces inexistentes', async () => {
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/mujer', Inicio);
    expect(page.campaign().mosaicos.map((tile) => tile.titulo)).toEqual([
      'Vestidos', 'Tops', 'Faldas', 'Camisas',
    ]);
    expect(page.campaign().mosaicos.every((tile) => !tile.pendiente)).toBe(true);
    const hombre = await harness.navigateByUrl('/hombre', Inicio);
    hombre.seleccionarCampania(2);
    harness.detectChanges();
    const pending = harness.routeNativeElement!.querySelector(
      '.campaign-mosaics [aria-disabled=true]',
    )!;
    expect(pending.textContent).toContain('Jeans');
    expect(pending.hasAttribute('href')).toBe(false);
    for (const home of Object.values(HOMES_COMERCIALES)) {
      for (const tile of [...home.banners, ...home.campaigns.flatMap((c) => c.mosaicos)]) {
        if (tile.pendiente || tile.ruta) continue;
        const pool = tile.query.coleccion
          ? productosColeccion(tile.query.coleccion)
          : PRODUCTOS_DEMO;
        expect(
          pool.some(
            (p) =>
              (!tile.query.categoria || p.categoria === tile.query.categoria) &&
              (!tile.query.subcategoria || p.subcategoria === tile.query.subcategoria),
          ),
        ).toBe(true);
        expect(tile.query).not.toHaveProperty('q');
      }
    }
  });
});
