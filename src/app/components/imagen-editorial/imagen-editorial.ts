import { Component, computed, HostListener, input, output, signal } from '@angular/core';
import { HomeEditorialImage } from '../../data/home-editorial';

@Component({
  selector: 'app-imagen-editorial',
  template: `<img
    [src]="src()"
    [alt]="alt()"
    [attr.loading]="priority() ? 'eager' : 'lazy'"
    [attr.fetchpriority]="priority() ? 'high' : 'auto'"
    [style.object-position]="position()"
    [attr.data-resource]="image().src"
    (error)="onError()"
    (load)="loaded.emit(isFallback())"
  />`,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #8b7d72;
      }
      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    `,
  ],
})
export class ImagenEditorial {
  readonly image = input.required<HomeEditorialImage>();
  readonly priority = input(false);
  readonly loaded = output<boolean>();
  readonly mobile = signal(typeof window !== 'undefined' && window.innerWidth <= 900);
  @HostListener('window:resize')
  resize(): void {
    this.mobile.set(window.innerWidth <= 900);
  }
  private readonly failed = signal({ key: '', level: 0 });
  private readonly sources = computed(() => [
    ...new Set([
      ...(this.mobile() && this.image().mobileSrc ? [this.image().mobileSrc!] : []),
      this.image().src,
      this.image().fallbackSrc,
      '/imagenes/sin-imagen.svg',
    ]),
  ]);
  private readonly sourceKey = computed(() => this.sources().join('|'));
  readonly src = computed(() => {
    const state = this.failed();
    return this.sources()[state.key === this.sourceKey() ? state.level : 0];
  });
  readonly isFallback = computed(
    () => this.src() !== this.image().src && this.src() !== this.image().mobileSrc,
  );
  readonly position = computed(() =>
    this.mobile()
      ? (this.image().mobilePosition ?? this.image().position ?? 'center')
      : (this.image().position ?? 'center'),
  );
  readonly alt = computed(() => (this.isFallback() ? this.image().fallbackAlt : this.image().alt));
  onError(): void {
    const key = this.sourceKey();
    this.failed.update((state) => ({
      key,
      level: state.key === key ? Math.min(this.sources().length - 1, state.level + 1) : 1,
    }));
  }
}
