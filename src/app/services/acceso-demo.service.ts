import { Injectable, isDevMode, signal } from '@angular/core';

export type RolOperativo = 'admin' | 'employee';

/** Solo para los datos ficticios del backoffice. Nunca crea credenciales ni una sesión API. */
@Injectable({ providedIn: 'root' })
export class AccesoDemoService {
  readonly disponible = isDevMode();
  private readonly seleccion = signal<RolOperativo | null>(null);
  readonly rol = this.seleccion.asReadonly();
  entrar(rol: RolOperativo): boolean {
    if (!this.disponible || !['admin', 'employee'].includes(rol)) return false;
    this.seleccion.set(rol);
    return true;
  }
  salir(): void { this.seleccion.set(null); }
}
