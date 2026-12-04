import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Pedidos } from './pedidos';

describe('Mis pedidos: navegación contextual', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([
      { path: 'pedidos', component: Pedidos },
    ])] });
  });

  async function comprobar(harness: RouterTestingHarness, url: string, texto: string, destino: string) {
    await harness.navigateByUrl(url, Pedidos);
    harness.detectChanges();
    const enlace = harness.routeNativeElement?.querySelector<HTMLAnchorElement>('.sienna-return');
    expect(enlace?.textContent).toContain(texto);
    expect(enlace?.getAttribute('href')).toBe(destino);
  }

  it('regresa al perfil cuando el acceso viene de Mi cuenta', async () => {
    await comprobar(await RouterTestingHarness.create(), '/pedidos?origen=cuenta', 'Volver a mi cuenta', '/perfil');
  });
  it('después de confirmar una compra regresa al catálogo, no al checkout', async () => {
    await comprobar(await RouterTestingHarness.create(), '/pedidos?origen=compra', 'Continuar comprando', '/catalogo');
  });
  it('permite volver a la tienda si se abre Mis pedidos directamente', async () => {
    await comprobar(await RouterTestingHarness.create(), '/pedidos', 'Volver a la tienda', '/catalogo');
  });
  it('actualiza el retorno al cambiar el origen y no permite destinos arbitrarios', async () => {
    const harness = await RouterTestingHarness.create();
    await comprobar(harness, '/pedidos?origen=cuenta', 'Volver a mi cuenta', '/perfil');
    await comprobar(harness, '/pedidos?origen=https%3A%2F%2Fexample.com', 'Volver a la tienda', '/catalogo');
    await comprobar(harness, '/pedidos?origen=compra', 'Continuar comprando', '/catalogo');
  });
});
