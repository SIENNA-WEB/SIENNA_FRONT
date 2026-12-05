import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PagoConectado } from './pago-conectado';
import { CarritoApi, CuentaApi, IntegrationApi } from '../../services/integration-api.service';

const cliente:CuentaApi={id:4,name:'Prueba',email:'prueba@example.com',role:'customer'};
const carrito:CarritoApi={id:7,items:[{id:36,variant_id:36,product_id:14,name:'Vestido',sku:'SIENNA-01-V1',size:'CH',color:'Beige',quantity:1,unit_price:1299,subtotal:1299,stock:2,available:true}],totals:{items_count:1,subtotal:1299,total:1299,currency:'MXN'}};

describe('Pago conectado',()=>{
 let api:{cuenta:ReturnType<typeof vi.fn>;esCliente:ReturnType<typeof vi.fn>;carrito:ReturnType<typeof vi.fn>;preparar:ReturnType<typeof vi.fn>;checkout:ReturnType<typeof vi.fn>;estado:ReturnType<typeof vi.fn>};
 beforeEach(()=>{
  api={cuenta:vi.fn(()=>cliente),esCliente:vi.fn(()=>true),carrito:vi.fn().mockResolvedValue(carrito),preparar:vi.fn().mockResolvedValue({order_ref:'P-1',pending:true}),checkout:vi.fn().mockResolvedValue({checkoutUrl:'https://sienna.myshopify.com/checkouts/test'}),estado:vi.fn()};
  TestBed.configureTestingModule({imports:[PagoConectado],providers:[provideRouter([]),{provide:IntegrationApi,useValue:api}]});
 });
 it('consulta el carrito al entrar y envía el pedido preparado al checkout de Shopify',async()=>{
  const fixture=TestBed.createComponent(PagoConectado);
  const component=fixture.componentInstance;
  const redirect=vi.spyOn(component,'redirigirShopify').mockImplementation(()=>{});
  fixture.detectChanges();
  await vi.waitFor(()=>expect(component.carrito()).toEqual(carrito));
  await component.continuarAShopify();
  expect(api.preparar).toHaveBeenCalledOnce();
  expect(api.checkout).toHaveBeenCalledWith('P-1');
  expect(redirect).toHaveBeenCalledWith('https://sienna.myshopify.com/checkouts/test');
  fixture.destroy();
 });
 it('reconoce el estado oficial pagado sin payment_status',async()=>{
  const fixture=TestBed.createComponent(PagoConectado); const c=fixture.componentInstance;
  api.estado.mockResolvedValue({order_ref:'P-1',status:'pagado',total:1299,currency:'MXN'});
  c.consulta='P-1'; await c.consultar(); expect(c.estadoTexto()).toBe('Pago confirmado por Laravel'); expect(c.puedeReintentar()).toBe(false); fixture.destroy();
 });
 it('solo permite reintentar un pedido pendiente de pago',()=>{
  const fixture=TestBed.createComponent(PagoConectado); const c=fixture.componentInstance;
  expect(c.puedeReintentar({status:'pendiente_pago'})).toBe(true);
  expect(c.puedeReintentar({status:'cancelado'})).toBe(false);
  expect(c.estadoPago({status:'desconocido',payment_status:'paid'})).toBe('desconocido'); fixture.destroy();
 });
});
