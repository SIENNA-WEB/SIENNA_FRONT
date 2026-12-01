import { CategoriaProducto, SubcategoriaProducto } from './catalogo-taxonomia';
import { ColeccionEditorialId } from './colecciones-editoriales';

export interface HomeCatalogQuery {
  categoria?: CategoriaProducto;
  subcategoria?: SubcategoriaProducto;
  coleccion?: ColeccionEditorialId;
}
export interface HomeEditorialImage {
  src: string;
  alt: string;
  fallbackSrc: string;
  fallbackAlt: string;
  position?: string;
  mobileSrc?: string;
  mobilePosition?: string;
  fallbackTone?: 'light' | 'dark';
}
export interface HomeTile {
  titulo: string;
  subtitulo?: string;
  imagen: HomeEditorialImage;
  query: HomeCatalogQuery;
  ruta?: string;
  cta?: string;
  pendiente?: string;
}
export interface HomeCampaign {
  id: string;
  etiqueta: string;
  titulo: string;
  subtitulo: string;
  cta: string;
  query: HomeCatalogQuery;
  hero: HomeEditorialImage;
  mosaicos: HomeTile[];
  pendiente?: string;
}

const photo = (
  archivo: string,
  alt: string,
  provisional?: string,
  fallbackAlt?: string,
): HomeEditorialImage => ({
  src: '/imagenes/home/' + archivo + '.webp',
  alt,
  fallbackSrc: provisional
    ? '/imagenes/productos/' + provisional + '.png'
    : '/imagenes/sin-imagen.svg',
  fallbackAlt: fallbackAlt ?? 'Fotografía editorial en preparación',
  position: '50% 0%',
  mobileSrc:
    archivo.startsWith('hero-') || ['mujer', 'hombre', 'infantil'].includes(archivo)
      ? '/imagenes/home/' + archivo + '-mobile.webp'
      : undefined,
  mobilePosition: archivo === 'hero-otono-invierno' ? '0% 0%' : '50% 0%',
});

// Las etiquetas reflejan prendas existentes. Las diferencias con la campaña
// propuesta están documentadas; no se presenta lino o algodón como denim.
export const HOME_CAMPAIGNS: HomeCampaign[] = [
  {
    id: 'otono-invierno',
    etiqueta: 'WINTER EDIT',
    titulo: 'THE WINTER EDIT',
    subtitulo: 'Viste tus mejores momentos.',
    cta: 'SHOP NOW',
    query: { coleccion: 'winter-edit' },
    hero: photo(
      'hero-otono-invierno',
      'Editorial de la campaña Otoño–Invierno SIENNA',
      'blusa-negra',
      'Blusa negra de SIENNA, imagen provisional de campaña',
    ),
    mosaicos: [
      {
        titulo: 'HER STYLE',
        subtitulo: 'Mujer',
        query: { categoria: 'Mujer' },
        imagen: photo(
          'mujer',
          'Editorial de la colección Mujer SIENNA',
          'blusa-negra',
          'Blusa negra de Mujer SIENNA',
        ),
      },
      {
        titulo: 'HIS EDIT',
        subtitulo: 'Hombre',
        query: { categoria: 'Hombre' },
        imagen: photo(
          'hombre',
          'Editorial de la colección Hombre SIENNA',
          'camisa-blanca',
          'Camisa blanca de Hombre SIENNA',
        ),
      },
      {
        titulo: 'MINI CLUB',
        subtitulo: 'Infantil',
        query: { categoria: 'Infantil' },
        imagen: photo(
          'infantil',
          'Editorial de la colección Infantil SIENNA',
          'conjunto-azul',
          'Conjunto azul de Infantil SIENNA',
        ),
      },
      {
        titulo: 'NEW IN',
        subtitulo: 'Novedades',
        query: { coleccion: 'new-in' },
        imagen: {
          ...photo('mosaico-new-in', 'Novedades de SIENNA'),
          fallbackSrc: '/imagenes/home/hero-otono-invierno.webp',
          fallbackAlt: 'Editorial de invierno de SIENNA',
        },
      },
    ],
  },
  {
    id: 'essential',
    etiqueta: 'ESSENTIAL',
    titulo: 'BACK TO BASICS',
    subtitulo: 'Los esenciales que nunca pasan de moda.',
    cta: 'SHOP THE LOOK',
    query: { coleccion: 'essential' },
    hero: photo(
      'hero-essential',
      'Editorial de la campaña Essential SIENNA',
      'camisa-blanca',
      'Camisa blanca de SIENNA, imagen provisional de campaña',
    ),
    mosaicos: [
      {
        titulo: 'Playeras',
        query: { categoria: 'Hombre', subcategoria: 'playeras' },
        imagen: photo('mosaico-playeras', 'Playeras SIENNA'),
      },
      {
        titulo: 'Camisas',
        query: { categoria: 'Hombre', subcategoria: 'camisas' },
        imagen: photo(
          'mosaico-camisas-hombre',
          'Camisas de Hombre SIENNA',
          'camisa-blanca',
          'Camisa blanca de SIENNA',
        ),
      },
      {
        titulo: 'Tops',
        query: { categoria: 'Mujer', subcategoria: 'tops' },
        imagen: photo('mosaico-tops', 'Tops SIENNA'),
      },
      {
        titulo: 'Pantalones',
        query: { categoria: 'Hombre', subcategoria: 'pantalones' },
        imagen: photo('mosaico-pantalones-hombre', 'Pantalones de Hombre SIENNA'),
      },
    ],
  },
  {
    id: 'denim',
    etiqueta: 'DENIM',
    titulo: 'DENIM DAYS',
    subtitulo: 'Tu actitud. Tus jeans. Tus reglas.',
    cta: 'EXPLORE NOW',
    query: { coleccion: 'denim' },
    hero: photo('hero-denim', 'Editorial de la campaña Denim SIENNA'),
    mosaicos: [
      {
        titulo: 'Mujer',
        query: { categoria: 'Mujer' },
        imagen: photo('mosaico-denim-mujer', 'Editorial Mujer'),
      },
      {
        titulo: 'Hombre',
        query: { categoria: 'Hombre' },
        imagen: photo('mosaico-denim-hombre', 'Editorial Hombre'),
      },
      {
        titulo: 'Infantil',
        query: { categoria: 'Infantil' },
        imagen: photo('mosaico-denim-infantil', 'Editorial Infantil'),
      },
      {
        titulo: 'Faldas',
        query: { categoria: 'Mujer', subcategoria: 'faldas' },
        imagen: photo('mosaico-faldas', 'Faldas de Mujer SIENNA'),
      },
    ],
  },
];

export const HOME_CATEGORIES: HomeTile[] = [
  {
    titulo: 'Mujer',
    query: { categoria: 'Mujer' },
    imagen: photo(
      'mujer',
      'Editorial de la colección Mujer SIENNA',
      'blusa-negra',
      'Blusa negra de la colección Mujer SIENNA',
    ),
  },
  {
    titulo: 'Hombre',
    query: { categoria: 'Hombre' },
    imagen: photo(
      'hombre',
      'Editorial de la colección Hombre SIENNA',
      'camisa-blanca',
      'Camisa blanca de la colección Hombre SIENNA',
    ),
  },
  {
    titulo: 'Infantil',
    query: { categoria: 'Infantil' },
    imagen: photo(
      'infantil',
      'Editorial de la colección Infantil SIENNA',
      'conjunto-azul',
      'Conjunto azul de la colección Infantil SIENNA',
    ),
  },
];

export const CATEGORY_CAMPAIGNS = {
  Mujer: {
    titulo: 'HER STYLE',
    subtitulo: 'Encuentra tu próxima obsesión.',
    imagen: HOME_CATEGORIES[0].imagen,
  },
  Hombre: {
    titulo: 'HIS EDIT',
    subtitulo: 'Estilo sin esfuerzo.',
    imagen: HOME_CATEGORIES[1].imagen,
  },
  Infantil: {
    titulo: 'MINI CLUB',
    subtitulo: 'Pequeños looks, grandes aventuras.',
    imagen: HOME_CATEGORIES[2].imagen,
  },
};

// Rutas documentadas que se conservan preparadas para fotografía de subcategorías.
export const WINTER_SUBCATEGORY_RESOURCES = [
  photo('mosaico-punto', 'Prendas de punto SIENNA'),
  photo('mosaico-camisas-mujer', 'Camisas de Mujer SIENNA'),
  photo('mosaico-pantalones', 'Pantalones SIENNA'),
  photo('mosaico-sudaderas', 'Sudaderas de Hombre SIENNA'),
];
