import { AccesoModal } from './components/acceso-modal/acceso-modal';
import { AccesoModalService } from './services/acceso-modal.service';
import { ProductoDemo } from './data/productos-demo';
import { AccesoDemoService } from './services/acceso-demo.service';
import { IntegrationApi } from './services/integration-api.service';
import { CatalogoComercialService } from './services/catalogo-comercial.service';
import { CurrencyPipe } from '@angular/common';
import { afterNextRender, type AfterRenderRef, Component, computed, ElementRef, HostListener, inject, Injector, signal } from '@angular/core';
import { filter } from 'rxjs';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { CATEGORIAS_CATALOGO, type CategoriaProducto } from './data/catalogo-taxonomia';
import { BolsaInvitadoService } from './services/bolsa-invitado.service';
import { ComercioConectadoService } from './services/comercio-conectado.service';
import { FavoritosDemoService } from './services/favoritos-demo.service';
import { ImagenEditorial } from './components/imagen-editorial/imagen-editorial';
import { CATEGORY_CAMPAIGNS, HOME_CAMPAIGNS } from './data/home-editorial';
import { productosColeccion, type ColeccionEditorialId } from './data/colecciones-editoriales';
import { NAVEGACION_HOMES } from './data/homes-comerciales';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, ImagenEditorial, CurrencyPipe, AccesoModal],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly accesoModal=inject(AccesoModalService);
  readonly avisoBolsaFavorito=signal('');
  async agregarDesdeFavoritos(p:ProductoDemo,id:string){const v=p.variantes.find(x=>x.id===id&&x.disponible);if(!v||p.demo){this.avisoBolsaFavorito.set('Selecciona una talla y un color disponibles.');return;}const ok=this.comercio.cuenta()?await this.comercio.agregar(p,v,1):this.invitado.agregar(p,v,1);this.avisoBolsaFavorito.set(ok?'Prenda añadida a tu bolsa.':this.invitado.mensaje()||this.comercio.carrito().error||'No se pudo añadir la prenda.');}
  sesionRealActiva(){return !!this.injector.get(IntegrationApi).cuenta();}
  abrirCuenta(event:MouseEvent){if(!this.catalogoGestion.tiendaReal||this.esOperativo()||this.comercio.cuenta()||this.injector.get(IntegrationApi).cuenta()||this.rutaActual().startsWith('/cuenta-conectada'))return;event.preventDefault();event.stopImmediatePropagation();this.cerrarPaneles();this.accesoModal.abrir('/perfil');}
  readonly comercio=inject(ComercioConectadoService);
  readonly invitado=inject(BolsaInvitadoService);
  readonly unidadesBolsa=computed(()=>this.comercio.cuenta()?(this.comercio.carrito().dato?.totals.items_count||0)+this.invitado.unidades():this.invitado.unidades());
  readonly catalogoGestion = inject(CatalogoComercialService);
  private readonly router = inject(Router);
  private readonly element: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly favoritos = inject(FavoritosDemoService);
  private panelTrigger: HTMLElement | null = null;
  private readonly injector = inject(Injector);
  private pendingPanelFocus: AfterRenderRef | null = null;

  // Señal reactiva: actualiza la navegación superior al cambiar de ruta.
  private readonly rutaActual = signal(this.router.url);

  constructor() {
    this.router.events
      .pipe(filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd))
      .subscribe((evento) => {
        this.rutaActual.set(evento.urlAfterRedirects);
        this.cerrarPaneles();
      });
  }

  esPersonal(): boolean {
    return this.rutaActual().startsWith('/personal');
  }
  esAdmin(): boolean {
    return this.rutaActual().startsWith('/administracion');
  }
  esOperativo(): boolean {
    return this.esPersonal() || this.esAdmin();
  }
  readonly cerrandoPanel = signal(false);
  async salirPanel(): Promise<void> {
    if(this.cerrandoPanel()) return;
    this.cerrandoPanel.set(true);
    this.injector.get(AccesoDemoService).salir();
    const api=this.injector.get(IntegrationApi);
    let fallo=false;
    try { if(api.cuenta()) await api.salir(); } catch { fallo=true; }
    finally { this.cerrandoPanel.set(false); }
    await this.router.navigate(['/cuenta-conectada'], {queryParams: fallo ? {salida:'no-confirmada'} : {}});
  }
  readonly backofficeCompacto = signal(false);
  alternarBackoffice(): void { this.backofficeCompacto.update(v => !v); }
  private readonly adminLinks = [
    {nombre:'Resumen',ruta:'/administracion',icono:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',grupo:''},
    {nombre:'Pedidos',ruta:'/administracion/pedidos',icono:'M5 8h14l1 13H4zM9 9V6a3 3 0 0 1 6 0v3',grupo:''},
    {nombre:'Productos',ruta:'/administracion/productos',icono:'M8 4 3 7l3 5 3-2v11h6V10l3 2 3-5-5-3a4 4 0 0 1-8 0',grupo:''},
    {nombre:'Categorías',ruta:'/administracion/categorias',icono:'M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4',grupo:''},
    {nombre:'Inventario',ruta:'/administracion/inventario',icono:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',grupo:''},
    {nombre:'Usuarios',ruta:'/administracion/usuarios',icono:'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M17 4a4 4 0 0 1 0 7M21 21v-2a4 4 0 0 0-3-4',grupo:'ADMINISTRACIÓN'},
    {nombre:'Roles',ruta:'/administracion/roles',icono:'M12 3l8 3v6c0 5-5 8-8 9-3-1-8-4-8-9V6zM8 12l3 3 5-6',grupo:''},
    {nombre:'Pagos',ruta:'/administracion/pagos',icono:'M3 5h18v14H3zM3 9h18M7 15h3',grupo:''},
  ];
  private readonly staffLinks = [
    {...this.adminLinks[0],ruta:'/personal/resumen'},
    {...this.adminLinks[1],ruta:'/personal/pedidos'},
    {...this.adminLinks[4],ruta:'/personal/inventario'},
    {nombre:'Historial',ruta:'/personal/historial',icono:'M3 12a9 9 0 1 0 3-7M3 3v6h6M12 7v5l4 2',grupo:''},
  ];
  backofficeLinks() { return this.esAdmin() ? this.adminLinks : this.staffLinks; }
  backofficeActivo(ruta: string): boolean {
    const path = this.rutaActual().split(/[?#]/)[0];
    if (ruta === '/administracion') return path === ruta || path === ruta + '/inicio';
    if (ruta === '/personal/pedidos' && path === '/personal') return true;
    const entrega = this.esAdmin() ? '/administracion/entrega' : '/personal/entrega';
    return path === ruta || path.startsWith(ruta + '/') || (ruta.endsWith('/pedidos') && path.startsWith(entrega + '/'));
  }
  backofficeTitulo(): string { return this.backofficeLinks().find(l => this.backofficeActivo(l.ruta))?.nombre ?? 'Mi perfil'; }
  esInicio(): boolean {
    return NAVEGACION_HOMES.some((home) => home.ruta === this.rutaActual().split(/[?#]/)[0]);
  }
  readonly navegacionHomes = NAVEGACION_HOMES;
  homeActiva(ruta: string): boolean {
    return this.rutaActual().split(/[?#]/)[0] === ruta;
  }
  rutaHome(categoria: string): string {
    return '/' + categoria.toLowerCase();
  }

  readonly menuAbierto = signal(false);
  readonly categoriaMenu = signal<CategoriaProducto>('Mujer');
  readonly megaMenuAbierto = signal('');
  readonly busquedaAbierta = signal(false);
  readonly favoritosAbiertos = signal(false);
  readonly desplazado = signal(typeof window !== 'undefined' && window.scrollY > 40);
  readonly headerTransparente = computed(
    () => this.esInicio() && !this.desplazado() && !this.panelAbierto(),
  );
  readonly favoritosProductos = computed(() =>
    this.catalogoGestion.publicados().filter((p) => p.demo ? this.favoritos.contiene(p.id) : this.comercio.contiene(p)),
  );
  readonly seasonalLinks = computed(()=>[
    { label: 'NEW IN', query: { coleccion: 'new-in' } },
    ...HOME_CAMPAIGNS.filter(
      (c) => !!c.query.coleccion && productosColeccion(c.query.coleccion, this.catalogoGestion.publicados()).length > 0,
    ).map((c) => ({ label: c.etiqueta, query: c.query })),
  ]);

  @HostListener('window:scroll')
  alDesplazar(): void {
    this.desplazado.set(window.scrollY > 40);
  }

  @HostListener('document:click', ['$event'])
  clicExterior(event: MouseEvent): void {
    if (!this.panelAbierto()) return;
    const encabezado = this.element.nativeElement.querySelector('.encabezado');
    // La ruta del evento conserva el origen aunque Angular retire el menú del DOM.
    if (encabezado && (event.composedPath().includes(encabezado) ||
        encabezado.contains(event.target as Node))) return;
    this.cerrarPaneles();
  }

  @HostListener('document:keydown', ['$event'])
  tecladoPanel(event: KeyboardEvent): void {
    if (!this.panelAbierto()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.cerrarPaneles(true);
      return;
    }
    if (event.key !== 'Tab') return;
    const panel = this.element.nativeElement.querySelector<HTMLElement>(
      '.home-menu, .mega-panel, #buscador-global, .favoritos-panel, .navegacion-movil',
    );
    const items = [
      ...(panel?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input, summary') ??
        []),
    ].filter((e) => e.getClientRects().length);
    if (!items.length) return;
    const first = items[0],
      last = items[items.length - 1];
    if (
      !items.includes(document.activeElement as HTMLElement) ||
      (!event.shiftKey && document.activeElement === last)
    ) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  }

  panelAbierto(): boolean {
    return (
      this.menuAbierto() ||
      !!this.megaMenuAbierto() ||
      this.busquedaAbierta() ||
      this.favoritosAbiertos()
    );
  }
  cerrarPaneles(restaurarFoco = false): void {
    this.pendingPanelFocus?.destroy();
    this.pendingPanelFocus = null;
    this.menuAbierto.set(false);
    this.megaMenuAbierto.set('');
    this.busquedaAbierta.set(false);
    this.favoritosAbiertos.set(false);
    if (restaurarFoco) this.panelTrigger?.focus();
  }
  private enfocarPanel(event?: Event): void {
    this.panelTrigger = (event?.currentTarget as HTMLElement) ?? null;
    this.pendingPanelFocus?.destroy();
    this.pendingPanelFocus = afterNextRender({
      mixedReadWrite: () => {
        this.pendingPanelFocus = null;
        if (!this.panelAbierto()) return;
        const panel = this.element.nativeElement.querySelector<HTMLElement>(
          '.home-menu, .mega-panel, #buscador-global, .favoritos-panel, .navegacion-movil',
        );
        const target = this.busquedaAbierta()
          ? panel?.querySelector<HTMLElement>('#buscar-producto')
          : panel?.querySelector<HTMLElement>('input') ??
            panel?.querySelector<HTMLElement>('button, a, summary');
        target?.focus();
      },
    }, { injector: this.injector });
  }
  toggleMenuCliente(event: Event): void {
    const abrir = !this.menuAbierto();
    this.cerrarPaneles();
    this.menuAbierto.set(abrir);
    if (abrir) {
      const url = this.router.parseUrl(this.rutaActual());
      const segmento = url.root.children['primary']?.segments ?? [];
      const categoriaRuta = CATEGORIAS_CATALOGO.find(
        (c) => c.nombre.toLowerCase() === segmento[0]?.path.toLowerCase() ||
          c.nombre.toLowerCase() === String(url.queryParams['categoria'] ?? '').toLowerCase(),
      )?.nombre;
      const categoriaProducto = segmento[0]?.path === 'producto'
        ? this.catalogoGestion.publicados().find((p) => p.id === Number(segmento[1]?.path))?.categoria
        : undefined;
      this.categoriaMenu.set(categoriaRuta ?? categoriaProducto ?? this.categoriaMenu());
      this.enfocarPanel(event);
    }
  }
  abrirBusquedaDesdeMenu(event: Event): void {
    // Este botón desaparece al cerrar el menú; no debe disparar el cierre exterior.
    event.stopPropagation();
    this.cerrarPaneles();
    this.busquedaAbierta.set(true);
    this.enfocarPanel(event);
    // Al cerrar con Escape, devolver el foco a un botón que siga en el DOM.
    this.panelTrigger = this.element.nativeElement.querySelector<HTMLElement>(
      '.home-nav-button[aria-controls="buscador-global"]',
    );
  }
  toggleBusqueda(event: Event): void {
    const abrir = !this.busquedaAbierta();
    this.cerrarPaneles();
    this.busquedaAbierta.set(abrir);
    if (abrir) this.enfocarPanel(event);
  }
  toggleFavoritos(event: Event): void {
    const abrir = !this.favoritosAbiertos();
    this.cerrarPaneles();
    this.favoritosAbiertos.set(abrir);
    if (abrir) this.enfocarPanel(event);
  }

  get megaCategorias() { return this.catalogoGestion.categorias().map((c) => ({
    ...c,
    editorial: CATEGORY_CAMPAIGNS[c.nombre],
    opciones: [
      { id: '', nombre: 'Ver todo' },
      ...c.subcategorias.filter((s) =>
        this.catalogoGestion.publicados().some((p) => p.categoria === c.nombre && p.subcategoria === s.id),
      ),
    ],
  })); }

  readonly menuCategoriaActiva = computed(() =>
    this.megaCategorias.find((c) => c.nombre === this.categoriaMenu()) ?? this.megaCategorias[0]!,
  );
  readonly menuDestacados = computed(() => {
    const categoria = this.categoriaMenu();
    const opciones: { id: ColeccionEditorialId; label: string }[] = [
      { id: 'new-in', label: 'NEW IN' },
      { id: 'winter-edit', label: 'Winter Edit' },
      { id: 'essential', label: 'Essential' },
      { id: 'denim', label: 'Denim' },
      { id: 'must-have', label: 'Must Have' },
    ];
    return opciones.filter((opcion) =>
      productosColeccion(opcion.id, this.catalogoGestion.publicados()).some((p) => p.categoria === categoria),
    );
  });
  readonly menuEditorial = computed(() => ({
    Mujer: { titulo: 'HER STYLE', descripcion: 'Encuentra tu próxima obsesión.' },
    Hombre: { titulo: 'HIS EDIT', descripcion: 'Estilo sin esfuerzo.' },
    Infantil: { titulo: 'MINI CLUB', descripcion: 'Pequeños looks, grandes aventuras.' },
  })[this.categoriaMenu()]);

  terminoBusqueda = '';

  actualizarBusqueda(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.terminoBusqueda = input.value;
  }

  buscar(event: Event): void {
    event.preventDefault();

    const q = this.terminoBusqueda.trim();

    void this.router.navigate(['/catalogo'], {
      queryParams: q ? { q } : {},
    });

    this.busquedaAbierta.set(false);
    this.menuAbierto.set(false);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }

  toggleMegaMenu(categoria: string, event?: Event): void {
    const siguiente = this.megaMenuAbierto() === categoria ? '' : categoria;
    this.cerrarPaneles();
    this.megaMenuAbierto.set(siguiente);
    if (siguiente) this.enfocarPanel(event);
  }

  cerrarMegaMenu(): void {
    this.megaMenuAbierto.set('');
  }

  parametrosCatalogo(categoria: string, subcategoria: string): Record<string, string> {
    return subcategoria ? { categoria, subcategoria } : { categoria };
  }
}
