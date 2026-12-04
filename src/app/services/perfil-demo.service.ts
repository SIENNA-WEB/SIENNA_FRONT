import { Injectable, signal } from '@angular/core';

export interface DatosPerfilDemo { nombre: string; correo: string; telefono: string; }

@Injectable({ providedIn: 'root' })
export class PerfilDemoService {
  private readonly state = signal<DatosPerfilDemo>({ nombre: 'Cliente de ejemplo', correo: 'cliente@ejemplo.com', telefono: '' });
  readonly datos = this.state.asReadonly();

  guardar(datos: DatosPerfilDemo): string | null {
    const nombre = datos.nombre.trim(), correo = datos.correo.trim(), telefono = datos.telefono.trim();
    if (nombre.length < 2 || nombre.length > 100) return 'Escribe un nombre de 2 a 100 caracteres.';
    if (correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return 'Ingresa un correo electrónico válido.';
    if (telefono && (!/^\+?[\d ()-]+$/.test(telefono) || telefono.replace(/\D/g, '').length < 10 || telefono.replace(/\D/g, '').length > 15)) return 'Ingresa un teléfono válido de 10 a 15 dígitos, o déjalo vacío.';
    this.state.set({ nombre, correo, telefono });
    return null;
  }
}
