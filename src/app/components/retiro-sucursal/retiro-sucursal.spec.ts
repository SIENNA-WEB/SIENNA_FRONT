import { TestBed } from '@angular/core/testing';
import { RetiroSucursal } from './retiro-sucursal';
import { SUCURSAL_DEMO } from '../../data/sucursal-demo';

describe('RetiroSucursal', () => {
  beforeEach(() => TestBed.configureTestingModule({imports: [RetiroSucursal]}));

  it('muestra únicamente retiro gratuito y la sucursal configurada', () => {
    const fixture = TestBed.createComponent(RetiroSucursal);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Recoge en tienda');
    expect(root.textContent).toContain('GRATIS');
    expect(root.textContent).toContain('Galerías Laguna');
    expect(root.textContent).toContain(SUCURSAL_DEMO.direccion);
    expect(root.querySelectorAll('input,select,button').length).toBe(0);
  });

  it('comunica el plazo estimado sin prometer que el pedido ya está listo', () => {
    const fixture = TestBed.createComponent(RetiroSucursal);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.textContent).toContain('Normalmente estará listo en 2 a 4 días');
    expect(root.textContent).toContain('Espera el aviso');
    expect(root.textContent).toContain('referencia académica');
  });
});
