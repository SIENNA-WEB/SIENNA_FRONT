import { Component, inject, signal } from '@angular/core';
import { MfaConfiguracion } from './mfa-configuracion';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IntegrationApi, SesionApi, mensajeApi } from '../../services/integration-api.service';

@Component({selector:'app-cuenta-conectada',imports:[FormsModule,RouterLink,MfaConfiguracion],templateUrl:'./cuenta-conectada.html',styleUrl:'../pago-conectado/integracion.scss'})
export class CuentaConectada {
  readonly api=inject(IntegrationApi);
  readonly modo=signal<'login'|'registro'|'recuperar'|'reset'>('login');
  readonly busy=signal(false); readonly mensaje=signal(''); readonly error=signal('');
  readonly sesiones=signal<SesionApi[]>([]); readonly sesionesCargadas=signal(false);
  usarRecuperacion=false;
  nombre=''; email=''; password=''; confirmar=''; codigo=''; token='';
  metodo:'email'|'sms'|'voice'='email';
  readonly otpSolicitado=signal(false);
  cambiar(m:'login'|'registro'|'recuperar'|'reset') {if(this.busy())return;this.api.limpiar();this.modo.set(m);this.password='';this.confirmar='';this.codigo='';this.usarRecuperacion=false;this.token='';this.otpSolicitado.set(false);this.error.set('');this.mensaje.set('');}
  private async ejecutar(action:()=>Promise<void>) {if(this.busy())return;this.busy.set(true);this.error.set('');this.mensaje.set('');try{await action();}catch(e){this.error.set(mensajeApi(e));}finally{this.busy.set(false);}}
  entrar(){return this.ejecutar(async()=>{try{await this.api.entrar(this.email.trim(),this.password);}finally{this.password='';}});}
  verificar(){return this.ejecutar(async()=>{if(this.usarRecuperacion?!this.codigo.trim():!/^\d{6}$/.test(this.codigo))throw new Error('Ingresa un código válido.');try{await this.api.verificarMfa(this.codigo.trim(),this.usarRecuperacion);}finally{this.codigo='';}});}
  registrar(){return this.ejecutar(async()=>{if(this.password.length<8||this.password!==this.confirmar)throw new Error('Usa al menos ocho caracteres y confirma la contraseña.');try{await this.api.registrar(this.nombre.trim(),this.email.trim(),this.password);this.modo.set('login');this.mensaje.set('Solicitud de registro aceptada por el servidor. Inicia sesión.');}finally{this.password='';this.confirmar='';}});}
  solicitar(){return this.ejecutar(async()=>{if(this.metodo==='email'){await this.api.recuperar(this.email.trim());this.mensaje.set('Si existe una cuenta compatible, recibirás instrucciones.');}else{await this.api.otpEnviar(this.email.trim(),this.metodo);this.otpSolicitado.set(true);this.mensaje.set('Si el método está habilitado, recibirás un código.');}});}
  verificarOtp(){return this.ejecutar(async()=>{if(this.metodo==='email'||!/^\d{6}$/.test(this.codigo))throw new Error('Ingresa un código de seis dígitos.');const r=await this.api.otpVerificar(this.email.trim(),this.metodo,this.codigo);this.codigo='';if(!r.reset_token)throw new Error('El servidor no devolvió un token de recuperación.');this.token=r.reset_token;this.modo.set('reset');});}
  reset(){return this.ejecutar(async()=>{if(this.password.length<8||this.password!==this.confirmar)throw new Error('Las contraseñas deben coincidir y tener al menos ocho caracteres.');try{await this.api.reset(this.email.trim(),this.token,this.password);this.modo.set('login');this.token='';this.mensaje.set('Contraseña actualizada según respuesta del servidor.');}finally{this.password='';this.confirmar='';}});}
  cargarSesiones(){return this.ejecutar(async()=>{const r=await this.api.sesiones();if(!Array.isArray(r.sessions))throw new Error('Formato de sesiones incompatible.');this.sesiones.set(r.sessions);this.sesionesCargadas.set(true);});}
  cerrarSesion(s:SesionApi){return this.ejecutar(async()=>{await this.api.revocar(s.id);if(s.current){this.api.limpiar();this.sesiones.set([]);this.sesionesCargadas.set(false);}else{this.sesiones.update(x=>x.filter(a=>a.id!==s.id));}this.mensaje.set('Sesión revocada por el servidor.');});}
  salir(){return this.ejecutar(async()=>{try{await this.api.salir();this.mensaje.set('Sesión cerrada.');}finally{this.sesiones.set([]);this.sesionesCargadas.set(false);}});}
  typeofRole(role:string|{name:string}) {return typeof role==='string'?role:role.name;}
  salud(){return this.ejecutar(async()=>{const r=await this.api.health();if(r.status!=='ok')throw new Error('Respuesta de salud inesperada.');this.mensaje.set('Laravel responde. Esto no confirma que los endpoints comerciales existan.');});}
}
