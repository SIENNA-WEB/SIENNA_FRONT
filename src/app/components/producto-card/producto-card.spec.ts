import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductoCard } from './producto-card';
import { PRODUCTOS_DEMO } from '../../data/productos-demo';

describe('ProductoCard: fotografía posterior por variante', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProductoCard], providers: [provideRouter([])] }).compileComponents();
  });

  it('no presenta una fotografía de detalle como posterior', () => {
    const fixture = TestBed.createComponent(ProductoCard);
    const vestido = PRODUCTOS_DEMO[0];
    // Fixture explícita: una galería con frontal y detalle, pero sin posterior.
    const imagenes = vestido.imagenes.filter((i) => i.vista !== 'posterior');
    expect(imagenes.some((i) => i.color === vestido.color && i.vista === 'detalle')).toBe(true);
    fixture.componentRef.setInput('product', { ...vestido, imagenes });
    fixture.detectChanges();
    expect(fixture.componentInstance.back()).toBeUndefined();
    expect(fixture.nativeElement.querySelector('.photo-back')).toBeNull();
  });

  it('solo utiliza la posterior del producto y color seleccionados cuando está disponible', () => {
    const fixture = TestBed.createComponent(ProductoCard);
    const vestido = PRODUCTOS_DEMO[0];
    const posteriorBeige = vestido.imagenes.find((i) => i.color === 'Beige' && i.vista === 'posterior');
    expect(posteriorBeige).toBeDefined();
    const imagenes = vestido.imagenes.filter((i) => !(i.color === 'Negro' && i.vista === 'posterior'));
    fixture.componentRef.setInput('product', { ...vestido, imagenes });
    fixture.detectChanges();
    expect(fixture.componentInstance.back()?.src).toBe(posteriorBeige?.src);
    fixture.componentInstance.selectedColor.set('Negro');
    fixture.detectChanges();
    expect(fixture.componentInstance.front()?.src).toContain('vestido-negro-1');
    expect(fixture.componentInstance.back()).toBeUndefined();
    expect(fixture.nativeElement.querySelector('.photo-back')).toBeNull();
    fixture.componentRef.setInput('product', {
      ...vestido,
      imagenes: [...imagenes, { src: '/fixtures/vestido-negro-posterior.webp', color: 'Negro', vista: 'posterior', alt: 'Vista posterior de prueba' }],
    });
    fixture.detectChanges();
    expect(fixture.componentInstance.back()?.src).toBe('/fixtures/vestido-negro-posterior.webp');
    expect(fixture.componentInstance.photos().every(i => i.color === 'Negro')).toBe(true);
  });
});
