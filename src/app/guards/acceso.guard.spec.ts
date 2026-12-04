import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { CuentaApi, IntegrationApi } from '../services/integration-api.service';
import { AccesoDemoService } from '../services/acceso-demo.service';
import { requiereRol } from './acceso.guard';

@Component({template: 'Página de prueba'}) class Pagina {}

describe('Control de acceso V5.1', () => {
  const cuenta=signal<CuentaApi|null>(null), mfaPendiente=signal(false);
  let demo: AccesoDemoService;
  beforeEach(()=>{
    cuenta.set(null);mfaPendiente.set(false);
    TestBed.configureTestingModule({providers:[{provide:IntegrationApi,useValue:{cuenta,mfaPendiente}},provideRouter([
      {path:'cuenta-conectada',component:Pagina},{path:'acceso-denegado',component:Pagina},
      {path:'administracion/:seccion',component:Pagina,canActivate:[requiereRol('admin',true)]},
      {path:'personal',component:Pagina,canActivate:[requiereRol('employee',true)]},
      {path:'pago-conectado',component:Pagina,canActivate:[requiereRol('customer')]},
    ])]});demo=TestBed.inject(AccesoDemoService);
  });
  function autenticar(role:CuentaApi['role']){cuenta.set({id:1,name:'Prueba',email:'prueba@example.com',role});}
  async function ruta(url:string){const h=await RouterTestingHarness.create();await h.navigateByUrl(url);return TestBed.inject(Router).url;}
  it('redirige a autenticación al intentar una ruta administrativa directa',async()=>{expect(await ruta('/administracion/usuarios')).toBe('/cuenta-conectada?acceso=admin');});
  it('impide acceso de cliente a administración',async()=>{autenticar('customer');expect(await ruta('/administracion/usuarios')).toBe('/acceso-denegado');});
  it('permite rol admin emitido por Laravel',async()=>{autenticar({name:'admin'});expect(await ruta('/administracion/usuarios')).toBe('/administracion/usuarios');});
  it('permite personal pero no acceso administrativo con rol employee',async()=>{autenticar('employee');expect(await ruta('/administracion/usuarios')).toBe('/acceso-denegado');});
  it('permite panel propio de empleado',async()=>{autenticar('employee');expect(await ruta('/personal')).toBe('/personal');});
  it('permite demo operativo explícito sin crear sesión real',async()=>{expect(demo.entrar('admin')).toBe(true);expect(await ruta('/administracion/usuarios')).toBe('/administracion/usuarios');expect(cuenta()).toBeNull();});
  it('no utiliza demo para abrir el checkout conectado',async()=>{demo.entrar('admin');expect(await ruta('/pago-conectado')).toBe('/cuenta-conectada?acceso=customer');});
  it('no permite demo mientras MFA está pendiente',async()=>{demo.entrar('admin');mfaPendiente.set(true);expect(await ruta('/administracion/usuarios')).toBe('/cuenta-conectada?acceso=admin');});
  it('no usa rol demo para elevar privilegios de una cuenta real',async()=>{demo.entrar('admin');autenticar('customer');expect(await ruta('/administracion/usuarios')).toBe('/acceso-denegado');});
  it('permite pago conectado únicamente al cliente',async()=>{autenticar('customer');expect(await ruta('/pago-conectado')).toBe('/pago-conectado');});
  it('al salir del demo vuelve a exigir acceso',async()=>{demo.entrar('admin');demo.salir();expect(await ruta('/administracion/usuarios')).toBe('/cuenta-conectada?acceso=admin');});
});
