import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { IntegrationApi, urlCheckoutSegura, mensajeApi, ALMACEN_SESION, CLAVE_SESION, nombreDispositivo } from './integration-api.service';

describe('Integración Laravel: sesión y checkout seguro',()=>{
  let api:IntegrationApi; let http:HttpTestingController;
  beforeEach(()=>{TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting()]});api=TestBed.inject(IntegrationApi);http=TestBed.inject(HttpTestingController);});
  afterEach(()=>http.verify());
  async function login(role='customer'){
    const p=api.entrar('cliente@example.com','password-prueba');
    http.expectOne('/api/v1/auth/login').flush({token:'token-prueba'});
    await new Promise<void>(resolve=>setTimeout(resolve,0));
    const me=http.expectOne('/api/v1/auth/me');expect(me.request.headers.get('Authorization')).toBe('Bearer token-prueba');
    me.flush({id:1,name:'Cliente',email:'cliente@example.com',role});await p;
  }
  it('no abre sesión cuando solo existe un challenge MFA',async()=>{
    const p=api.entrar('cliente@example.com','password-prueba');http.expectOne('/api/v1/auth/login').flush({mfa_required:true,challenge:'c1',token:'no-usar'});await p;
    expect(api.cuenta()).toBeNull();expect(api.mfaPendiente()).toBe(true);await expect(api.carrito()).rejects.toThrow();
    const v=api.verificarMfa('123456');const r=http.expectOne('/api/v1/auth/mfa/verify');expect(r.request.body).toEqual({challenge:'c1',code:'123456'});r.flush({token:'token-final'});await new Promise<void>(resolve=>setTimeout(resolve,0));http.expectOne('/api/v1/auth/me').flush({id:1,name:'Cliente',email:'cliente@example.com',role:'customer'});await v;expect(api.esCliente()).toBe(true);expect(api.mfaPendiente()).toBe(false);
  });
  it('no consulta configuración MFA sin autenticación',async()=>{await expect(api.mfaEstado()).rejects.toThrow();http.expectNone('/api/v1/auth/mfa/status');});
  it('solicita alta MFA con contraseña y recibe la clave TOTP del servidor',async()=>{await login();const p=api.mfaIniciar('prueba');const r=http.expectOne('/api/v1/auth/mfa/setup');expect(r.request.body).toEqual({password:'prueba'});expect(r.request.headers.get('Authorization')).toBe('Bearer token-prueba');r.flush({secret:'JBSWY3DPEHPK3PXP',otpauth_url:'otpauth://totp/Sienna:test'});expect((await p).secret).toBe('JBSWY3DPEHPK3PXP');const c=api.mfaConfirmar('123456');const v=http.expectOne('/api/v1/auth/mfa/confirm');expect(v.request.body).toEqual({code:'123456'});v.flush({enabled:true,recovery_codes:['test-code']});expect((await c).enabled).toBe(true);});
  it('envía código de recuperación MFA con el mismo campo code del Back',async()=>{const p=api.entrar('cliente@example.com','password-prueba');http.expectOne('/api/v1/auth/login').flush({mfa_required:true,challenge:'c1'});await p;const v=api.verificarMfa('recovery-test',true);const r=http.expectOne('/api/v1/auth/mfa/verify');expect(r.request.body).toEqual({challenge:'c1',code:'recovery-test'});expect(api.cuenta()).toBeNull();r.flush({message:'Invalid'},{status:422,statusText:'Unprocessable Entity'});await expect(v).rejects.toBeDefined();expect(api.cuenta()).toBeNull();});
  it('consulta sesiones con el contrato items y nombre del dispositivo',async()=>{await login();const p=api.sesiones();const r=http.expectOne('/api/v1/auth/sessions');expect(r.request.headers.get('Authorization')).toBe('Bearer token-prueba');r.flush({items:[{id:9,device_name:'web',current:true,last_used_at:null,created_at:null,expires_at:null}]});expect((await p).items[0].device_name).toBe('web');});
  it('revoca otras sesiones sin cerrar la actual',async()=>{await login();const p=api.revocarOtras();const r=http.expectOne('/api/v1/auth/sessions/others');expect(r.request.method).toBe('DELETE');r.flush(null,{status:204,statusText:'No Content'});await p;expect(api.cuenta()).not.toBeNull();});
  it('consulta el historial paginado de la cuenta',async()=>{await login();const p=api.pedidos(2);const r=http.expectOne('/api/v1/my/orders?page=2');expect(r.request.method).toBe('GET');r.flush({items:[],meta:{current_page:2,last_page:2,total:15,per_page:15}});expect((await p).meta.current_page).toBe(2);});
  it('consulta el detalle por ID real',async()=>{await login();const p=api.pedido(24);const r=http.expectOne('/api/v1/my/orders/24');expect(r.request.method).toBe('GET');r.flush({id:24,status:'pendiente_pago',items:[],total:499});expect((await p).status).toBe('pendiente_pago');});
  it('impide consultar pedidos como empleado o sin sesión',async()=>{await expect(api.pedidos()).rejects.toThrow();await login('employee');await expect(api.pedido(24)).rejects.toThrow();http.expectNone('/api/v1/my/orders?page=1');http.expectNone('/api/v1/my/orders/24');});
  it('no admite cuenta de empleado en checkout',async()=>{await login('employee');await expect(api.preparar()).rejects.toThrow();http.expectNone('/api/v1/orders/prepare');});
  it('envía preparación pickup sin importes ni artículos demo',async()=>{await login();const p=api.preparar();const r=http.expectOne('/api/v1/orders/prepare');expect(r.request.body).toEqual({delivery_method:'pickup'});r.flush({order_ref:'P-1',pending:true});expect((await p).order_ref).toBe('P-1');});
  it('solicita el checkout real del pedido preparado a Laravel',async()=>{await login();const p=api.checkout('P-1');const r=http.expectOne('/api/v1/orders/P-1/checkout');expect(r.request.method).toBe('POST');expect(r.request.body).toEqual({});expect(r.request.headers.get('Authorization')).toBe('Bearer token-prueba');r.flush({order_ref:'P-1',checkoutUrl:'https://sienna.myshopify.com/checkouts/test'});expect((await p).checkoutUrl).toContain('/checkouts/');});
  it('consulta el estado oficial y elimina sesión al recibir 401',async()=>{await login();const p=api.estado('P-1');http.expectOne('/api/v1/orders/P-1/status').flush({message:'Unauthenticated'},{status:401,statusText:'Unauthorized'});await expect(p).rejects.toBeDefined();expect(api.cuenta()).toBeNull();});
  it('consulta estado sin enviar indicación de pago confirmado',async()=>{await login();const p=api.estado('P-1');const r=http.expectOne('/api/v1/orders/P-1/status');expect(r.request.method).toBe('GET');r.flush({status:'pending',payment_status:'pending'});expect((await p).payment_status).toBe('pending');});
  it('limpia sesión ante 419 y notifica expiración',async()=>{await login();const p=api.sesiones();http.expectOne('/api/v1/auth/sessions').flush({}, {status:419,statusText:'Expired'});await expect(p).rejects.toBeDefined();expect(api.cuenta()).toBeNull();expect(api.sesionExpirada()).toBe(true);});
  it('no cierra sesión al recibir 403',async()=>{await login();const p=api.sesiones();http.expectOne('/api/v1/auth/sessions').flush({}, {status:403,statusText:'Forbidden'});await expect(p).rejects.toBeDefined();expect(api.cuenta()).not.toBeNull();});
  it('descarta una respuesta autenticada tardía tras cerrar el acceso local',async()=>{await login();const p=api.sesiones();const r=http.expectOne('/api/v1/auth/sessions');api.limpiar();r.flush({sessions:[]});await expect(p).rejects.toThrow('La sesión cambió');expect(api.cuenta()).toBeNull();});
  it('envía cambio de contraseña al servidor sin modificarla localmente',async()=>{await login();const p=api.cambiarPassword('actual','nueva-prueba');const r=http.expectOne('/api/v1/auth/password');expect(r.request.method).toBe('PUT');expect(r.request.body).toEqual({current_password:'actual',password:'nueva-prueba',password_confirmation:'nueva-prueba'});expect(r.request.headers.get('Authorization')).toBe('Bearer token-prueba');r.flush({});await p;});
  it('registra con el contrato real de Laravel y sin rol asignable',async()=>{
    const p=api.registrar({name:' Ana ',last_name:' Prueba ',second_last_name:' López ',email:'ana@example.com',phone:'8711234567',password:'Prueba123!',password_confirmation:'Prueba123!'});
    const r=http.expectOne('/api/v1/auth/register');expect(r.request.method).toBe('POST');
    expect(r.request.body).toEqual({name:'Ana',last_name:'Prueba',second_last_name:'López',email:'ana@example.com',phone:'8711234567',password:'Prueba123!',password_confirmation:'Prueba123!'});
    r.flush({message:'Usuario registrado correctamente.',user:{id:4,name:'Ana',last_name:'Prueba',email:'ana@example.com',role:'customer'}},{status:201,statusText:'Created'});
    expect((await p).user.role).toBe('customer');expect(api.cuenta()).toBeNull();
  });
  it('omite los campos opcionales vacíos',async()=>{
    const p=api.registrar({name:'Ana',last_name:'Prueba',email:'ana@example.com',second_last_name:' ',phone:'',password:'Prueba123!',password_confirmation:'Prueba123!'});
    const r=http.expectOne('/api/v1/auth/register');expect(r.request.body).not.toHaveProperty('phone');expect(r.request.body).not.toHaveProperty('second_last_name');
    r.flush({message:'ok',user:{id:4,name:'Ana',email:'ana@example.com',role:'customer'}});await p;
  });
  it('muestra errores de validación de los campos reales',()=>{
    const e=new HttpErrorResponse({status:422,error:{errors:{last_name:['El apellido es obligatorio.'],email:['El correo electrónico ya está registrado.']}}});
    expect(mensajeApi(e)).toContain('Primer apellido: El apellido es obligatorio.');expect(mensajeApi(e)).toContain('Correo electrónico: El correo electrónico ya está registrado.');
  });
  it('conserva nombre y teléfono del perfil real devuelto por Sanctum',async()=>{
    const p=api.entrar('ana@example.com','Prueba123!');http.expectOne('/api/v1/auth/login').flush({message:'Inicio de sesión exitoso.',token:'token-prueba',token_type:'Bearer',user:{id:4,role:'customer'}});
    await new Promise<void>(resolve=>setTimeout(resolve,0));http.expectOne('/api/v1/auth/me').flush({id:4,name:'Ana',last_name:'Prueba',second_last_name:'López',email:'ana@example.com',phone:'8711234567',role:'customer',active:true});await p;
    expect(api.cuenta()?.last_name).toBe('Prueba');expect(api.cuenta()?.phone).toBe('8711234567');
  });
  it('usa ID del producto para agregar y de favorito para eliminar',async()=>{await login();const p=api.agregarFavorito(14);const req=http.expectOne('/api/v1/favorites');expect(req.request.method).toBe('POST');expect(req.request.body).toEqual({product_id:14});req.flush({id:9,product_id:14});expect((await p).id).toBe(9);const d=api.quitarFavorito(9);const del=http.expectOne('/api/v1/favorites/9');expect(del.request.method).toBe('DELETE');del.flush(null,{status:204,statusText:'No Content'});await d;});
  it('envía qty y variant_id sin precios ni datos demo',async()=>{await login();const p=api.agregarArticulo(36,2);const req=http.expectOne('/api/v1/cart/items');expect(req.request.body).toEqual({variant_id:36,qty:2});expect(req.request.headers.get('Authorization')).toBe('Bearer token-prueba');req.flush({id:7,items:[],totals:{items_count:0,subtotal:0,total:0,currency:'MXN'}});await p;const u=api.modificarArticulo(36,1);const upd=http.expectOne('/api/v1/cart/items/36');expect(upd.request.method).toBe('PATCH');expect(upd.request.body).toEqual({qty:1});upd.flush({id:7,items:[],totals:{items_count:0,subtotal:0,total:0,currency:'MXN'}});await u;});
  it('rechaza mutaciones comerciales cuando no hay sesión customer',async()=>{await login('admin');await expect(api.agregarFavorito(14)).rejects.toThrow();await expect(api.agregarArticulo(36,1)).rejects.toThrow();http.expectNone('/api/v1/favorites');http.expectNone('/api/v1/cart/items');});
  it('rechaza redirecciones ajenas, HTTP o que solo llevan a la portada' ,()=>{expect(urlCheckoutSegura('https://sienna.myshopify.com/checkouts/a')).toContain('myshopify.com');for(const u of ['http://sienna.myshopify.com/a','https://myshopify.com.evil.example/a','https://evil.example/?checkout=shop.app','javascript:alert(1)','https://x@shop.app/a','https://sienna.myshopify.com/'])expect(()=>urlCheckoutSegura(u)).toThrow();});
});


describe('Sesión temporal por pestaña V6.4.2',()=>{
  let api:IntegrationApi;let http:HttpTestingController;let datos:Map<string,string>;
  const usuario={id:4,name:'Cliente',email:'cliente@example.com',role:'customer',active:true};
  beforeEach(()=>{datos=new Map();const almacen={getItem:(k:string)=>datos.get(k)??null,setItem:(k:string,v:string)=>datos.set(k,v),removeItem:(k:string)=>datos.delete(k)};
    TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting(),{provide:ALMACEN_SESION,useValue:almacen}]});api=TestBed.inject(IntegrationApi);http=TestBed.inject(HttpTestingController);});
  afterEach(()=>http.verify());
  it('restaura la cuenta solo después de comprobar el token con Laravel',async()=>{datos.set(CLAVE_SESION,'token-previo');const p=api.restaurarSesion();expect(api.cuenta()).toBeNull();const r=http.expectOne('/api/v1/auth/me');expect(r.request.headers.get('Authorization')).toBe('Bearer token-previo');r.flush(usuario);await p;expect(api.cuenta()?.id).toBe(4);expect(datos.get(CLAVE_SESION)).toBe('token-previo');});
  it('elimina un token expirado o revocado al restaurar',async()=>{datos.set(CLAVE_SESION,'revocado');const p=api.restaurarSesion();http.expectOne('/api/v1/auth/me').flush({}, {status:401,statusText:'Unauthorized'});await p;expect(api.cuenta()).toBeNull();expect(datos.has(CLAVE_SESION)).toBe(false);expect(api.errorRestauracion()).toContain('revocada');});
  it('no recupera un rol local ante error de conexión',async()=>{datos.set(CLAVE_SESION,'token-previo');const p=api.restaurarSesion();http.expectOne('/api/v1/auth/me').flush({}, {status:503,statusText:'Unavailable'});await p;expect(api.cuenta()).toBeNull();expect(datos.has(CLAVE_SESION)).toBe(false);});
  it('guarda únicamente el token validado y lo elimina al salir',async()=>{const p=api.entrar('cliente@example.com','prueba');const r=http.expectOne('/api/v1/auth/login');expect(r.request.body.device_name).toBeTruthy();r.flush({token:'nuevo'});await new Promise<void>(resolve=>setTimeout(resolve,0));expect(datos.size).toBe(0);http.expectOne('/api/v1/auth/me').flush(usuario);await p;expect([...datos.entries()]).toEqual([[CLAVE_SESION,'nuevo']]);const salida=api.salir();http.expectOne('/api/v1/auth/logout').flush(null,{status:204,statusText:'No Content'});await salida;expect(datos.size).toBe(0);expect(api.cuenta()).toBeNull();});
  it('no persiste tokens de desafíos MFA pendientes',async()=>{const p=api.entrar('cliente@example.com','prueba');http.expectOne('/api/v1/auth/login').flush({token:'no-usar',mfa_required:true,challenge:'c1'});await p;expect(datos.size).toBe(0);expect(api.cuenta()).toBeNull();});
  it('identifica navegador y sistema sin huella digital',()=>{expect(nombreDispositivo('Mozilla Windows Chrome/123.0')).toBe('Chrome · Windows');expect(nombreDispositivo('Mozilla Windows Chrome/123.0 Edg/123.0')).toBe('Edge · Windows');});
});
