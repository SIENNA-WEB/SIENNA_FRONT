
import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompraDemoService } from '../../services/compra-demo.service';

@Component({
  selector: 'app-pedidos',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './pedidos.html',
  styleUrl: './pedidos.scss',
})
export class Pedidos {
  readonly estados = ['Recibido','En preparación','Listo para recoger','Entregado'];
  paso(estado:string){return this.estados.indexOf(estado);}
  readonly compra = inject(CompraDemoService);
}
