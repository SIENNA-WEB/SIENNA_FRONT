import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { DetalleProducto } from './detalle-producto';
import { CompraDemoService } from '../../services/compra-demo.service';
import { PRODUCTOS_DEMO } from '../../data/productos-demo';

describe('DetalleProducto, variantes demo', () => {
  let ruta: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  beforeEach(async () => {
    const paramMap = convertToParamMap({ id: '1' });
    ruta = new BehaviorSubject(paramMap);
    await TestBed.configureTestingModule({
      imports: [DetalleProducto],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: ruta, snapshot: { paramMap } } },
      ],
    }).compileComponents();
  });

  it('no permite agregar si no se eligieron color y talla', () => {
    const fixture = TestBed.createComponent(DetalleProducto);
    expect(fixture.componentInstance.puedeAgregar()).toBe(false);
  });

  it('selecciona el único color sin exigir otro clic y sigue exigiendo talla y stock', () => {
    ruta.next(convertToParamMap({ id: '10' }));
    const detalle = TestBed.createComponent(DetalleProducto).componentInstance;
    expect(detalle.colorSeleccionado()).toBe('Terracota');
    expect(detalle.puedeAgregar()).toBe(false);
    const disponible = detalle.producto()!.variantes.find(v => v.stock > 0)!;
    detalle.seleccionarTalla(disponible.talla);
    expect(detalle.puedeAgregar()).toBe(true);
    expect(detalle.variante()?.color).toBe('Terracota');
  });

  it('reinicia color, talla y cantidad al cambiar de producto', () => {
    const detalle = TestBed.createComponent(DetalleProducto).componentInstance;
    detalle.seleccionarColor('Beige');
    detalle.seleccionarTalla('CH');
    detalle.cambiarCantidad(1);
    ruta.next(convertToParamMap({ id: '10' }));
    expect(detalle.colorSeleccionado()).toBe('Terracota');
    expect(detalle.tallaSeleccionada()).toBe('');
    expect(detalle.cantidad()).toBe(1);
    ruta.next(convertToParamMap({ id: '1' }));
    expect(detalle.colorSeleccionado()).toBe('');
  });

  it('no permite agregar una variante agotada y comunica el estado sin revelar unidades', () => {
    const fixture = TestBed.createComponent(DetalleProducto);
    const detalle = fixture.componentInstance;
    detalle.seleccionarColor('Beige');
    detalle.seleccionarTalla('M');
    fixture.detectChanges();

    expect(detalle.puedeAgregar()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Esta combinación está agotada.');
    expect(fixture.nativeElement.textContent).not.toContain('0 unidades');
  });

  it('no permite una combinación inexistente y permite una disponible', () => {
    const fixture = TestBed.createComponent(DetalleProducto);
    const detalle = fixture.componentInstance;
    detalle.seleccionarColor('Negro');
    detalle.seleccionarTalla('G');
    expect(detalle.variante()).toBeUndefined();
    expect(detalle.puedeAgregar()).toBe(false);

    detalle.seleccionarColor('Beige');
    detalle.seleccionarTalla('CH');
    expect(detalle.variante()?.disponible).toBe(true);
    expect(detalle.puedeAgregar()).toBe(true);
  });

  it('no revela el saldo exacto cuando el carrito supera la disponibilidad demo', () => {
    const compras = TestBed.inject(CompraDemoService);
    const vestido = PRODUCTOS_DEMO[0];
    compras.agregarProducto(vestido, 'Beige', 'CH', 3);
    const error = compras.agregarProducto(vestido, 'Beige', 'CH', 1);

    expect(error).toBe('La cantidad solicitada supera la disponibilidad de esta variante.');
    expect(error).not.toMatch(/\d/);
  });

  it('recomienda solo productos de la misma categoría y excluye el producto actual', () => {
    const detalle = TestBed.createComponent(DetalleProducto).componentInstance;
    expect(detalle.relacionados().length).toBeGreaterThan(0);
    expect(detalle.relacionados().every((p) => p.categoria === 'Mujer' && p.id !== 1)).toBe(true);
  });

  it('muestra solo fotografías reales del color seleccionado y oculta miniaturas si hay una sola', () => {
    const fixture = TestBed.createComponent(DetalleProducto);
    const detalle = fixture.componentInstance;
    fixture.detectChanges();
    expect(detalle.imagenesVisibles().map((i) => i.vista)).toEqual([
      'frontal', 'posterior', 'detalle',
    ]);
    expect(fixture.nativeElement.querySelectorAll('.miniaturas button').length).toBe(3);
    detalle.seleccionarImagen(2);
    detalle.seleccionarColor('Negro');
    fixture.detectChanges();
    expect(detalle.imagenesVisibles().map((i) => i.vista)).toEqual(['frontal']);
    expect(detalle.imagenActiva()?.src).toContain('vestido-negro');
    expect(detalle.indiceImagen()).toBe(0);
    expect(fixture.nativeElement.querySelector('.miniaturas')).toBeNull();
    expect(fixture.nativeElement.querySelector('.gallery-counter')).toBeNull();
  });

  it('no toma prestadas fotografías de otros colores si no hay una imagen disponible', () => {
    const fixture = TestBed.createComponent(DetalleProducto);
    const detalle = fixture.componentInstance;
    detalle.seleccionarColor('Color sin fotografía');
    fixture.detectChanges();
    expect(detalle.imagenesVisibles()).toEqual([]);
    expect(fixture.nativeElement.querySelector('.miniaturas')).toBeNull();
    expect(fixture.nativeElement.querySelector('.imagen-principal img').getAttribute('src')).toBe('/imagenes/sin-imagen.svg');
  });
});
