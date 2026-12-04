import { provideHttpClient } from '@angular/common/http';
import { AccesoDemoService } from './services/acceso-demo.service';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { OperacionDemoService } from './services/operacion-demo.service';
import { CatalogoGestionDemoService } from './services/catalogo-gestion-demo.service';

describe('Backoffice: navegación y datos de demostración', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({imports:[App],providers:[provideRouter(routes),provideHttpClient()]}).compileComponents();
  });
  async function abrir(ruta: string) {
    TestBed.inject(AccesoDemoService).entrar(ruta.startsWith('/administracion')?'admin':'employee');
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl(ruta);
    await fixture.whenStable();
    fixture.detectChanges();
    return {fixture, router, html: fixture.nativeElement as HTMLElement};
  }
  it('separa administración del escaparate y mantiene enlaces del rol', async () => {
    const {html, fixture, router} = await abrir('/administracion');
    expect(html.querySelector('.encabezado')).toBeNull();
    expect(html.querySelector('.pie-pagina')).toBeNull();
    expect(html.querySelector('.bo-sidebar')).not.toBeNull();
    expect(html.querySelector('.bo-nav a[href="/administracion/productos"]')).not.toBeNull();
    expect(html.querySelector('.bo-nav a[href="/personal/pedidos"]')).toBeNull();
    await router.navigateByUrl('/mujer');
    await fixture.whenStable(); fixture.detectChanges();
    expect(html.querySelector('.bo-sidebar')).toBeNull();
    expect(html.querySelector('.encabezado')).not.toBeNull();
    expect(html.querySelector('.pie-pagina')).not.toBeNull();
  });
  it('muestra indicadores calculados con el catálogo compartido', async () => {
    const {html, fixture} = await abrir('/administracion');
    const catalogo = TestBed.inject(CatalogoGestionDemoService);
    const operacion = TestBed.inject(OperacionDemoService);
    expect(html.querySelector('.metric-blue strong')?.textContent).toBe(String(catalogo.todos().length));
    expect(html.querySelector('.metric-violet strong')?.textContent).toBe(String(catalogo.variantes().length));
    expect(html.querySelector('.metric-green strong')?.textContent).toBe(String(operacion.pedidos().length));
    expect(html.querySelector('.metric-amber strong')?.textContent).toBe('3');
    expect(operacion.cambiarEstado(1044,'Entregado')).toBe(false);
    expect(operacion.confirmarEntrega(1044,'SIENNA-DEMO-1044')).toBe(true);
    fixture.detectChanges();
    expect(html.querySelector('.metric-amber strong')?.textContent).toBe('2');
  });
  it('el historial del personal solo muestra entregados y no ofrece módulos administrativos', async () => {
    const {html} = await abrir('/personal/historial');
    expect(html.querySelector('.encabezado')).toBeNull();
    expect(html.querySelector('.bo-nav a[href="/administracion/productos"]')).toBeNull();
    expect(html.querySelectorAll('.ops-table-wrap tbody tr')).toHaveLength(1);
    expect(html.querySelector('.ops-table-wrap tbody')?.textContent).toContain('#1045');
    expect(html.querySelector('.ops-table-wrap tbody')?.textContent).not.toContain('#1042');
  });
  it('conserva la confirmación de entrega y alterna el menú lateral', async () => {
    const {html,fixture} = await abrir('/personal/entrega/1044');
    expect(html.querySelector('#folioPickup')).not.toBeNull();
    const toggle = html.querySelector<HTMLButtonElement>('.bo-toggle')!;
    toggle.click(); fixture.detectChanges();
    expect(html.querySelector('.bo-layout')?.classList.contains('bo-compact')).toBe(true);
    toggle.click(); fixture.detectChanges();
    expect(html.querySelector('.bo-layout')?.classList.contains('bo-compact')).toBe(false);
  });
});
