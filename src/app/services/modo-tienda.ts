import { InjectionToken } from '@angular/core';
/** La aplicación normal usa Laravel. El modo demo permanece aislado en pruebas y backoffice. */
export const TIENDA_REAL = new InjectionToken<boolean>('TIENDA_REAL', {providedIn:'root',factory:()=>false});
