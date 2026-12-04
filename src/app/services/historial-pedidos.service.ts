import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { IntegrationApi, PaginaPedidosApi, PedidoApi, mensajeApi } from './integration-api.service';

export function estadoPedido(status:string):string {
  const nombres:Record<string,string>={pendiente_pago:'Pendiente de pago',pagado:'Pagado',cancelado:'Cancelado',para_retiro:'Listo para recoger',entregado:'Entregado en sucursal'};
  return nombres[status] ?? 'Estado informado: '+status;
}
/** Solo consultas. Cada página posee su propia instancia y no comparte pedidos entre cuentas. */
@Injectable()
export class HistorialPedidosService {
  private readonly api=inject(IntegrationApi);
  private readonly respuesta=signal<{cuenta:object;pagina:PaginaPedidosApi}|null>(null);
  private readonly seleccionado=signal<{cuenta:object;pedido:PedidoApi}|null>(null);
  private secuencia=0;
  private secuenciaDetalle=0;
  readonly pagina=computed(()=>{const r=this.respuesta();return r&&r.cuenta===this.api.cuenta()?r.pagina:null;});
  readonly detalle=computed(()=>{const r=this.seleccionado();return r&&r.cuenta===this.api.cuenta()?r.pedido:null;});
  readonly busy=signal(false); readonly error=signal('');
  readonly detalleBusy=signal(false); readonly detalleError=signal('');
  constructor(){effect(()=>{const cuenta=this.api.cuenta();untracked(()=>{this.secuencia++;this.secuenciaDetalle++;this.respuesta.set(null);this.seleccionado.set(null);this.error.set('');this.detalleError.set('');this.busy.set(false);this.detalleBusy.set(false);if(cuenta&&this.api.esCliente())void this.cargar();});});}
  async cargar(page=1){const cuenta=this.api.cuenta();if(!cuenta||!this.api.esCliente()||!Number.isSafeInteger(page)||page<1)return;
    const seq=++this.secuencia;this.busy.set(true);this.error.set('');this.respuesta.set(null);this.cerrarDetalle();
    try{const r=await this.api.pedidos(page);if(seq!==this.secuencia||this.api.cuenta()!==cuenta)return;
      if(!Array.isArray(r.items)||!r.meta||r.meta.current_page!==page||!Number.isSafeInteger(r.meta.last_page)||r.meta.last_page<1||!Number.isSafeInteger(r.meta.total)||r.meta.total<0)throw new Error('Formato de historial incompatible.');
      this.respuesta.set({cuenta,pagina:r});
    }catch(e){if(seq===this.secuencia&&this.api.cuenta()===cuenta)this.error.set(mensajeApi(e));}finally{if(seq===this.secuencia)this.busy.set(false);}
  }
  cerrarDetalle(){this.secuenciaDetalle++;this.seleccionado.set(null);this.detalleError.set('');this.detalleBusy.set(false);}
  async abrir(id:number){const cuenta=this.api.cuenta();if(!cuenta||!this.api.esCliente()||!Number.isSafeInteger(id)||!this.pagina()?.items.some(p=>p.id===id))return;
    this.cerrarDetalle();const seq=++this.secuenciaDetalle;this.detalleBusy.set(true);
    try{const pedido=await this.api.pedido(id);if(seq!==this.secuenciaDetalle||this.api.cuenta()!==cuenta)return;if(pedido.id!==id||!Array.isArray(pedido.items))throw new Error('Formato de pedido incompatible.');this.seleccionado.set({cuenta,pedido});}
    catch(e){if(seq===this.secuenciaDetalle&&this.api.cuenta()===cuenta)this.detalleError.set(mensajeApi(e));}finally{if(seq===this.secuenciaDetalle)this.detalleBusy.set(false);}
  }
}
