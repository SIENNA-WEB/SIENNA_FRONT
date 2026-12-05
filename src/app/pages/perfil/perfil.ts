import { PreferenciasConectadasService, preferenciasDesdeApi } from '../../services/preferencias-conectadas.service';
import { CatalogoComercialService } from '../../services/catalogo-comercial.service';
import { ComercioConectadoService } from '../../services/comercio-conectado.service';
import { HistorialPedidosService, estadoPedido } from '../../services/historial-pedidos.service';
import { CurrencyPipe, DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TIENDA_REAL } from '../../services/modo-tienda';
import { RouterLink } from '@angular/router';
import { CatalogoGestionDemoService } from '../../services/catalogo-gestion-demo.service';
import { StyleStudioService } from '../../services/style-studio.service';
import { FavoritosDemoService } from '../../services/favoritos-demo.service';
import { CompraDemoService } from '../../services/compra-demo.service';
import { PerfilDemoService } from '../../services/perfil-demo.service';
import { IntegrationApi, mensajeApi, nombreCompleto } from '../../services/integration-api.service';
import { generarLooks, imagenPieza } from '../../data/style-studio';
import { colorPrenda } from '../../utils/color-producto';

@Component({ selector: 'app-perfil', imports: [CurrencyPipe, DatePipe, NgTemplateOutlet, RouterLink, FormsModule], providers: [HistorialPedidosService], templateUrl: './perfil.html', styleUrl: './perfil.scss' })
export class Perfil {
  readonly catalogoReal=inject(CatalogoComercialService);
  readonly comercio=inject(ComercioConectadoService);
  readonly favoritosReales=computed(()=>this.catalogoReal.conectado()?this.catalogoReal.publicados().filter(p=>!p.demo&&this.comercio.contiene(p)):[]);
  readonly tiendaReal=inject(TIENDA_REAL);
  readonly preferenciasReal=this.tiendaReal?inject(PreferenciasConectadasService):null;
  readonly recomendadasReales=computed(()=>{const productos=this.catalogoReal.publicados().filter(p=>!p.demo);const d=this.preferenciasReal?.dato();if(!d||!this.preferenciasReal?.tiene())return productos.slice(0,4);const ids=[...new Set(generarLooks(productos,preferenciasDesdeApi(d)).flatMap(l=>l.piezas.map(x=>x.producto.id)))];return ids.length?ids.map(id=>productos.find(p=>p.id===id)!).slice(0,4):productos.slice(0,4);});
  readonly editandoReal=signal(false);
  readonly guardandoReal=signal(false);
  private idEdicion:number|null=null;
  borradorReal={name:'',last_name:'',second_last_name:'',phone:''};
  readonly historial=this.tiendaReal?inject(HistorialPedidosService):null;
  readonly estadoPedido=estadoPedido;
  private readonly catalogo = inject(CatalogoGestionDemoService);
  private readonly favoritosService = inject(FavoritosDemoService);
  readonly studio = inject(StyleStudioService);
  readonly compra = inject(CompraDemoService);
  readonly api = inject(IntegrationApi);
  readonly perfil = inject(PerfilDemoService);
  readonly datos = this.perfil.datos;
  readonly cuenta = this.api.cuenta;
  readonly preferencias = this.studio.preferencias;
  readonly editando = signal(false);
  readonly mensaje = signal('');
  readonly error = signal('');
  readonly cerrando = signal(false);
  readonly todosFavoritos = signal(false);
  readonly todasRecomendaciones = signal(false);
  borrador = { ...this.datos() };
  readonly favoritos = computed(() => this.catalogo.publicados().filter(p => this.favoritosService.contiene(p.id)));
  readonly vistosRecientemente = computed(() => this.studio.vistos().map(id => this.catalogo.publicados().find(p => p.id === id)).filter(p => p !== undefined));
  readonly recomendaciones = computed(() => this.studio.paraTi());
  readonly recientes = computed(() => this.compra.pedidos().slice(0, 3));
  readonly looks = computed(() => this.studio.guardados().map(l => ({ ...l, nombre: this.studio.nombreGuardado(l), piezasVigentes: this.studio.resolver(l.piezas) })));
  readonly nombreVisible = computed(() => {const cuenta=this.cuenta();return cuenta?nombreCompleto(cuenta):this.datos().nombre;});
  readonly iniciales = computed(() => this.nombreVisible().trim().split(/\s+/).slice(0, 2).map(s => s[0]?.toUpperCase() || '').join(''));
  readonly imagenPieza = imagenPieza;
  readonly colorPrenda = colorPrenda;
  editarReal(){const u=this.cuenta();if(!u||!this.api.esCliente())return;this.idEdicion=u.id;this.borradorReal={name:u.name,last_name:u.last_name??'',second_last_name:u.second_last_name??'',phone:u.phone??''};this.editandoReal.set(true);this.mensaje.set('');this.error.set('');}
  cancelarReal(){if(this.guardandoReal())return;this.editandoReal.set(false);this.error.set('');this.idEdicion=null;this.borradorReal={name:'',last_name:'',second_last_name:'',phone:''};}
  async guardarReal(){if(this.guardandoReal()||!this.editandoReal()||this.cuenta()?.id!==this.idEdicion)return;this.guardandoReal.set(true);this.error.set('');this.mensaje.set('');try{await this.api.actualizarPerfil(this.borradorReal);this.editandoReal.set(false);this.mensaje.set('Tus datos se actualizaron correctamente.');}catch(e){this.error.set(mensajeApi(e));}finally{this.guardandoReal.set(false);}}
  editarDatos() { if (this.cuenta()) return; this.borrador = { ...this.datos() }; this.editando.set(true); this.mensaje.set(''); this.error.set(''); }
  cancelar() { this.editando.set(false); this.error.set(''); this.borrador = { ...this.datos() }; }
  guardarDatos() { if (this.cuenta() || !this.editando()) return; const error = this.perfil.guardar(this.borrador); this.error.set(error || ''); if (!error) { this.editando.set(false); this.mensaje.set('Datos de demostración actualizados en esta sesión.'); } }
  esFavorito(id: number) { return this.favoritosService.contiene(id); }
  alternarFavorito(id: number) { if (!this.cuenta()) this.favoritosService.toggle(id); }
  quitarLook(id: string) { if (!this.cuenta()) this.studio.quitarGuardado(id); }
  ir(id: string) { if (typeof document !== 'undefined') document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  async salir() {
    if (!this.cuenta() || this.cerrando()) return;
    this.cerrando.set(true); this.mensaje.set(''); this.error.set('');
    try { await this.api.salir(); this.mensaje.set('Sesión conectada cerrada.'); }
    catch (e) { this.error.set('Se cerró el acceso local, pero no se pudo confirmar la revocación del servidor. ' + mensajeApi(e)); }
    finally { this.cerrando.set(false); }
  }
}
