import { Component, inject, signal, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IntegrationApi, mensajeApi, MfaEstadoApi } from '../../services/integration-api.service';

@Component({selector:'app-mfa-configuracion',imports:[FormsModule],templateUrl:'./mfa-configuracion.html',styleUrl:'./mfa-configuracion.scss'})
export class MfaConfiguracion implements OnDestroy {
  private readonly api=inject(IntegrationApi);
  readonly estado=signal<MfaEstadoApi|null>(null);
  readonly secret=signal(''); readonly codes=signal<string[]>([]);
  readonly busy=signal(false); readonly error=signal(''); readonly notice=signal('');
  password=''; code=''; private destroyed=false;
  constructor(){void this.consultar();}
  ngOnDestroy(){this.destroyed=true;this.limpiar();}
  private limpiar(){this.secret.set('');this.codes.set([]);this.password='';this.code='';}
  private async run(fn:()=>Promise<void>){if(this.busy()||this.destroyed)return;this.busy.set(true);this.error.set('');this.notice.set('');try{await fn();}catch(e){if(!this.destroyed)this.error.set(mensajeApi(e));}finally{this.password='';this.code='';this.busy.set(false);if(this.destroyed||!this.api.cuenta())this.limpiar();}}
  consultar(){return this.run(async()=>{this.limpiar();this.estado.set(null);const r=await this.api.mfaEstado();if(typeof r?.enabled!=='boolean')throw new Error('Respuesta MFA incompatible.');if(!this.destroyed)this.estado.set(r);});}
  iniciar(){return this.run(async()=>{if(this.estado()?.enabled!==false||!this.password)throw new Error('Confirma tu contraseña.');const r=await this.api.mfaIniciar(this.password);if(!r?.secret||!/^[A-Z2-7]{16,64}$/.test(r.secret)||!r.otpauth_url?.startsWith('otpauth://totp/'))throw new Error('El servidor no devolvió una clave TOTP válida.');if(!this.destroyed)this.secret.set(r.secret);});}
  confirmar(){return this.run(async()=>{if(!this.secret()||!/^\d{6}$/.test(this.code))throw new Error('Ingresa los seis dígitos del autenticador.');const r=await this.api.mfaConfirmar(this.code);if(r?.enabled!==true)throw new Error('El servidor no confirmó la activación.');if(!this.destroyed){this.secret.set('');this.estado.set({enabled:true});this.mostrarCodes(r.recovery_codes);this.notice.set('Verificación en dos pasos activada. Guarda tus códigos de recuperación.');}});}
  private mostrarCodes(c:unknown){this.codes.set(Array.isArray(c)?c.filter((x):x is string=>typeof x==='string'&&x.length>0&&x.length<=128).slice(0,30):[]);}
  desactivar(){return this.run(async()=>{if(!this.estado()?.enabled||!this.password||!/^\d{6}$/.test(this.code))throw new Error('Confirma contraseña y código.');const r=await this.api.mfaDesactivar(this.password,this.code);if(r?.enabled!==false)throw new Error('El servidor no confirmó la desactivación.');if(!this.destroyed){this.limpiar();this.estado.set({enabled:false});this.notice.set('Verificación en dos pasos desactivada.');}});}
  regenerar(){return this.run(async()=>{if(!this.estado()?.enabled||!this.password||!/^\d{6}$/.test(this.code))throw new Error('Confirma contraseña y código.');this.codes.set([]);const r=await this.api.mfaRegenerar(this.password,this.code);if(!this.destroyed){this.mostrarCodes(r?.recovery_codes);this.notice.set('Respuesta de regeneración recibida. Guarda los nuevos códigos si aparecen.');}});}
  ocultar(){this.codes.set([]);}
  cerrarConfiguracion(){this.secret.set('');this.code='';}
}
