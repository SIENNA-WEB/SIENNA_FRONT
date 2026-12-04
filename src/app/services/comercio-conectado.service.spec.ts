import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { signal } from '@angular/core';
import { carritoListoParaPago, ComercioConectadoService, validarCarrito, leerFavoritosInvitado } from './comercio-conectado.service';
import { IntegrationApi, CuentaApi, CarritoApi } from './integration-api.service';
import { CatalogoComercialService, adaptarCatalogo } from './catalogo-comercial.service';
import { PRODUCTOS_DEMO } from '../data/productos-demo';
const base=PRODUCTOS_DEMO[0];
const producto=adaptarCatalogo([{id:14,name:base.nombre,description:'Laravel',active:true,category:{id:5,name:base.categoria},tags:[{name:'catalogo-sienna-v62'},{name:'subcategoria:'+base.subcategoria}],variants:[{id:36,sku:'SIENNA-01-V1',size:'CH',color:'Beige',price:1299,stock:2,available:true}],images:[]}])[0];
const carrito:CarritoApi={id:7,items:[{id:36,variant_id:36,product_id:14,name:base.nombre,sku:'SIENNA-01-V1',size:'CH',color:'Beige',quantity:1,unit_price:1299,subtotal:1299,stock:2,available:true}],totals:{items_count:1,subtotal:1299,total:1299,currency:'MXN'}};
const cliente:CuentaApi={id:4,name:'Prueba',email:'prueba@example.com',role:'customer'};
describe('Comercio conectado V6.3.2',()=>{
 let s:ComercioConectadoService;let cuenta:ReturnType<typeof signal<CuentaApi|null>>;let api:{cuenta:typeof cuenta;esCliente:()=>boolean;favoritos:ReturnType<typeof vi.fn>;agregarFavorito:ReturnType<typeof vi.fn>;quitarFavorito:ReturnType<typeof vi.fn>;carrito:ReturnType<typeof vi.fn>;agregarArticulo:ReturnType<typeof vi.fn>;modificarArticulo:ReturnType<typeof vi.fn>;quitarArticulo:ReturnType<typeof vi.fn>};
 beforeEach(()=>{
  sessionStorage.removeItem('sienna-favoritos-invitado-v1');
  cuenta=signal<CuentaApi|null>(cliente);
  api={cuenta,esCliente:()=>cuenta()?.role==='customer',favoritos:vi.fn().mockResolvedValue({items:[]}),agregarFavorito:vi.fn().mockResolvedValue({id:9,product_id:14}),quitarFavorito:vi.fn().mockResolvedValue(null),carrito:vi.fn().mockResolvedValue(carrito),agregarArticulo:vi.fn().mockResolvedValue(carrito),modificarArticulo:vi.fn().mockResolvedValue(carrito),quitarArticulo:vi.fn().mockResolvedValue(null)};
  TestBed.configureTestingModule({providers:[provideHttpClient(),{provide:IntegrationApi,useValue:api},{provide:CatalogoComercialService,useValue:{conectado:signal(true),publicados:signal([producto])}}]});s=TestBed.inject(ComercioConectadoService);
 });
 it('guarda y quita favoritos por ID del servidor, no por ID editorial',async()=>{await s.cargarFavoritos();expect(await s.alternarFavorito(producto)).toBe(true);expect(api.agregarFavorito).toHaveBeenCalledWith(14);expect(s.contiene(producto)).toBe(true);expect(await s.alternarFavorito(producto)).toBe(true);expect(api.quitarFavorito).toHaveBeenCalledWith(9);expect(s.contiene(producto)).toBe(false);});
 it('agrega variante real y respeta el total del servidor',async()=>{expect(await s.agregar(producto,producto.variantes[0],1)).toBe(true);expect(api.agregarArticulo).toHaveBeenCalledWith(36,1);expect(s.carrito().dato?.totals.total).toBe(1299);});
 it('rechaza operaciones demo o que exceden existencias',async()=>{expect(await s.agregar(base,base.variantes[0],1)).toBe(false);expect(await s.agregar(producto,producto.variantes[0],3)).toBe(false);expect(api.agregarArticulo).not.toHaveBeenCalled();});
 it('actualiza y elimina una variante por su ID real',async()=>{await s.cargarCarrito();expect(await s.cambiar(36,2)).toBe(true);expect(api.modificarArticulo).toHaveBeenCalledWith(36,2);expect(await s.quitar(36)).toBe(true);expect(api.quitarArticulo).toHaveBeenCalledWith(36);});
 it('limpia los datos al cambiar de cuenta y no acepta respuestas anteriores',async()=>{await s.cargarCarrito();let resolver!:(v:CarritoApi)=>void;api.carrito.mockReturnValueOnce(new Promise<CarritoApi>(r=>resolver=r));const p=s.cargarCarrito();cuenta.set(null);expect(s.carrito().dato).toBeNull();cuenta.set({...cliente,id:5});resolver(carrito);expect(await p).toBe(false);expect(s.carrito().dato).toBeNull();});
 it('bloquea reintento de agregado ambiguo hasta actualizar el carrito',async()=>{api.agregarArticulo.mockRejectedValueOnce(new Error('Timeout'));expect(await s.agregar(producto,producto.variantes[0],1)).toBe(false);expect(await s.agregar(producto,producto.variantes[0],1)).toBe(false);expect(api.agregarArticulo).toHaveBeenCalledTimes(1);await s.cargarCarrito();expect(await s.agregar(producto,producto.variantes[0],1)).toBe(true);});
 afterEach(()=>sessionStorage.removeItem('sienna-favoritos-invitado-v1'));
 it('guarda favoritos de invitado sin llamar al servidor',async()=>{cuenta.set(null);expect(await s.alternarFavorito(producto)).toBe(true);expect(s.contiene(producto)).toBe(true);expect(api.agregarFavorito).not.toHaveBeenCalled();expect(leerFavoritosInvitado(sessionStorage.getItem('sienna-favoritos-invitado-v1'))).toEqual([producto.id]);expect(await s.alternarFavorito(producto)).toBe(true);expect(s.contiene(producto)).toBe(false);});
 it('incorpora favoritos sin duplicar los existentes',async()=>{cuenta.set(null);await s.alternarFavorito(producto);cuenta.set(cliente);api.favoritos.mockResolvedValue({items:[{id:9,product_id:14}]});expect(await s.incorporarFavoritosInvitado()).toBe(true);expect(api.agregarFavorito).not.toHaveBeenCalled();expect(s.favoritosInvitado()).toEqual([]);});
 it('conserva favoritos pendientes si falla la incorporación',async()=>{cuenta.set(null);await s.alternarFavorito(producto);cuenta.set(cliente);api.agregarFavorito.mockRejectedValueOnce(new Error('error'));expect(await s.incorporarFavoritosInvitado()).toBe(false);expect(s.favoritosInvitado()).toEqual([producto.id]);});
 it('descarta almacenamiento inválido y duplicados',()=>{expect(leerFavoritosInvitado('[1,1,0,-1,"2",null,3]')).toEqual([1,3]);expect(leerFavoritosInvitado('mal')).toEqual([]);});
 it('rechaza respuesta incompatible del servidor',()=>expect(()=>validarCarrito({...carrito,totals:{...carrito.totals,currency:'USD'}})).toThrow());
 it('habilita el pago solo cuando hay artículos con existencias confirmadas',()=>{
  expect(carritoListoParaPago(carrito)).toBe(true);
  expect(carritoListoParaPago({...carrito,items:[]})).toBe(false);
  expect(carritoListoParaPago({...carrito,items:[{...carrito.items[0],available:false}]})).toBe(false);
  expect(carritoListoParaPago({...carrito,items:[{...carrito.items[0],quantity:3}]})).toBe(false);
  expect(carritoListoParaPago(null)).toBe(false);
 });
});
