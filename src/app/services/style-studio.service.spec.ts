import { TestBed } from '@angular/core/testing';
import { CatalogoGestionDemoService } from './catalogo-gestion-demo.service';
import { CompraDemoService } from './compra-demo.service';
import { StyleStudioService } from './style-studio.service';
import { preferenciasIniciales } from '../data/style-studio';
describe('Style Studio · integración con catálogo y bolsa',()=>{
  let studio:StyleStudioService;let cat:CatalogoGestionDemoService;let compra:CompraDemoService;
  const pref={...preferenciasIniciales(),tallaSuperior:'CH',tallaInferior:'CH',presupuesto:3500};
  beforeEach(()=>{studio=TestBed.inject(StyleStudioService);studio.limpiar();cat=TestBed.inject(CatalogoGestionDemoService);compra=TestBed.inject(CompraDemoService);});
  afterEach(()=>studio.limpiar());
  it('añade el look completo usando el carrito sin descontar existencias',()=>{const look=studio.generar(pref).find(l=>l.piezas.length>1)!;expect(look).toBeTruthy();expect(studio.agregarLook(look.piezas,pref.presupuesto)).toBeNull();expect(compra.totalUnidades()).toBe(look.piezas.length);expect(compra.total()).toBe(look.total);for(const p of look.piezas)expect(cat.publicados().find(x=>x.id===p.producto.id)?.variantes.find(v=>v.id===p.variante.id)?.stock).toBe(p.variante.stock);});
  it('revierte todo el lote si la última pieza supera stock disponible',()=>{const look=studio.generar(pref).find(l=>l.piezas.length>1)!;const p=look.piezas.at(-1)!;expect(compra.agregarProducto(p.producto,p.variante.color,p.variante.talla,p.variante.stock)).toBeNull();const antes=compra.articulos();expect(studio.agregarLook(look.piezas)).not.toBeNull();expect(compra.articulos()).toEqual(antes);});
  it('excluye prendas desactivadas y revalida un look guardado',()=>{const look=studio.generar(pref)[0];studio.toggleGuardado(look.piezas);const p=cat.todos().find(x=>x.id===look.piezas[0].producto.id)!;expect(cat.guardar(p.id,{...p,activo:false})).toBeNull();expect(studio.resolver(studio.guardados()[0].piezas)).toBeNull();expect(studio.agregarLook(look.piezas)).not.toBeNull();expect(studio.generar(pref).every(l=>l.piezas.every(x=>x.producto.id!==p.id))).toBe(true);});
  it('comparte preferencias y registra visitas sin duplicados',()=>{studio.guardarPreferencias(pref);expect(studio.paraTi().length).toBeGreaterThan(0);studio.registrarVista(1);studio.registrarVista(2);studio.registrarVista(1);expect(studio.vistos()).toEqual([1,2]);});
});
