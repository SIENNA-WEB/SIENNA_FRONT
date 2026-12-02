import { TestBed } from '@angular/core/testing';
import { CatalogoGestionDemoService } from './catalogo-gestion-demo.service';
import { OperacionDemoService } from './operacion-demo.service';
import { CompraDemoService } from './compra-demo.service';

describe('Backoffice V3 · coherencia de operación',()=>{
  let cat:CatalogoGestionDemoService;let ops:OperacionDemoService;let compra:CompraDemoService;
  beforeEach(()=>{cat=TestBed.inject(CatalogoGestionDemoService);ops=TestBed.inject(OperacionDemoService);compra=TestBed.inject(CompraDemoService);});
  it('crea una subcategoría, conserva su referencia al renombrar y evita retirarla si tiene prendas',()=>{
    expect(cat.guardarSubcategoria('Mujer',null,'Chamarras')).toBeNull();
    expect(cat.guardarSubcategoria('Mujer',null,'Chamarras')).not.toBeNull();
    const p=cat.todos()[0];expect(cat.guardar(p.id,{...p,subcategoria:'chamarras'})).toBeNull();
    expect(cat.guardarSubcategoria('Mujer','chamarras','Chaquetas')).toBeNull();
    expect(cat.categorias()[0].subcategorias.find(s=>s.id==='chamarras')?.nombre).toBe('Chaquetas');
    expect(cat.quitarSubcategoria('Mujer','chamarras')).not.toBeNull();
  });
  it('solo ajusta existencias mediante un movimiento válido y registra motivo y actor',()=>{
    const p=cat.todos()[0],v=p.variantes[0];
    expect(cat.ajustar(p.id,v.id,1,'')).not.toBeNull();
    expect(cat.ajustar(p.id,v.id,-v.stock-1,'Merma')).not.toBeNull();
    expect(cat.guardar(p.id,{...p,variantes:p.variantes.map(x=>x.id===v.id?{...x,stock:999}:x)})).not.toBeNull();
    expect(cat.ajustar(p.id,v.id,2,'Recepción','Personal demo')).toBeNull();
    expect(cat.movimientos()[0]).toMatchObject({antes:v.stock,despues:v.stock+2,motivo:'Recepción',responsable:'Personal demo'});
  });
  it('previene duplicados y deja al menos un administrador activo',()=>{
    expect(ops.guardarUsuario({id:0,nombre:'Nuevo',correo:'hugo@ejemplo.com',rol:'Personal',activo:true})).not.toBeNull();
    expect(ops.guardarUsuario({id:0,nombre:'Nuevo',correo:'nuevo@ejemplo.com',rol:'Personal',activo:true})).toBeNull();
    const [a,b]=ops.usuarios().filter(u=>u.rol==='Administrador');
    expect(ops.guardarUsuario({...a,activo:false})).toBeNull();
    expect(ops.guardarUsuario({...b,activo:false})).not.toBeNull();
  });
  it('comparte compra, pago, stock y seguimiento pickup sin descontar dos veces',()=>{
    const p=cat.todos()[0],v=p.variantes[0];
    expect(compra.agregarProducto(p,v.color,v.talla,1)).toBeNull();
    const resultado=compra.confirmarPedido('Persona demo','persona@ejemplo.com');
    expect(resultado.error).toBeNull();const pedido=ops.pedidos().find(x=>x.folio===resultado.pedido!.folio)!;
    expect(ops.pagos().find(x=>x.id===pedido.id)?.monto).toBe(v.precio);
    expect(cat.todos()[0].variantes[0].stock).toBe(v.stock-1);
    expect(ops.cambiarEstado(pedido.id,'En preparación')).toBe(true);
    expect(ops.cambiarEstado(pedido.id,'Listo para recoger')).toBe(true);
    expect(ops.cambiarEstado(pedido.id,'Entregado')).toBe(false);
    expect(ops.confirmarEntrega(pedido.id,'incorrecto')).toBe(false);
    expect(ops.confirmarEntrega(pedido.id,pedido.folio!)).toBe(true);
    expect(ops.confirmarEntrega(pedido.id,pedido.folio!)).toBe(false);
    expect(compra.pedidos()[0].estado).toBe('Entregado');
    expect(cat.todos()[0].variantes[0].stock).toBe(v.stock-1);
  });
  it('actualiza el precio del carrito y pide reconfirmación antes de cobrar en demo',()=>{
    const p=cat.todos()[0],v=p.variantes[0];expect(compra.agregarProducto(p,v.color,v.talla,1)).toBeNull();
    expect(cat.guardar(p.id,{...p,variantes:p.variantes.map(x=>x.id===v.id?{...x,precio:x.precio+10}:x)})).toBeNull();
    expect(compra.confirmarPedido('Persona demo','persona@ejemplo.com').pedido).toBeNull();
    expect(compra.total()).toBe(v.precio+10);expect(ops.pedidos()).toHaveLength(4);
  });
});
