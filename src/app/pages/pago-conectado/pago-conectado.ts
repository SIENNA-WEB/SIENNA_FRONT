import { SUCURSAL_DEMO } from '../../data/sucursal-demo';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { carritoListoParaPago } from '../../services/comercio-conectado.service';
import { CarritoApi, EstadoPagoApi, IntegrationApi, mensajeApi, urlCheckoutSegura } from '../../services/integration-api.service';
@Component({selector:'app-pago-conectado',imports:[RouterLink,FormsModule],templateUrl:'./pago-conectado.html',styleUrl:'./integracion.scss'})
export class PagoConectado implements OnInit {
  readonly sucursalDemo = SUCURSAL_DEMO;
  readonly carritoListoParaPago=carritoListoParaPago;
  readonly api=inject(IntegrationApi); readonly carrito=signal<CarritoApi|null>(null);
  readonly estado=signal<EstadoPagoApi|null>(null); readonly referencia=signal(''); readonly checkoutUrl=signal('');
  readonly busy=signal(false); readonly error=signal(''); readonly preparandoIncierto=signal(false);
  consulta='';
  ngOnInit(){if(this.api.esCliente())void this.cargar();}
  private async ejecutar(action:()=>Promise<void>){if(this.busy())return;this.busy.set(true);this.error.set('');try{await action();}catch(e){this.error.set(mensajeApi(e));}finally{this.busy.set(false);}}
  cargar(){return this.ejecutar(async()=>{this.carrito.set(null);const c=await this.api.carrito();if(!Array.isArray(c.items)||!c.totals)throw new Error('El formato de carrito no coincide con el contrato.');this.carrito.set(c);});}
  continuarAShopify(){return this.ejecutar(async()=>{
    if(!carritoListoParaPago(this.carrito()))throw new Error('El carrito está vacío o tiene existencias insuficientes.');
    if(this.preparandoIncierto())return;
    if(!this.referencia()){
      this.preparandoIncierto.set(true);
      const r=await this.api.preparar();
      if(typeof r.order_ref!=='string'||!r.order_ref.trim())throw new Error('El servidor no devolvió la referencia. Consulta tus pedidos antes de repetir.');
      this.referencia.set(r.order_ref);this.consulta=r.order_ref;this.preparandoIncierto.set(false);
    }
    if(!this.checkoutUrl())await this.obtenerCheckout();
    const url=this.checkoutUrl();
    if(!url)throw new Error('Shopify no devolvió la dirección de pago.');
    this.redirigirShopify(url);
  });}
  redirigirShopify(url:string){window.location.assign(url);}
  private async obtenerCheckout(){const ref=this.referencia();if(!ref)throw new Error('Falta la referencia del pedido.');const r=await this.api.checkout(ref);this.checkoutUrl.set(urlCheckoutSegura(r.checkoutUrl));}
  reintentar(){return this.ejecutar(async()=>{this.checkoutUrl.set('');const st=await this.api.estado(this.referencia());this.estado.set(st);if(!['pending','failed','declined','unpaid'].includes(st.payment_status))throw new Error('El estado actual no permite reintentar el pago.');await this.obtenerCheckout();});}
  consultar(){return this.ejecutar(async()=>{this.estado.set(null);const ref=this.consulta.trim();if(!ref)throw new Error('Ingresa la referencia del pedido.');const st=await this.api.estado(ref);if(typeof st.status!=='string'||typeof st.payment_status!=='string')throw new Error('Formato de estado incompatible.');this.referencia.set(ref);this.checkoutUrl.set('');this.estado.set(st);});}
  estadoTexto(){const s=this.estado()?.payment_status;return s==='paid'?'Pago confirmado por Laravel':s==='failed'||s==='declined'?'Pago rechazado':s==='cancelled'||s==='canceled'?'Pago cancelado':s==='pending'||s==='unpaid'?'Pago pendiente de confirmación':'Estado informado por el servidor';}
}
