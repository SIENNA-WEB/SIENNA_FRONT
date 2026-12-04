import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('redirige la raíz a Mujer y muestra GIRLS NIGHT', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    expect(router.url).toBe('/mujer');
    expect(compiled.querySelector('h1')?.textContent).toContain('GIRLS NIGHT');
  });

  it('navega entre tres Homes desde la navegación visible y marca la activa', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.commercial-navigation a')).toHaveLength(4);
    expect([...fixture.nativeElement.querySelectorAll('.commercial-navigation a') as NodeListOf<HTMLAnchorElement>].map((a) => a.textContent?.trim())).toEqual(['MUJER', 'HOMBRE', 'INFANTIL', '✦ STYLE STUDIO']);
    for (const ruta of ['/mujer', '/hombre', '/infantil']) {
      const link = fixture.nativeElement.querySelector(
        '.commercial-navigation a[href="' + ruta + '"]',
      ) as HTMLAnchorElement;
      link.click();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(router.url).toBe(ruta);
      expect(link.getAttribute('aria-current')).toBe('page');
      expect(
        fixture.nativeElement.querySelectorAll('.commercial-navigation [aria-current="page"]'),
      ).toHaveLength(1);
      expect(fixture.nativeElement.querySelector('.encabezado--home')).not.toBeNull();
    }
  });

  it('el logo SIENNA regresa a Mujer desde Hombre', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/hombre');
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.logo-sienna') as HTMLAnchorElement).click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/mujer');
  });

  it('las categorías padre del mega menú abren su Home comercial', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    for (const categoria of ['Mujer', 'Hombre', 'Infantil']) {
      await router.navigateByUrl('/');
      fixture.detectChanges();
      (fixture.nativeElement.querySelector('.home-menu-trigger') as HTMLButtonElement).click();
      fixture.detectChanges();
      const parent = [...fixture.nativeElement.querySelectorAll('.editorial-menu__parents button') as NodeListOf<HTMLButtonElement>]
        .find((b) => b.textContent?.trim() === categoria)!;
      parent.click();
      fixture.detectChanges();
      expect(parent.getAttribute('aria-pressed')).toBe('true');
      expect(fixture.nativeElement.querySelector('.editorial-menu__image img')?.getAttribute('src')).toContain(categoria.toLowerCase());
      (fixture.nativeElement.querySelector('.editorial-menu__home') as HTMLAnchorElement).click();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(router.url).toBe('/' + categoria.toLowerCase());
      expect(fixture.nativeElement.querySelector('.home-menu')).toBeNull();
    }
  });

  it('cierra el mega menú al elegir la Home que ya está abierta', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/mujer');
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.home-menu-trigger') as HTMLButtonElement).click();
    fixture.detectChanges();
    (
      fixture.nativeElement.querySelector('.editorial-menu__home[href="/mujer"]') as HTMLAnchorElement
    ).click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/mujer');
    expect(fixture.nativeElement.querySelector('.home-menu')).toBeNull();
  });

  it('navega desde el mega menú usando categorías exactas, sin búsquedas por texto', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.home-menu-trigger') as HTMLButtonElement).click();
    await fixture.whenStable();
    fixture.detectChanges();
    const link = [
      ...(fixture.nativeElement.querySelectorAll(
        '.editorial-menu__collection a',
      ) as NodeListOf<HTMLAnchorElement>),
    ].find((a) => a.textContent?.trim() === 'Vestidos')!;
    expect(link.getAttribute('href')).toContain('subcategoria=vestidos');
    expect(link.getAttribute('href')).not.toContain('q=');
    link.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/catalogo?categoria=Mujer&subcategoria=vestidos');
    expect(fixture.nativeElement.querySelector('.count')?.textContent).toContain('2 prendas');
    expect(fixture.nativeElement.querySelector('.home-menu')).toBeNull();
  });

  it('abre el buscador desde el menú editorial y permite buscar productos', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/mujer');
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.home-menu-trigger') as HTMLButtonElement).click();
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('#home-menu button[aria-label="Buscar productos"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.componentInstance.menuAbierto()).toBe(false);
    expect(fixture.componentInstance.busquedaAbierta()).toBe(true);
    expect(fixture.nativeElement.querySelector('#home-menu')).toBeNull();
    const input = fixture.nativeElement.querySelector('#buscar-producto') as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(document.activeElement).toBe(input);
    input.value = 'vestido';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    (fixture.nativeElement.querySelector('#buscador-global button[type="submit"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/catalogo?q=vestido');
    expect(fixture.nativeElement.querySelector('#buscador-global')).toBeNull();
  });

  it('cierra la búsqueda abierta desde el menú con Escape y restaura el foco', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/hombre');
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.home-menu-trigger') as HTMLButtonElement).click();
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('#home-menu button[aria-label="Buscar productos"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.busquedaAbierta()).toBe(false);
    expect(document.activeElement).toBe(fixture.nativeElement.querySelector('.home-nav-button[aria-controls="buscador-global"]'));
  });

  it('cierra el menú con Escape y devuelve el foco al botón de apertura', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    const trigger = fixture.nativeElement.querySelector('.home-menu-trigger') as HTMLButtonElement;
    trigger.focus();
    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.componentInstance.menuAbierto()).toBe(true);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.menuAbierto()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('cierra un panel con clic exterior y mantiene sólido el header de otras rutas', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('.home-menu-trigger') as HTMLButtonElement).click();
    await fixture.whenStable();
    document.body.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.menuAbierto()).toBe(false);
    await router.navigateByUrl('/catalogo?categoria=Mujer');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.encabezado--home')).toBeNull();
    expect(fixture.nativeElement.querySelector('.encabezado--overlay')).toBeNull();
  });
});
