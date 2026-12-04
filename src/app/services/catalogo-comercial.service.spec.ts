import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { adaptarCatalogo, CatalogoComercialService, imagenLaravel, ProductoLaravel } from './catalogo-comercial.service';
import { PRODUCTOS_DEMO } from '../data/productos-demo';
import { CompraDemoService } from './compra-demo.service';
const base=PRODUCTOS_DEMO[0];
const producto:ProductoLaravel={id:14,name:base.nombre,description:'Desde Laravel',active:true,category:{id:5,name:base.categoria},tags:[{name:'catalogo-sienna-v62'},{name:'subcategoria:'+base.subcategoria}],variants:[{id:36,sku:'SIENNA-01-V1',size:'CH',color:'Beige',price:'1234.50',stock:2,available:true}],images:[{id:1,variant_id:36,url:'http://127.0.0.1:8000/storage/products/sienna-v62/1/foto.webp',sort_order:0,is_primary:true,alt:'Vista frontal'}]};
describe('Catálogo conectado V6.3.1',()=>{
  beforeEach(()=>TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting()]}));
  afterEach(()=>TestBed.inject(HttpTestingController).verify());
  it('conserva el ID editorial y toma precio, stock, foto e identificadores de Laravel',()=>{
    const [p]=adaptarCatalogo([producto]);expect(p.id).toBe(1);expect(p.backendId).toBe(14);expect(p.demo).toBe(false);expect(p.precio).toBe(1234.5);expect(p.variantes[0].backendId).toBe(36);expect(p.variantes[0].stock).toBe(2);expect(p.imagenes[0].src).toBe('/storage/products/sienna-v62/1/foto.webp');
  });
  it('mapea los atributos reales del Back al modelo de Style Studio',()=>{
    const [p]=adaptarCatalogo([{...producto,styles:['Minimalista'],occasions:['Evento'],seasons:['Invierno']}]);
    expect(p.recomendacion?.estilos).toEqual(['Minimalista']);expect(p.recomendacion?.ocasiones).toEqual(['Evento']);expect(p.temporadas).toEqual(['Invierno']);
  });
  it('mantiene compatibilidad con productos del Back sin atributos de recomendación',()=>{
    const [p]=adaptarCatalogo([producto]);
    expect(p.recomendacion?.estilos).toEqual([]);expect(p.recomendacion?.ocasiones).toEqual([]);expect(p.temporadas).toEqual([]);
  });
  it('rechaza estilos y ocasiones que Style Studio no reconoce',()=>{
    expect(()=>adaptarCatalogo([{...producto,styles:['Business']}])).toThrow('Atributo Laravel incompatible: styles.');
    expect(()=>adaptarCatalogo([{...producto,occasions:['Fiesta']}])).toThrow('Atributo Laravel incompatible: occasions.');
  });
  it('ignora los productos provisionales no etiquetados',()=>expect(adaptarCatalogo([{...producto,tags:[]}])).toEqual([]));
  it('rechaza un SKU incompatible y no permite comprar un producto real en demo',()=>{
    expect(()=>adaptarCatalogo([{...producto,variants:[{...producto.variants[0],sku:'OTRO'}]}])).toThrow();
    expect(TestBed.inject(CompraDemoService).agregarProducto(adaptarCatalogo([producto])[0],'Beige','CH',1)).not.toBeNull();
  });
  it('limita las imágenes a rutas de almacenamiento de productos',()=>{expect(imagenLaravel('https://example.com/otro.svg')).toBe('/imagenes/sin-imagen.svg');});
  it('sirve las imágenes de Laravel desde el origen configurado del API',()=>{expect(imagenLaravel('http://127.0.0.1:8000/storage/products/sienna-v62/1/foto.webp','https://demo.trycloudflare.com')).toBe('https://demo.trycloudflare.com/storage/products/sienna-v62/1/foto.webp');});
  it('activa el catálogo mediante HTTP, y permite regresar a demo',async()=>{
    const s=TestBed.inject(CatalogoComercialService);const h=TestBed.inject(HttpTestingController);expect(s.publicados().length).toBe(24);const loading=s.activar();h.expectOne(r=>r.url==='/api/v1/products').flush({items:[producto],meta:{current_page:1,last_page:1,total:1,per_page:100}});await loading;expect(s.publicados()[0].backendId).toBe(14);s.desactivar();expect(s.publicados()[0].demo).toBe(true);
  });
  it('no mezcla productos demo si falla Laravel',async()=>{
    const s=TestBed.inject(CatalogoComercialService);const loading=s.activar();TestBed.inject(HttpTestingController).expectOne(r=>r.url==='/api/v1/products').flush({}, {status:500,statusText:'Error'});await loading;expect(s.publicados()).toEqual([]);expect(s.error()).toBeTruthy();
  });
});
