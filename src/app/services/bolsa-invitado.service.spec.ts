import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { BolsaInvitadoService, leerBolsaInvitada } from './bolsa-invitado.service';
import { CatalogoComercialService } from './catalogo-comercial.service';
import { ComercioConectadoService } from './comercio-conectado.service';
import { PRODUCTOS_DEMO } from '../data/productos-demo';
import { CuentaApi, CarritoApi } from './integration-api.service';
const base=PRODUCTOS_DEMO[0];
const v={...base.variantes[0],sku:'SIENNA-01-V1',backendId:36,stock:3,disponible:true,precio:1299};
const p={...base,demo:false,backendId:14,variantes:[v]};
const usuario:CuentaApi={id:4,name:'Prueba',email:'prueba@example.com',role:'customer'};
function carrito(qty=0):CarritoApi{return {id:7,items:qty?[{id:36,variant_id:36,product_id:14,name:p.nombre,sku:v.sku,size:v.talla,color:v.color,quantity:qty,unit_price:1299,subtotal:1299*qty,stock:3,available:true}]:[],totals:{items_count:qty,subtotal:1299*qty,total:1299*qty,currency:'MXN'}};}
describe('Bolsa de invitado V6.3.4',()=>{
 let s:BolsaInvitadoService;const cuenta=signal<CuentaApi|null>(null),estado=signal({dato:carrito(),busy:false,error:''});
 const api={cuenta,carrito:estado,cargarCarrito:vi.fn(),agregar:vi.fn(),cambiar:vi.fn()};
 beforeEach(()=>{sessionStorage.removeItem('sienna-bolsa-invitado-v1');cuenta.set(null);estado.set({dato:carrito(),busy:false,error:''});vi.resetAllMocks();api.cargarCarrito.mockResolvedValue(true);api.agregar.mockImplementation(async (_p,_v,n)=>{estado.set({dato:carrito(n),busy:false,error:''});return true;});api.cambiar.mockImplementation(async (_id,n)=>{estado.set({dato:carrito(n),busy:false,error:''});return true;});TestBed.configureTestingModule({providers:[{provide:CatalogoComercialService,useValue:{publicados:signal([p]),conectado:signal(true),loading:signal(false)}},{provide:ComercioConectadoService,useValue:api}]});s=TestBed.inject(BolsaInvitadoService);});
 afterEach(()=>sessionStorage.removeItem('sienna-bolsa-invitado-v1'));
 it('permite agregar sin sesión y no escribe en Laravel',()=>{expect(s.agregar(p,v,2)).toBe(true);expect(s.unidades()).toBe(2);expect(s.subtotal()).toBe(2598);expect(api.agregar).not.toHaveBeenCalled();expect(leerBolsaInvitada(sessionStorage.getItem('sienna-bolsa-invitado-v1'))).toEqual([{sku:v.sku,cantidad:2}]);});
 it('valida acumulación, edición y eliminación',()=>{s.agregar(p,v,2);expect(s.agregar(p,v,2)).toBe(false);expect(s.cambiar(v.sku,1)).toBe(true);s.quitar(v.sku);expect(s.lineas()).toEqual([]);});
 it('rechaza demo y datos de almacenamiento inválidos',()=>{expect(s.agregar(base,v,1)).toBe(false);expect(leerBolsaInvitada('[null,{"sku":"otro","cantidad":1}]')).toEqual([]);});
 it('transfiere únicamente después de autenticar y confirmar el servidor',async()=>{s.agregar(p,v,2);expect(await s.incorporar()).toBe(false);cuenta.set(usuario);expect(await s.incorporar()).toBe(true);expect(api.agregar).toHaveBeenCalledWith(p,v,2);expect(s.lineas()).toEqual([]);});
 it('no duplica cantidades si la variante ya existe',async()=>{s.agregar(p,v,2);cuenta.set(usuario);estado.set({dato:carrito(1),busy:false,error:''});expect(await s.incorporar()).toBe(true);expect(api.cambiar).toHaveBeenCalledWith(36,2);expect(api.agregar).not.toHaveBeenCalled();});
 it('conserva la bolsa ante un error y permite reconciliar sin duplicar',async()=>{s.agregar(p,v,2);cuenta.set(usuario);api.agregar.mockResolvedValueOnce(false);expect(await s.incorporar()).toBe(false);expect(s.unidades()).toBe(2);estado.set({dato:carrito(2),busy:false,error:''});expect(await s.incorporar()).toBe(true);expect(api.agregar).toHaveBeenCalledTimes(1);});
 it('no borra prendas si cambia la sesión mientras se incorpora',async()=>{s.agregar(p,v,1);cuenta.set(usuario);api.agregar.mockImplementationOnce(async()=>{cuenta.set({...usuario,id:5});return true;});expect(await s.incorporar()).toBe(false);expect(s.unidades()).toBe(1);});
});
