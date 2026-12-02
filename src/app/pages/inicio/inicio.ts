import { CatalogoGestionDemoService } from '../../services/catalogo-gestion-demo.service';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductoDemo } from '../../data/productos-demo';
import { ProductoCard } from '../../components/producto-card/producto-card';
import { ImagenEditorial } from '../../components/imagen-editorial/imagen-editorial';
import { HOMES_COMERCIALES, HomeId, seleccionHome } from '../../data/homes-comerciales';
import { EditorialEnlace } from '../../components/editorial-enlace/editorial-enlace';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, ProductoCard, ImagenEditorial, EditorialEnlace],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  private readonly catalogoGestion = inject(CatalogoGestionDemoService);
  private readonly route = inject(ActivatedRoute);
  private readonly routeData = toSignal(this.route.data, {
    initialValue: this.route.snapshot.data,
  });
  readonly home = computed(
    () => HOMES_COMERCIALES[(this.routeData()['home'] as HomeId) ?? 'mujer'],
  );
  get campaigns() {
    return this.home().campaigns;
  }
  readonly activeCampaign = signal(0);
  readonly campaign = computed(() => this.campaigns[this.activeCampaign()]);
  readonly provisionalHeroes = signal<Record<string, boolean>>({});
  readonly provisionalCampaign = computed(
    () =>
      !!this.provisionalHeroes()[this.campaign().id] &&
      this.campaign().hero.fallbackTone !== 'dark',
  );
  imagenHeroCargada(id: string, provisional: boolean): void {
    this.provisionalHeroes.update((current) => ({ ...current, [id]: provisional }));
  }
  private readonly productos = computed(() => seleccionHome(this.home(), this.catalogoGestion.publicados()));
  get novedades() {
    return this.productos().novedades;
  }
  get destacados() {
    return this.productos().destacados;
  }
  readonly catalogQuery = computed(() =>
    this.home().categoria ? { categoria: this.home().categoria } : {},
  );
  constructor() {
    effect(() => {
      this.home();
      this.activeCampaign.set(0);
    });
  }
  seleccionarCampania(index: number): void {
    if (index >= 0 && index < this.campaigns.length) this.activeCampaign.set(index);
  }
  navegarCampanias(event: KeyboardEvent): void {
    const last = this.campaigns.length - 1;
    let next = this.activeCampaign();
    if (event.key === 'ArrowRight') next = (next + 1) % this.campaigns.length;
    else if (event.key === 'ArrowLeft') next = (next + last) % this.campaigns.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    this.seleccionarCampania(next);
    (event.currentTarget as HTMLElement)
      .querySelector<HTMLButtonElement>('[data-campaign-index="' + next + '"]')
      ?.focus();
  }
  image(p: ProductoDemo): string {
    return p.imagenes[0]?.src ?? '/imagenes/sin-imagen.svg';
  }
  imageAlt(p: ProductoDemo): string {
    return p.imagenes[0]?.alt ?? 'Fotografía pendiente de ' + p.nombre;
  }
  colors(p: ProductoDemo): string {
    return [...new Set(p.variantes.map((v) => v.color))].join(' · ');
  }
  sizes(p: ProductoDemo): string {
    return p.tallas.join(' / ');
  }
  available(p: ProductoDemo): boolean {
    return p.variantes.some((v) => v.disponible);
  }
}
