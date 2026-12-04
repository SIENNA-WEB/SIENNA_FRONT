import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { firstValueFrom, Observable, timeout } from 'rxjs';

export interface CuentaApi { id: number; name: string; last_name?: string; second_last_name?: string|null; email: string; phone?: string|null; role: string | {name: string}; active?: boolean; }
export interface RegistroApi { name:string; last_name:string; second_last_name?:string; email:string; phone?:string; password:string; password_confirmation:string; }
export function nombreCompleto(cuenta:CuentaApi):string { return [cuenta.name, cuenta.last_name, cuenta.second_last_name].filter(Boolean).join(' '); }
export interface AccesoApi { token?: string; mfa_required?: boolean; challenge_id?: string; }
export interface MfaEstadoApi { enabled: boolean; pending?: boolean; }
export interface MfaAltaApi { qr_png_base64: string; }
export interface MfaConfirmacionApi { enabled: boolean; recovery_codes?: string[]; }
export interface SesionApi { id: string | number; device?: string; last_active_at?: string; current?: boolean; }
export interface FavoritoApi { id:number; product_id:number; }
export interface ItemCarritoApi { id:number; variant_id:number; product_id:number; name:string; sku:string; size:string; color:string; quantity:number; unit_price:number; subtotal:number; stock:number; available:boolean; images?:{url:string;variant_id:number|null;is_primary:boolean}[]; }
export interface CarritoApi { id:number; items:ItemCarritoApi[]; totals:{items_count:number;subtotal:number;total:number;currency:string}; }
export interface EstadoPagoApi { status: string; payment_status: string; }

// Contrato propuesto en la planeación. Confirmar payloads con Laravel antes de producción.
// Sin almacenamiento de tokens, sin secretos Shopify y sin mezcla con los servicios demo.
@Injectable({providedIn:'root'})
export class IntegrationApi {
  private readonly http = inject(HttpClient);
  private token = '';
  private generation = 0;
  private readonly expirada = signal(false);
  readonly sesionExpirada = this.expirada.asReadonly();
  private challenge = '';
  private readonly account = signal<CuentaApi|null>(null);
  readonly cuenta = this.account.asReadonly();
  readonly mfaPendiente = signal(false);
  readonly esCliente = computed(()=>{const role=this.cuenta()?.role;return (typeof role==='string'?role:role?.name)==='customer';});
  readonly base = '/api/v1';
  private request<T>(method:string, path:string, body?:unknown, auth=false): Promise<T> {
    if (auth && !this.token) return Promise.reject(new Error('Inicia sesión en la cuenta conectada.'));
    const generation = this.generation;
    let headers = new HttpHeaders({'Accept':'application/json'});
    if (auth) headers = headers.set('Authorization',`Bearer ${this.token}`);
    const req: Observable<T> = this.http.request<T>(method, this.base + path,{body,headers});
    return firstValueFrom(req.pipe(timeout(15000))).then(result => {
      if (generation !== this.generation) throw new Error('La sesión cambió durante la solicitud.');
      return result;
    }).catch(e=>{
      if(auth && generation === this.generation && e instanceof HttpErrorResponse && [401,419].includes(e.status)) { this.limpiar(); this.expirada.set(true); }
      throw e;
    });
  }
  health() { return this.request<{status:string}>('GET','/health'); }
  async entrar(email:string,password:string) {
    this.limpiar();
    const r=await this.request<AccesoApi>('POST','/auth/login',{email,password});
    if(r.mfa_required===true) {
      if(!r.challenge_id) throw new Error('Respuesta MFA incompleta. Verifica el contrato API.');
      this.challenge=r.challenge_id; this.mfaPendiente.set(true); return;
    }
    await this.establecer(r);
  }
  async verificarMfa(code:string, recovery=false) {
    if(!this.challenge) throw new Error('Inicia sesión antes de verificar el código.');
    const r=await this.request<AccesoApi>('POST','/auth/mfa/verify',{challenge_id:this.challenge,...(recovery?{recovery_code:code}:{code})});
    await this.establecer(r);
  }
  private async establecer(r:AccesoApi) {
    if(r.mfa_required || typeof r.token!=='string' || !r.token.trim()) throw new Error('El servidor no emitió una sesión válida.');
    this.token=r.token;
    const generation = this.generation;
    try {
      const u=await this.request<CuentaApi>('GET','/auth/me',undefined,true);
      if(!u || typeof u.id!=='number' || !u.email || !['customer','employee','admin'].includes(typeof u.role==='string'?u.role:u.role?.name)) throw new Error('Respuesta de perfil incompatible con el contrato.');
      this.account.set(u); this.challenge=''; this.mfaPendiente.set(false);
    } catch(e) { if (generation === this.generation) this.limpiar(); throw e; }
  }
  registrar(datos:RegistroApi) {
    // El servidor asigna el rol customer; nunca se envía un rol desde el registro público.
    const {name,last_name,second_last_name,email,phone,password,password_confirmation}=datos;
    return this.request<{message:string;user:CuentaApi}>('POST','/auth/register',{
      name:name.trim(),last_name:last_name.trim(),email:email.trim(),password,password_confirmation,
      ...(second_last_name?.trim()?{second_last_name:second_last_name.trim()}:{}),
      ...(phone?.trim()?{phone:phone.trim()}:{}),
    });
  }
  mfaEstado() { return this.request<MfaEstadoApi>('GET','/auth/mfa/status',undefined,true); }
  mfaIniciar(password:string) { return this.request<MfaAltaApi>('POST','/auth/mfa/setup',{password},true); }
  mfaConfirmar(code:string) { return this.request<MfaConfirmacionApi>('POST','/auth/mfa/confirm',{code},true); }
  mfaDesactivar(password:string,code:string) { return this.request<MfaEstadoApi>('POST','/auth/mfa/disable',{password,code},true); }
  mfaRegenerar(password:string,code:string) { return this.request<{recovery_codes:string[]}>('POST','/auth/mfa/recovery-codes',{password,code},true); }
  sesiones() { return this.request<{sessions:SesionApi[]}>('GET','/auth/sessions',undefined,true); }
  revocar(id:string|number) { return this.request<void>('DELETE',`/auth/sessions/${encodeURIComponent(String(id))}`,undefined,true); }
  async salir() { const generation = this.generation; try { if(this.token) await this.request<void>('POST','/auth/logout',{},true); } finally { if (generation === this.generation) this.limpiar(); } }
  limpiar() { this.generation++; this.expirada.set(false); this.token=''; this.challenge=''; this.account.set(null); this.mfaPendiente.set(false); }
  cambiarPassword(currentPassword:string,password:string) { return this.request<unknown>('PUT','/auth/password',{current_password:currentPassword,password,password_confirmation:password},true); }
  recuperar(email:string) { return this.request<unknown>('POST','/auth/forgot-password',{email}); }
  reset(email:string,token:string,password:string) { return this.request<unknown>('POST','/auth/reset-password',{email,token,password,password_confirmation:password}); }
  otpEnviar(email:string,channel:'sms'|'voice') { return this.request<unknown>('POST','/auth/otp/send',{email,channel}); }
  otpVerificar(email:string,channel:'sms'|'voice',code:string) { return this.request<{reset_token?:string}>('POST','/auth/otp/verify',{email,channel,code}); }
  private compraCliente<T>(action:()=>Promise<T>):Promise<T> {return this.esCliente()?action():Promise.reject(new Error('El checkout conectado requiere una cuenta de cliente.'));}
  carrito() { return this.compraCliente(()=>this.request<CarritoApi>('GET','/cart',undefined,true)); }
  favoritos() {return this.compraCliente(()=>this.request<{items:FavoritoApi[]}>('GET','/favorites',undefined,true));}
  agregarFavorito(product_id:number) {return this.compraCliente(()=>this.request<FavoritoApi>('POST','/favorites',{product_id},true));}
  quitarFavorito(id:number) {return this.compraCliente(()=>this.request<void>('DELETE',`/favorites/${id}`,undefined,true));}
  agregarArticulo(variant_id:number,qty:number) {return this.compraCliente(()=>this.request<CarritoApi>('POST','/cart/items',{variant_id,qty},true));}
  modificarArticulo(id:number,qty:number) {return this.compraCliente(()=>this.request<CarritoApi>('PATCH',`/cart/items/${id}`,{qty},true));}
  quitarArticulo(id:number) {return this.compraCliente(()=>this.request<void>('DELETE',`/cart/items/${id}`,undefined,true));}
  preparar() { return this.compraCliente(()=>this.request<{order_ref:string; pending:boolean}>('POST','/orders/prepare',{delivery_method:'pickup'},true)); }
  checkout(ref:string) { return this.compraCliente(()=>this.request<{checkoutUrl:string}>('POST',`/orders/${encodeURIComponent(ref)}/checkout`,{},true)); }
  estado(ref:string) { return this.compraCliente(()=>this.request<EstadoPagoApi>('GET',`/orders/${encodeURIComponent(ref)}/status`,undefined,true)); }
}

export function urlCheckoutSegura(value:unknown): string {
  if(typeof value!=='string') throw new Error('No se recibió una URL de pago.');
  let u:URL; try {u=new URL(value);} catch {throw new Error('URL de pago inválida.');}
  const host=u.hostname.toLowerCase();
  // Agregar dominio personalizado exacto únicamente después de verificarlo con la tienda.
  const permitido=host.endsWith('.myshopify.com') || host==='checkout.shopify.com' || host==='shop.app';
  if(u.protocol!=='https:' || u.username || u.password || u.port || !permitido) throw new Error('La dirección de pago no pertenece a un dominio Shopify autorizado.');
  return u.href;
}
export function mensajeApi(e:unknown):string {
  if(e instanceof HttpErrorResponse){
    switch(e.status){
      case 0: return 'No hay conexión con Laravel. Comprueba el proxy y el servidor.';
      case 401: return 'Credenciales o sesión no válidas. Vuelve a autenticarte.';
      case 403: return 'No tienes permiso para realizar esta acción.';
      case 404: case 405: return 'El endpoint todavía no está disponible o no coincide con el contrato.';
      case 409: return 'El estado cambió. Actualiza los datos antes de continuar.';
      case 419: return 'La sesión expiró. Vuelve a autenticarte.';
      case 422: {
        const errors=e.error?.errors;
        const campos:Record<string,string>={name:'Nombre',last_name:'Primer apellido',second_last_name:'Segundo apellido',email:'Correo electrónico',phone:'Teléfono',password:'Contraseña',password_confirmation:'Confirmación de contraseña'};
        const detalles=Object.entries(campos).flatMap(([key,label])=>Array.isArray(errors?.[key])?[label+': '+errors[key].filter((v:unknown)=>typeof v==='string').slice(0,1).join('')]:[]);
        return detalles.length?detalles.join(' · '):'El servidor rechazó los datos. Revisa los campos.';
      }
      case 429: return 'Demasiados intentos. Inténtalo más tarde.';
      default: return 'El servidor no pudo completar la operación.';
    }
  }
  if(e instanceof Error && e.name==='TimeoutError') return 'La conexión agotó el tiempo de espera. Consulta el estado antes de repetir.';
  return e instanceof Error ? e.message : 'No fue posible completar la operación.';
}
