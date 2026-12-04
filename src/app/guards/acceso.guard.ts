import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { IntegrationApi } from '../services/integration-api.service';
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
