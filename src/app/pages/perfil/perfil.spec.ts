import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Perfil } from './perfil';
import { PerfilDemoService } from '../../services/perfil-demo.service';
import { FavoritosDemoService } from '../../services/favoritos-demo.service';
import { CatalogoGestionDemoService } from '../../services/catalogo-gestion-demo.service';
import { StyleStudioService } from '../../services/style-studio.service';
import { CompraDemoService } from '../../services/compra-demo.service';
import { CuentaApi, IntegrationApi } from '../../services/integration-api.service';
import { preferenciasIniciales } from '../../data/style-studio';

describe('Mi cuenta V4.3', () => {
  const cuenta = signal<CuentaApi|null>(null);
  beforeEach(async () => {
    cuenta.set(null);
    await TestBed.configureTestingModule({ imports: [Perfil], providers: [provideRouter([]), { provide: IntegrationApi, useValue: { cuenta, esCliente: () => cuenta()?.role === 'customer', salir: async () => cuenta.set(null) } }] }).compileComponents();
    TestBed.inject(StyleStudioService).limpiar();
  });
  afterEach(() => TestBed.inject(StyleStudioService).limpiar());
  it('cancela la edición y rechaza datos inválidos sin sustituir el perfil', () => {
    const fixture = TestBed.createComponent(Perfil), p = fixture.componentInstance, antes = p.datos();
    p.editarDatos(); p.borrador.nombre = ' '; p.guardarDatos();
    expect(p.error()).toBeTruthy(); expect(p.datos()).toEqual(antes);
    p.cancelar(); expect(p.editando()).toBe(false); expect(p.borrador).toEqual(antes);
    p.editarDatos(); p.borrador = { nombre: 'Cliente Prueba', correo: 'prueba@example.com', telefono: '871 000 0000' }; p.guardarDatos();
    expect(p.datos().nombre).toBe('Cliente Prueba'); expect(TestBed.inject(PerfilDemoService).datos().correo).toBe('prueba@example.com');
  });
  it('comparte favoritos y visitas del catálogo sin crear datos ficticios', () => {
    const fixture = TestBed.createComponent(Perfil), p = fixture.componentInstance;
    const cat = TestBed.inject(CatalogoGestionDemoService).publicados()[0];
    TestBed.inject(FavoritosDemoService).toggle(cat.id); p.studio.registrarVista(cat.id);
    expect(p.favoritos().map(x => x.id)).toContain(cat.id); expect(p.vistosRecientemente()[0].id).toBe(cat.id);
    p.alternarFavorito(cat.id); expect(p.favoritos()).toHaveLength(0);
  });
  it('muestra pedidos de la compra compartida y no inventa pedidos de cliente', () => {
    const fixture = TestBed.createComponent(Perfil), p = fixture.componentInstance;
    expect(p.recientes()).toHaveLength(0);
    const producto = TestBed.inject(CatalogoGestionDemoService).publicados().find(x=>x.variantes.some(v=>v.stock>0))!;
    const v = producto.variantes.find(x=>x.stock>0)!; const compra = TestBed.inject(CompraDemoService);
    expect(compra.agregarProducto(producto,v.color,v.talla,1)).toBeNull();
    const resultado = compra.confirmarPedido('Cliente Prueba','prueba@example.com');
    expect(resultado.error).toBeNull(); expect(p.recientes()[0].folio).toBe(resultado.pedido?.folio);
  });
  it('comparte preferencias y looks guardados de Style Studio', () => {
    const fixture = TestBed.createComponent(Perfil), p = fixture.componentInstance;
    const pref = {...preferenciasIniciales(), presupuesto:3500}; p.studio.guardarPreferencias(pref);
    const look = p.studio.generar(pref)[0]; expect(look).toBeTruthy(); p.studio.toggleGuardado(look.piezas);
    expect(p.preferencias()?.presupuesto).toBe(3500); expect(p.looks()).toHaveLength(1); expect(p.looks()[0].piezasVigentes?.length).toBe(look.piezas.length);
    p.quitarLook(p.looks()[0].id); expect(p.looks()).toHaveLength(0);
  });
  it('mantiene separada la cuenta conectada de los datos demo y cierra sesión', async () => {
    cuenta.set({id:10,name:'Cliente conectado',email:'conectado@example.com',role:'customer'});
    const fixture = TestBed.createComponent(Perfil), p = fixture.componentInstance; fixture.detectChanges();
    const el=fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Cliente conectado'); expect(el.querySelector('#cuenta-favoritos')).toBeNull(); expect(el.querySelector('#cuenta-datos')).toBeNull(); expect(el.querySelector('#cuenta-favoritos-real')).not.toBeNull(); expect(el.querySelector('#cuenta-looks-real')).not.toBeNull(); expect(el.textContent).not.toContain('Cliente de ejemplo');
    p.editarDatos(); expect(p.editando()).toBe(false); await p.salir(); expect(cuenta()).toBeNull();
  });
});
