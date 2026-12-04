import { TIENDA_REAL } from '../../services/modo-tienda';
import { SUCURSAL_DEMO } from '../../data/sucursal-demo';

import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CompraDemoService } from '../../services/compra-demo.service';

@Component({
  selector: 'app-pedidos',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './pedidos.html',
  styleUrl: './pedidos.scss',
})
export class Pedidos {
  readonly tiendaReal=inject(TIENDA_REAL);
  private readonly ruta = inject(ActivatedRoute);
  private readonly parametros = toSignal(this.ruta.queryParamMap, {
    initialValue: this.ruta.snapshot.queryParamMap,
  });
  readonly retorno = computed(() => {
    const origen = this.parametros().get('origen');
    if (origen === 'cuenta') return { ruta: '/perfil', texto: 'Volver a mi cuenta' };
    if (origen === 'compra') return { ruta: '/catalogo', texto: 'Continuar comprando' };
    return { ruta: '/catalogo', texto: 'Volver a la tienda' };
  });
  readonly sucursalDemo = SUCURSAL_DEMO;
  readonly estados = ['Recibido','En preparación','Listo para recoger','Entregado'];
  paso(estado:string){return this.estados.indexOf(estado);}
  readonly compra = inject(CompraDemoService);
}
