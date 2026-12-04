import { SUCURSAL_DEMO } from '../../data/sucursal-demo';

import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  CompraDemoService,
  PedidoDemo,
} from '../../services/compra-demo.service';

@Component({
  selector: 'app-checkout',
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  readonly sucursalDemo = SUCURSAL_DEMO;
  private readonly fb = inject(FormBuilder);

  readonly compra = inject(CompraDemoService);

  readonly mensaje = signal('');
  readonly pedidoConfirmado = signal<PedidoDemo | null>(null);

  readonly formulario = this.fb.nonNullable.group({
    nombre: ['', [
      Validators.required,
      Validators.minLength(2),
    ]],
    correo: ['', [
      Validators.required,
      Validators.email,
    ]],
    aceptaDemo: [false, Validators.requiredTrue],
  });

  confirmar(): void {
    this.mensaje.set('');

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();

    const resultado = this.compra.confirmarPedido(
      datos.nombre,
      datos.correo
    );

    if (resultado.error) {
      this.mensaje.set(resultado.error);
      return;
    }

    this.pedidoConfirmado.set(resultado.pedido);
  }
}
