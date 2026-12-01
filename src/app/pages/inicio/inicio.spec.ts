import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Inicio } from './inicio';
import { PRODUCTOS_DEMO } from '../../data/productos-demo';
import { HOMES_COMERCIALES } from '../../data/homes-comerciales';

const MUJER = HOMES_COMERCIALES.mujer;

describe('Home: campañas y navegación comercial', () => {
  it('conserva el tratamiento del texto para un anticipo oscuro de Mujer', () => {
    const fixture = TestBed.createComponent(Inicio);
    fixture.detectChanges();
    fixture.componentInstance.seleccionarCampania(1);
    fixture.componentInstance.imagenHeroCargada('everyday-looks', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.hero-content--provisional')).toBeNull();
    fixture.componentInstance.imagenHeroCargada('everyday-looks', false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.hero-content--provisional')).toBeNull();
  });
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicio],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('actualiza título, subtítulo, CTA, selección y cuatro mosaicos al cambiar campaña', () => {
    const fixture = TestBed.createComponent(Inicio);
    fixture.detectChanges();
    const tabs = fixture.nativeElement.querySelectorAll(
      '[role="tab"]',
    ) as NodeListOf<HTMLButtonElement>;
    expect(tabs.length).toBe(3);
    for (let i = 0; i < MUJER.campaigns.length; i++) {
      tabs[i].click();
      fixture.detectChanges();
      const campaign = MUJER.campaigns[i];
      expect(fixture.nativeElement.querySelector('h1').textContent).toBe(campaign.titulo);
      expect(fixture.nativeElement.querySelector('.hero-subtitle').textContent).toBe(
        campaign.subtitulo,
      );
      expect(fixture.nativeElement.querySelector('.hero-cta').textContent).toContain(campaign.cta);
      expect(tabs[i].getAttribute('aria-selected')).toBe('true');
      const tiles = [
        ...(fixture.nativeElement.querySelectorAll(
          '.campaign-mosaics h2',
        ) as NodeListOf<HTMLElement>),
      ];
      expect(tiles.map((t) => t.textContent)).toEqual(campaign.mosaicos.map((t) => t.titulo));
    }
  });

  it('permite navegar campañas con flechas, Inicio y Fin y mueve el foco', () => {
    const fixture = TestBed.createComponent(Inicio);
    fixture.detectChanges();
    const switcher = fixture.nativeElement.querySelector('[role="tablist"]') as HTMLElement;
    switcher.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.campaign().id).toBe('cozy-club');
    expect(document.activeElement?.id).toBe('campaign-tab-2');
    switcher.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeCampaign()).toBe(0);
    switcher.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeCampaign()).toBe(2);
  });

  it('todos los mosaicos y colecciones enlazan mediante filtros tipados a prendas existentes', () => {
    for (const tile of MUJER.campaigns.flatMap((c) => c.mosaicos)) {
      if (tile.pendiente) continue;
      expect(
        PRODUCTOS_DEMO.some(
          (p) =>
            (!tile.query.categoria || p.categoria === tile.query.categoria) &&
            (!tile.query.subcategoria || p.subcategoria === tile.query.subcategoria),
        ),
      ).toBe(true);
      expect(tile.query).not.toHaveProperty('q');
    }
  });

  it('reutiliza las 10 tarjetas demo de Mujer sin repetir productos entre NEW IN y MUST HAVE', () => {
    const fixture = TestBed.createComponent(Inicio);
    fixture.detectChanges();
    const ids = [
      ...fixture.componentInstance.novedades,
      ...fixture.componentInstance.destacados,
    ].map((p) => p.id);
    expect(new Set(ids).size).toBe(10);
    expect(fixture.nativeElement.querySelectorAll('app-producto-card')).toHaveLength(10);
  });
});
