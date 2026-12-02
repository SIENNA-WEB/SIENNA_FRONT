import { TestBed } from '@angular/core/testing';
import { CatalogoGestionDemoService, ProductoEdicion } from './catalogo-gestion-demo.service';
import { PRODUCTOS_DEMO } from '../data/productos-demo';
import { OperacionDemoService } from './operacion-demo.service';

describe('Gestión de catálogo demo', () => {
  let store: CatalogoGestionDemoService;
  const datos = (): ProductoEdicion => ({ ...PRODUCTOS_DEMO[0], nombre: 'Nuevo vestido', activo: true, variantes: PRODUCTOS_DEMO[0].variantes.map(v => ({...v,id:'nuevo-'+v.id})), imagenes: PRODUCTOS_DEMO[0].imagenes.map(i=>({...i})) });
  beforeEach(()=>{store=TestBed.inject(CatalogoGestionDemoService);});
  it('parte del mismo catálogo comercial',()=>{expect(store.todos()).toHaveLength(24);expect(store.publicados()).toHaveLength(24);});
  it('crea productos y refleja su publicación',()=>{expect(store.guardar(null,datos())).toBeNull();const p=store.todos().at(-1)!;expect(store.publicados().some(x=>x.id===p.id)).toBe(true);expect(store.guardar(p.id,{...p,activo:false})).toBeNull();expect(store.publicados().some(x=>x.id===p.id)).toBe(false);});
  it('rechaza publicar sin foto frontal y permite un borrador',()=>{const d={...datos(),imagenes:[]};expect(store.guardar(null,d)).not.toBeNull();expect(store.guardar(null,{...d,activo:false})).toBeNull();});
  it('rechaza variantes duplicadas',()=>{const d=datos();d.variantes.push({...d.variantes[0],id:'duplicado'});expect(store.guardar(null,d)).not.toBeNull();});
  it('ajusta stock y evita saldos negativos',()=>{const p=store.todos()[0];const v=p.variantes[0];expect(store.ajustar(p.id,v.id,-v.stock-1,'Merma')).not.toBeNull();expect(store.ajustar(p.id,v.id,2,'Recepción')).toBeNull();expect(store.publicados()[0].variantes[0].stock).toBe(v.stock+2);});
  it('impide saltar estados operativos',()=>{const ops=TestBed.inject(OperacionDemoService);expect(ops.cambiarEstado(1042,'Entregado')).toBe(false);expect(ops.cambiarEstado(1042,'En preparación')).toBe(true);});
});
