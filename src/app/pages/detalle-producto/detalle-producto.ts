import { SUCURSAL_DEMO } from '../../data/sucursal-demo';
import { StyleStudioService } from '../../services/style-studio.service';
import { CatalogoComercialService } from '../../services/catalogo-comercial.service';
import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal } from '@angular/core';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { toSignal } from '@angular/core/rxjs-interop';

import { CompraDemoService } from '../../services/compra-demo.service';
import { ProductoCard } from '../../components/producto-card/producto-card';
import { colorPrenda } from '../../utils/color-producto';
import { FavoritosDemoService } from '../../services/favoritos-demo.service';

@Component({
  selector: 'app-detalle-producto',
  imports: [CurrencyPipe, RouterLink, ProductoCard],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.scss',
})
export class DetalleProducto {
  readonly sucursalDemo = SUCURSAL_DEMO;
  readonly catalogoGestion = inject(CatalogoComercialService);
  readonly colorPrenda = colorPrenda;
  private readonly studio=inject(StyleStudioService);

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly compra = inject(CompraDemoService);
  private readonly favoritos = inject(FavoritosDemoService);

  private readonly parametros = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly producto = computed(() => {
    const id = Number(this.parametros().get('id'));

    return this.catalogoGestion.publicados().find((p) => p.id === id);
  });

  constructor(){effect(()=>{const p=this.producto();if(p?.demo)this.studio.registrarVista(p.id);});}
  readonly complementos=computed(()=>{const p=this.producto();return p?.demo?this.studio.complementos(p,this.colorSeleccionado()||p.color):[];});

  readonly colores = computed(() => [
    ...new Set(this.producto()?.variantes.map((v) => v.color) ?? []),
  ]);

  readonly tallas = computed(() => [
    ...new Set(this.producto()?.variantes.map((v) => v.talla) ?? []),
  ]);

  readonly colorSeleccionado = linkedSignal<{ id: number | undefined; colores: string[] }, string>({
    source: () => ({ id: this.producto()?.id, colores: this.colores() }),
    computation: (actual, anterior) => actual.colores.length === 1
      ? actual.colores[0]
      : anterior?.source.id === actual.id && actual.colores.includes(anterior?.value ?? '')
        ? anterior?.value ?? '' : '',
  });
  // Restablecer la selección cuando se navega a otra prenda sin recrear el componente.
  readonly tallaSeleccionada = linkedSignal(() => { this.parametros(); return ''; });
  readonly cantidad = linkedSignal(() => { this.parametros(); return 1; });
  readonly mensaje = linkedSignal(() => { this.parametros(); return ''; });
  readonly favorito = computed(() => !!this.producto()?.demo && this.favoritos.contiene(this.producto()?.id ?? -1));

  // GALERÍA

  readonly indiceImagen = linkedSignal(() => { this.parametros(); return 0; });

  readonly imagenesVisibles = computed(() => {
    const producto = this.producto();

    if (!producto) {
      return [];
    }

    const color = this.colorSeleccionado() || producto.color;

    const fotos = producto.imagenes.filter((imagen) => imagen.color === color);
    return (['frontal', 'posterior', 'detalle'] as const).flatMap((vista) => {
      const imagen =
        fotos.find((i) => i.vista === vista) ??
        (vista === 'frontal' ? fotos.find((i) => !i.vista) : undefined);
      if (!imagen?.src || imagen.src === '/imagenes/sin-imagen.svg') return [];
      return [{
        vista,
        nombre: vista === 'frontal' ? 'Frontal' : vista === 'posterior' ? 'Posterior' : 'Detalle',
        src: imagen.src,
        alt: imagen.alt || `${producto.nombre} en ${color}, vista ${vista}`,
      }];
    });
  });

  readonly imagenActiva = computed(() => {
    const imagenes = this.imagenesVisibles();

    return imagenes[this.indiceImagen()] ?? imagenes[0];
  });

  seleccionarImagen(indice: number): void {
    if (indice >= 0 && indice < this.imagenesVisibles().length) {
      this.indiceImagen.set(indice);
    }
  }

  // VARIANTES

  readonly variante = computed(() =>
    this.producto()?.variantes.find(
      (v) => v.color === this.colorSeleccionado() && v.talla === this.tallaSeleccionada(),
    ),
  );

  readonly existencia = computed(() => this.variante()?.stock ?? 0);
  readonly relacionados = computed(() => {
    const producto = this.producto();
    return producto
      ? this.catalogoGestion.publicados().filter((p) => p.id !== producto.id && p.categoria === producto.categoria && !this.complementos().some(c=>c.id===p.id))
          .sort(
            (a, b) =>
              Number(b.subcategoria === producto.subcategoria) -
              Number(a.subcategoria === producto.subcategoria),
          )
          .slice(0, 4)
      : [];
  });
  tallaExiste(talla: string): boolean {
    return (
      this.producto()?.variantes.some(
        (v) => v.talla === talla && v.color === this.colorSeleccionado(),
      ) ?? false
    );
  }

  readonly puedeAgregar = computed(
    () =>
      !!this.producto()?.demo && !!this.variante() &&
      this.existencia() > 0 &&
      this.cantidad() >= 1 &&
      this.cantidad() <= this.existencia(),
  );

  seleccionarColor(color: string): void {
    this.colorSeleccionado.set(color);
    this.indiceImagen.set(0);
    this.cantidad.set(1);
    this.mensaje.set('');
  }

  seleccionarTalla(talla: string): void {
    this.tallaSeleccionada.set(talla);
    this.cantidad.set(1);
    this.mensaje.set('');
  }

  cambiarCantidad(cambio: number): void {
    const nuevaCantidad = this.cantidad() + cambio;

    if (nuevaCantidad >= 1 && nuevaCantidad <= this.existencia()) {
      this.cantidad.set(nuevaCantidad);
    }

    this.mensaje.set('');
  }

  toggleFavorito(): void {
    const id = this.producto()?.id;
    if (id && this.producto()?.demo) this.favoritos.toggle(id);
  }

  // AGREGAR AL CARRITO

  simularAgregado(): void {
    const producto = this.producto();

    if (!producto || !this.puedeAgregar()) {
      return;
    }

    const error = this.compra.agregarProducto(
      producto,
      this.colorSeleccionado(),
      this.tallaSeleccionada(),
      this.cantidad(),
    );

    if (error) {
      this.mensaje.set(error);
      return;
    }

    void this.router.navigate(['/carrito']);
  }
}
