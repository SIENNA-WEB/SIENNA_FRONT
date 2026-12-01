import { TestBed } from '@angular/core/testing';
import { ImagenEditorial } from './imagen-editorial';
import { HOME_CAMPAIGNS } from '../../data/home-editorial';

describe('ImagenEditorial: recursos definitivos y provisionales', () => {
  it('usa el encuadre móvil y cae al archivo de escritorio sin cambiar su descripción editorial', () => {
    const fixture = TestBed.createComponent(ImagenEditorial);
    fixture.componentRef.setInput('image', HOME_CAMPAIGNS[0].hero);
    fixture.componentInstance.mobile.set(true);
    expect(fixture.componentInstance.src()).toBe('/imagenes/home/hero-otono-invierno-mobile.webp');
    expect(fixture.componentInstance.position()).toBe('0% 0%');
    fixture.componentInstance.onError();
    expect(fixture.componentInstance.src()).toBe('/imagenes/home/hero-otono-invierno.webp');
    expect(fixture.componentInstance.isFallback()).toBe(false);
    expect(fixture.componentInstance.alt()).toBe(HOME_CAMPAIGNS[0].hero.alt);
  });
  it('usa el recurso compatible cuando falta la fotografía definitiva y conserva un alt fiel', () => {
    const fixture = TestBed.createComponent(ImagenEditorial);
    fixture.componentRef.setInput('image', HOME_CAMPAIGNS[0].hero);
    fixture.componentInstance.onError();
    fixture.detectChanges();
    expect(fixture.componentInstance.src()).toBe('/imagenes/productos/blusa-negra.png');
    expect(fixture.componentInstance.alt()).toContain('Blusa negra');
    fixture.componentInstance.onError();
    expect(fixture.componentInstance.src()).toBe('/imagenes/sin-imagen.svg');
  });

  it('vuelve a intentar el recurso definitivo cuando cambia la imagen, sin heredar el error anterior', () => {
    const fixture = TestBed.createComponent(ImagenEditorial);
    fixture.componentRef.setInput('image', HOME_CAMPAIGNS[0].hero);
    fixture.componentInstance.onError();
    fixture.componentRef.setInput('image', HOME_CAMPAIGNS[1].hero);
    expect(fixture.componentInstance.src()).toBe('/imagenes/home/hero-essential.webp');
    expect(fixture.componentInstance.isFallback()).toBe(false);
  });
});
