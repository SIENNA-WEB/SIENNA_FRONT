import { RetiroSucursal } from '../../components/retiro-sucursal/retiro-sucursal';
import { AccesoModalService } from '../../services/acceso-modal.service';
import { Component, inject, effect, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { carritoListoParaPago, ComercioConectadoService } from '../../services/comercio-conectado.service';
import { CatalogoComercialService, imagenLaravel } from '../../services/catalogo-comercial.service';
import { BolsaInvitadoService } from '../../services/bolsa-invitado.service';
import { IntegrationApi, nombreCompleto, ItemCarritoApi } from '../../services/integration-api.service';
@Component({selector:'app-bolsa-conectada',imports:[RetiroSucursal,CurrencyPipe,RouterLink],templateUrl:'./bolsa-conectada.html',styleUrl:'../carrito/carrito.scss'})
export class BolsaConectada {
  readonly accesoModal=inject(AccesoModalService);
  readonly api=inject(IntegrationApi); readonly nombreCompleto=nombreCompleto;
  readonly comercio=inject(ComercioConectadoService); readonly invitado=inject(BolsaInvitadoService); readonly catalogo=inject(CatalogoComercialService);
  readonly carritoListoParaPago=carritoListoParaPago;
  readonly finalizarPendiente=toSignal(inject(ActivatedRoute).queryParamMap.pipe(map(q=>q.get('finalizar')==='pendiente')),{initialValue:false});
  private intentoAutomatico=false;
  constructor(){
    effect(()=>{const cuenta=this.comercio.cuenta();if(cuenta)untracked(()=>{void this.comercio.cargarCarrito();});});
    effect(()=>{const cuenta=this.comercio.cuenta();const pendiente=this.invitado.lineas().length;const lista=!this.catalogo.loading()&&this.catalogo.publicados().length>0;const libre=!this.comercio.carrito().busy;
      if(this.finalizarPendiente()&&cuenta&&pendiente&&lista&&libre&&!this.intentoAutomatico){this.intentoAutomatico=true;untracked(()=>{void this.invitado.incorporar();});}
    });
  }
  foto(i:ItemCarritoApi){return imagenLaravel(i.images?.find(x=>x.variant_id===i.variant_id&&x.is_primary)?.url||i.images?.find(x=>x.variant_id===i.variant_id)?.url||i.images?.find(x=>this.catalogo.publicados().find(p=>p.backendId===i.product_id)?.variantes.some(v=>v.backendId===x.variant_id && v.color===i.color) && x.is_primary)?.url||i.images?.find(x=>x.variant_id===null && x.is_primary)?.url);}
  activar(){if(!this.catalogo.conectado())void this.catalogo.activar();}
}
