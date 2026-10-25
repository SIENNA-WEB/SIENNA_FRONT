
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

function validarContrasenas(
  grupo: AbstractControl
): ValidationErrors | null {
  const contrasena = grupo.get('contrasena')?.value;
  const confirmar = grupo.get('confirmar')?.value;

  if (contrasena && confirmar && contrasena !== confirmar) {
    return { noCoinciden: true };
  }

  return null;
}

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.scss',
})
export class Registro {
  private readonly fb = inject(FormBuilder);

  readonly mostrarContrasena = signal(false);
  readonly mostrarConfirmacion = signal(false);
  readonly mensaje = signal('');

  readonly formulario = this.fb.nonNullable.group(
    {
      nombre: ['', [
        Validators.required,
        Validators.minLength(2),
      ]],

      correo: ['', [
        Validators.required,
        Validators.email,
      ]],

      contrasena: ['', [
        Validators.required,
        Validators.minLength(8),
      ]],

      confirmar: ['', [
        Validators.required,
      ]],
    },
    {
      validators: validarContrasenas,
    }
  );

  registrar(): void {
    this.mensaje.set('');

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    // Demostración de Unidad 2.
    // No se crea ninguna cuenta ni se envían credenciales.

    this.formulario.reset();

    this.mensaje.set(
      'Formulario de demostración validado. ' +
      'No se creó ninguna cuenta. ' +
      'El registro real se implementará con Laravel.'
    );
  }
}
