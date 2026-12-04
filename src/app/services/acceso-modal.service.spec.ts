import { AccesoModalService } from './acceso-modal.service';
describe('Acceso modal',()=>{
 it('conserva destino interno y modo de registro',()=>{const s=new AccesoModalService();s.abrir('/checkout','registro');expect(s.solicitud()).toEqual({volver:'/checkout',modo:'registro'});s.cerrar();expect(s.solicitud()).toBeNull();});
 it('rechaza destinos externos',()=>{const s=new AccesoModalService();s.abrir('https://example.com');expect(s.solicitud()).toBeNull();});
});
