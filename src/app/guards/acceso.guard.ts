import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { IntegrationApi } from '../services/integration-api.service';
import { TIENDA_REAL } from '../services/modo-tienda';
import { AccesoDemoService } from '../services/acceso-demo.service';

export type RolCuenta = 'admin' | 'employee' | 'customer';
export function destinoRol(rol: RolCuenta): string {
  return rol === 'admin' ? '/administracion' : rol === 'employee' ? '/personal' : '/perfil';
}

/** La autorización definitiva debe aplicarla Laravel en cada endpoint. */
export function requiereRol(rol: RolCuenta, permitirDemo = false): CanActivateFn {
  return () => {
    const api = inject(IntegrationApi);
    const demo = inject(AccesoDemoService);
    const router = inject(Router);
    const cuenta = api.cuenta();
    if (cuenta) {
      const actual = typeof cuenta.role === 'string' ? cuenta.role : cuenta.role.name;
      return actual === rol || router.createUrlTree(['/acceso-denegado']);
    }
    if (permitirDemo && !api.mfaPendiente() && demo.disponible && demo.rol() === rol) return true;
    return router.createUrlTree(['/cuenta-conectada'], { queryParams: { acceso: rol } });
  };
}

/** Solo destinos internos conocidos; no aceptar URLs externas ni acciones automáticas. */
export function retornoComercial(valor:string|null):string|null {
  return valor && (/^\/(perfil|catalogo|bolsa-conectada|checkout|pago-conectado|pedidos)$/.test(valor)||/^\/producto\/[1-9]\d*$/.test(valor)) ? valor : null;
}
export function flujoCliente(destino:string, redireccion?:string):CanActivateFn {
  return ()=>{
    if(!inject(TIENDA_REAL))return true;
    const api=inject(IntegrationApi),router=inject(Router);
    const u=api.cuenta();
    if(!u)return router.createUrlTree(['/cuenta-conectada'],{queryParams:{volver:destino}});
    const rol=typeof u.role==='string'?u.role:u.role.name;
    if(rol!=='customer')return router.createUrlTree(['/acceso-denegado']);
    return redireccion?router.parseUrl(redireccion):true;
  };
}
export function accesoComercial(registro=false):CanActivateFn {
  return ()=>{
    if(!inject(TIENDA_REAL))return true;
    return inject(Router).createUrlTree(['/cuenta-conectada'],{queryParams:registro?{modo:'registro'}:{}});
  };
}

/** La bolsa pública no exige sesión; el pago y perfil conservan sus guardas. */
export function bolsaPublica(redireccion=false):CanActivateFn {
  return (route,state)=>{
    if(!inject(TIENDA_REAL))return redireccion?true:requiereRol('customer')(route,state);
    const router=inject(Router);const u=inject(IntegrationApi).cuenta();
    if(u&&(typeof u.role==='string'?u.role:u.role.name)!=='customer')return router.createUrlTree(['/acceso-denegado']);
    return redireccion?router.parseUrl('/bolsa-conectada'):true;
  };
}
