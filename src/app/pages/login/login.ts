
import { Component, inject, signal } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private readonly fb = inject(FormBuilder);

  // Estado visual
  readonly mostrarContrasena = signal(false);
  readonly mensaje = signal('');
  readonly accesoDemoValidado = signal(false);

  // Formulario de inicio de sesión
  readonly formulario = this.fb.nonNullable.group({
    correo: [
      '',
      [
        Validators.required,
        Validators.email,
      ],
    ],

    contrasena: [
      '',
      [
        Validators.required,
      ],
    ],
  });

  // Mostrar u ocultar contraseña
  alternarContrasena(): void {
    this.mostrarContrasena.update(valor => !valor);
  }

  // Ocultar el acceso de demostración al editar datos
  reiniciarDemo(): void {
    this.accesoDemoValidado.set(false);
    this.mensaje.set('');
  }

  // Validar inicio de sesión
  enviar(): void {

    this.mensaje.set('');
    this.accesoDemoValidado.set(false);

    // Comprobar que el formulario sea válido
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    // UNIDAD 2:
    // No se consulta una base de datos.
    // No se envían credenciales a Laravel.
    // No se crea una sesión real.
    // Solo se demuestra el flujo de navegación.

    this.formulario.controls.contrasena.reset();

    this.accesoDemoValidado.set(true);

    this.mensaje.set(
      'Formulario validado correctamente. ' +
      'Puedes continuar al perfil de demostración. ' +
      'No se ha iniciado una sesión real.'
    );
  }
}
