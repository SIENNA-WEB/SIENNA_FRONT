import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TIENDA_REAL } from '../services/modo-tienda';
import { CuentaApi, IntegrationApi } from '../services/integration-api.service';
import { flujoCliente, accesoComercial, retornoComercial } from './acceso.guard';
@Component({template:'Página'}) class Pagina {}
describe('Flujo comercial real V6.3.3',()=>{
 const cuenta=signal<CuentaApi|null>(null);
 beforeEach(()=>{cuenta.set(null);TestBed.configureTestingModule({providers:[{provide:TIENDA_REAL,useValue:true},{provide:IntegrationApi,useValue:{cuenta}},provideRouter([
 {path:'cuenta-conectada',component:Pagina},{path:'acceso-denegado',component:Pagina},{path:'catalogo',component:Pagina},{path:'perfil',component:Pagina,canActivate:[flujoCliente('/perfil')]},{path:'checkout',component:Pagina,canActivate:[flujoCliente('/checkout','/bolsa-conectada?finalizar=pendiente')]},{path:'pago-conectado',component:Pagina,canActivate:[flujoCliente('/pago-conectado')]},{path:'bolsa-conectada',component:Pagina,canActivate:[flujoCliente('/bolsa-conectada')]},{path:'registro',component:Pagina,canActivate:[accesoComercial(true)]}]) ]});});
 const ir=async(url:string)=>{const h=await RouterTestingHarness.create();await h.navigateByUrl(url);return TestBed.inject(Router).url;};
 const login=(role:CuentaApi['role'])=>cuenta.set({id:1,name:'Prueba',email:'a@example.com',role});
 it('permite explorar el catálogo sin sesión',async()=>expect(await ir('/catalogo')).toBe('/catalogo'));
 it('solicita login antes del perfil',async()=>expect(await ir('/perfil')).toBe('/cuenta-conectada?volver=%2Fperfil'));
 it('solicita login antes del checkout',async()=>expect(await ir('/checkout')).toBe('/cuenta-conectada?volver=%2Fcheckout'));
 it('no permite confirmar un pedido demo desde la tienda real',async()=>{login('customer');expect(await ir('/checkout')).toBe('/bolsa-conectada?finalizar=pendiente');});
 it('cliente autenticado puede consultar su perfil',async()=>{login('customer');expect(await ir('/perfil')).toBe('/perfil');});
 it('cliente autenticado puede abrir el checkout conectado',async()=>{login('customer');expect(await ir('/pago-conectado')).toBe('/pago-conectado');});
 it('solicita autenticación y conserva el destino del checkout conectado',async()=>expect(await ir('/pago-conectado')).toBe('/cuenta-conectada?volver=%2Fpago-conectado'));
 it('impide acceso a compras con rol operativo',async()=>{login('admin');expect(await ir('/checkout')).toBe('/acceso-denegado');});
 it('registro utiliza el formulario conectado',async()=>expect(await ir('/registro')).toBe('/cuenta-conectada?modo=registro'));
 it('solo acepta destinos internos de retorno conocidos',()=>{expect(retornoComercial('/producto/10')).toBe('/producto/10');expect(retornoComercial('/pago-conectado')).toBe('/pago-conectado');expect(retornoComercial('//example.com')).toBeNull();expect(retornoComercial('/administracion')).toBeNull();});
});
