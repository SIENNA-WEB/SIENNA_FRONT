import { Component, inject, signal, input, output, OnInit } from '@angular/core';
import { MfaConfiguracion } from './mfa-configuracion';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AccesoDemoService, RolOperativo } from '../../services/acceso-demo.service';
import { TIENDA_REAL } from '../../services/modo-tienda';
import { destinoRol, RolCuenta, retornoComercial } from '../../guards/acceso.guard';
import { IntegrationApi, SesionApi, mensajeApi, nombreCompleto } from '../../services/integration-api.service';

@Component({selector:'app-cuenta-conectada',imports:[FormsModule,RouterLink,MfaConfiguracion,DatePipe],templateUrl:'./cuenta-conectada.html',styleUrl:'../pago-conectado/integracion.scss'})
export class CuentaConectada implements OnInit {
  readonly modalVolver=input<string|null>(null);
  readonly modalModo=input<'login'|'registro'>('login');
  readonly accesoCompletado=output<void>();
  ngOnInit(){if(this.modalVolver())this.modo.set(this.modalModo());}
  readonly tiendaReal=inject(TIENDA_REAL);
  readonly api=inject(IntegrationApi);
  readonly demo=inject(AccesoDemoService);
  private readonly router=inject(Router);
  private readonly route=inject(ActivatedRoute);
  actualPassword=''; nuevaPassword=''; confirmarNueva='';
  readonly mostrarDemoOperativo=!this.tiendaReal||this.route.snapshot.queryParamMap.get('demo')==='operativo';
  readonly desdeBolsa=['/checkout','/bolsa-conectada'].includes(this.route.snapshot.queryParamMap.get('volver')||'');
  readonly falloSalida=this.route.snapshot.queryParamMap.get('salida')==='no-confirmada';
  destinoCuenta(){const u=this.api.cuenta(); return u?destinoRol(this.typeofRole(u.role) as RolCuenta):'/perfil';}
  private async redirigirAcceso(){if(!this.api.cuenta())return;const q=this.route.snapshot.queryParamMap;const r=this.typeofRole(this.api.cuenta()!.role);const volver=retornoComercial(this.modalVolver()||q.get('volver'));if(this.modalVolver())this.accesoCompletado.emit();if(this.tiendaReal||q.has('acceso')||volver){await this.router.navigateByUrl(r==='customer'?(volver||(q.get('acceso')==='customer'?'/bolsa-conectada':'/perfil')):this.destinoCuenta());}}
  async entrarDemo(rol:RolOperativo){if(this.busy()||this.api.cuenta()||this.api.mfaPendiente())return;if(this.demo.entrar(rol))await this.router.navigateByUrl(destinoRol(rol));}
  cambiarPassword(){return this.ejecutar(async()=>{try{if(!this.actualPassword||this.nuevaPassword.length<8||this.nuevaPassword!==this.confirmarNueva)throw new Error('Confirma la contraseña actual y la nueva (mínimo ocho caracteres).');await this.api.cambiarPassword(this.actualPassword,this.nuevaPassword);this.api.limpiar();this.sesiones.set([]);this.sesionesCargadas.set(false);this.modo.set('login');this.mensaje.set('Contraseña actualizada según Laravel. Inicia sesión nuevamente.');}finally{this.actualPassword='';this.nuevaPassword='';this.confirmarNueva='';}});}
  readonly modo=signal<'login'|'registro'|'recuperar'|'reset'>(this.route.snapshot.queryParamMap.get('modo')==='registro'?'registro':'login');
  readonly nombreCompleto=nombreCompleto;
  readonly busy=signal(false); readonly mensaje=signal(''); readonly error=signal('');
  readonly sesiones=signal<SesionApi[]>([]); readonly sesionesCargadas=signal(false);
  usarRecuperacion=false;
  nombre=''; apellido=''; segundoApellido=''; telefono=''; email=''; password=''; confirmar=''; codigo=''; token='';
  metodo:'email'|'sms'|'voice'='email';
  readonly otpSolicitado=signal(false);
  cambiar(m:'login'|'registro'|'recuperar'|'reset') {if(this.busy())return;this.api.limpiar();this.demo.salir();this.modo.set(m);this.password='';this.confirmar='';this.codigo='';this.usarRecuperacion=false;this.token='';this.otpSolicitado.set(false);this.error.set('');this.mensaje.set('');}
  private async ejecutar(action:()=>Promise<void>) {if(this.busy())return;this.busy.set(true);this.error.set('');this.mensaje.set('');try{await action();}catch(e){this.error.set(mensajeApi(e));}finally{if(!this.api.cuenta()){this.sesiones.set([]);this.sesionesCargadas.set(false);this.actualPassword='';this.nuevaPassword='';this.confirmarNueva='';}this.busy.set(false);}}
  entrar(){return this.ejecutar(async()=>{try{this.sesiones.set([]);this.sesionesCargadas.set(false);this.demo.salir();await this.api.entrar(this.email.trim(),this.password);await this.redirigirAcceso();}finally{this.password='';}});}
  verificar(){return this.ejecutar(async()=>{if(this.usarRecuperacion?!this.codigo.trim():!/^\d{6}$/.test(this.codigo))throw new Error('Ingresa un código válido.');try{await this.api.verificarMfa(this.codigo.trim(),this.usarRecuperacion);await this.redirigirAcceso();}finally{this.codigo='';}});}
  registrar(){return this.ejecutar(async()=>{
    if(!this.nombre.trim()||!this.apellido.trim())throw new Error('Ingresa tu nombre y primer apellido.');
    if(this.password.length<8||this.password.length>72||this.password!==this.confirmar)throw new Error('Usa entre 8 y 72 caracteres y confirma la contraseña.');
    if(this.telefono.trim()&&!/^\d{10}$/.test(this.telefono.trim()))throw new Error('El teléfono debe tener diez dígitos.');
    try{
      await this.api.registrar({name:this.nombre,last_name:this.apellido,second_last_name:this.segundoApellido,email:this.email,phone:this.telefono,password:this.password,password_confirmation:this.confirmar});
      this.modo.set('login');this.mensaje.set('Cuenta registrada correctamente en Laravel. Inicia sesión con tu correo y contraseña.');
    }finally{this.password='';this.confirmar='';}
  });}
  solicitar(){return this.ejecutar(async()=>{if(this.metodo==='email'){await this.api.recuperar(this.email.trim());this.mensaje.set('Si existe una cuenta compatible, recibirás instrucciones.');}else{await this.api.otpEnviar(this.email.trim(),this.metodo);this.otpSolicitado.set(true);this.mensaje.set('Si el método está habilitado, recibirás un código.');}});}
  verificarOtp(){return this.ejecutar(async()=>{if(this.metodo==='email'||!/^\d{6}$/.test(this.codigo))throw new Error('Ingresa un código de seis dígitos.');const r=await this.api.otpVerificar(this.email.trim(),this.metodo,this.codigo);this.codigo='';if(!r.reset_token)throw new Error('El servidor no devolvió un token de recuperación.');this.token=r.reset_token;this.modo.set('reset');});}
  reset(){return this.ejecutar(async()=>{if(this.password.length<8||this.password!==this.confirmar)throw new Error('Las contraseñas deben coincidir y tener al menos ocho caracteres.');try{await this.api.reset(this.email.trim(),this.token,this.password);this.modo.set('login');this.token='';this.mensaje.set('Contraseña actualizada según respuesta del servidor.');}finally{this.password='';this.confirmar='';}});}
  cargarSesiones(){return this.ejecutar(async()=>{const r=await this.api.sesiones();if(!Array.isArray(r.items))throw new Error('Formato de sesiones incompatible.');this.sesiones.set(r.items);this.sesionesCargadas.set(true);});}
  cerrarOtras(){return this.ejecutar(async()=>{await this.api.revocarOtras();this.sesiones.update(x=>x.filter(s=>s.current));this.mensaje.set('Las demás sesiones se revocaron en Laravel.');});}
  cerrarSesion(s:SesionApi){return this.ejecutar(async()=>{await this.api.revocar(s.id);if(s.current){this.api.limpiar();this.sesiones.set([]);this.sesionesCargadas.set(false);}else{this.sesiones.update(x=>x.filter(a=>a.id!==s.id));}this.mensaje.set('Sesión revocada por el servidor.');});}
  salir(){return this.ejecutar(async()=>{try{await this.api.salir();this.mensaje.set('Sesión cerrada.');}finally{this.sesiones.set([]);this.sesionesCargadas.set(false);}});}
  typeofRole(role:string|{name:string}) {return typeof role==='string'?role:role.name;}
  salud(){return this.ejecutar(async()=>{const r=await this.api.health();if(r.status!=='ok')throw new Error('Respuesta de salud inesperada.');this.mensaje.set('Laravel responde. Esto no confirma que los endpoints comerciales existan.');});}
}
