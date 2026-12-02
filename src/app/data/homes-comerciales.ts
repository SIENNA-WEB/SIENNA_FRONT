import { CategoriaProducto, SubcategoriaProducto } from './catalogo-taxonomia';
import {
  HomeCampaign,
  HomeCatalogQuery,
  HomeEditorialImage,
  HomeTile,
} from './home-editorial';
import { PRODUCTOS_DEMO } from './productos-demo';

export type HomeId = 'mujer' | 'hombre' | 'infantil';
export interface HomeComercial {
  id: HomeId;
  ruta: string;
  identidad: string;
  categoria: CategoriaProducto;
  campaigns: HomeCampaign[];
  banners: HomeTile[];
}
export const NAVEGACION_HOMES = [
  { nombre: 'Mujer', ruta: '/mujer', id: 'mujer' },
  { nombre: 'Hombre', ruta: '/hombre', id: 'hombre' },
  { nombre: 'Infantil', ruta: '/infantil', id: 'infantil' },
] as const;

/** Cada espacio definitivo tiene archivo propio; los anticipos se declaran aparte. */
function imagen(home: HomeId, archivo: string, alt: string): HomeEditorialImage {
  // Solo anticipos editoriales: nunca se consideran recursos finales ni imágenes de SKU.
  const previews: Record<string, string> = {
    'mujer/hero-girls-night': 'mujer',
    'mujer/hero-everyday-looks': 'mujer',
    'mujer/hero-cozy-club': 'mujer',
    'hombre/hero-urban-club': 'hombre',
    'hombre/hero-daily-essentials': 'hombre',
    'hombre/hero-denim-mood': 'mosaico-denim-hombre',
    'infantil/hero-little-moments': 'infantil',
    'infantil/hero-mini-essentials': 'infantil',
    'infantil/hero-play-all-day': 'infantil',
    'mujer/banner-tops-edit': 'mosaico-punto',
    'mujer/banner-pants-club': 'mosaico-pantalones',
    'hombre/banner-street-mood': 'mosaico-sudaderas',
    'hombre/banner-smart-casual': 'mosaico-pantalones-hombre',
  };
  const mosaicPreviews: Record<string, string> = {
    'mujer/tops': 'mosaico-tops',
    'mujer/camisas': 'mosaico-camisas-mujer',
    'mujer/faldas': 'mosaico-faldas',
    'mujer/pantalones': 'mosaico-pantalones',
    'hombre/playeras': 'mosaico-playeras',
    'hombre/camisas': 'mosaico-camisas-hombre',
    'hombre/jeans': 'mosaico-denim-hombre',
    'infantil/jeans': 'mosaico-denim-infantil',
  };
  // Si el hero ya usa el mismo anticipo, ese mosaico conserva su placeholder independiente.
  const preview =
    previews[`${home}/${archivo}`] ??
    (archivo.startsWith('mosaico-') && !archivo.includes('denim-')
      ? mosaicPreviews[`${home}/${archivo.split('-').at(-1)}`]
      : undefined);
  // Recursos revisados de EVERYDAY LOOKS: nombres versionados para evitar caché antigua.
  const recurso = home === 'mujer' && (archivo === 'hero-everyday-looks' || archivo.startsWith('mosaico-everyday-looks-'))
    ? `${archivo}-v2`
    : archivo;
  return {
    src: `/imagenes/home/${home}/${recurso}.webp`,
    mobileSrc: `/imagenes/home/${home}/${recurso}-mobile.webp`,
    alt,
    fallbackSrc: preview ? `/imagenes/home/${preview}.webp` : '/imagenes/sin-imagen.svg',
    fallbackAlt: preview
      ? `Anticipo editorial provisional de ${home}: ${preview.replaceAll('-', ' ')}`
      : `Fotografía pendiente: ${alt}`,
    fallbackTone:
      preview &&
      ![
        'mosaico-punto',
        'mosaico-pantalones-hombre',
        'mosaico-camisas-hombre',
        'mosaico-camisas-mujer',
        'mosaico-tops',
      ].includes(preview)
        ? 'dark'
        : 'light',
    position: '50% 0%',
    mobilePosition: '50% 0%',
  };
}
type EntradaMosaico = readonly [string, SubcategoriaProducto | null, string];
function mosaicos(
  home: HomeId,
  categoria: CategoriaProducto,
  campaign: string,
  entries: readonly EntradaMosaico[],
): HomeTile[] {
  return entries.map(([titulo, subcategoria, archivo]) => ({
    titulo,
    imagen: imagen(
      home,
      `mosaico-${campaign}-${archivo}`,
      `${titulo} · ${categoria} · ${campaign}`,
    ),
    query: subcategoria ? { categoria, subcategoria } : { categoria },
    pendiente: subcategoria
      ? undefined
      : `${titulo}: selección pendiente de incorporación al catálogo.`,
    cta: subcategoria ? 'SHOP NOW' : 'Próximamente',
  }));
}
function banner(
  home: HomeId,
  titulo: string,
  subtitulo: string,
  archivo: string,
  query: HomeCatalogQuery,
): HomeTile {
  return {
    titulo,
    subtitulo,
    imagen: imagen(home, `banner-${archivo}`, `${titulo} · Home ${home}`),
    query,
    cta: 'EXPLORE NOW',
  };
}
function campania(
  home: HomeId,
  categoria: CategoriaProducto,
  id: string,
  titulo: string,
  subtitulo: string,
  query: HomeCatalogQuery,
  entries: readonly EntradaMosaico[],
): HomeCampaign {
  return {
    id,
    titulo,
    subtitulo,
    etiqueta: titulo,
    cta: 'SHOP NOW',
    query: { ...query, categoria },
    hero: imagen(home, `hero-${id}`, `${titulo} · ${categoria}`),
    mosaicos: mosaicos(home, categoria, id, entries),
    pendiente: query.coleccion === 'denim' ? 'Selección en preparación.' : undefined,
  };
}
const mujerInicial: EntradaMosaico[] = [
  ['Vestidos', 'vestidos', 'vestidos'],
  ['Tops', 'tops', 'tops'],
  ['Faldas', 'faldas', 'faldas'],
  ['Blazers', null, 'blazers'],
];
const hombreInicial: EntradaMosaico[] = [
  ['Playeras', 'playeras', 'playeras'],
  ['Camisas', 'camisas', 'camisas'],
  ['Jeans', null, 'jeans'],
  ['Chaquetas', null, 'chaquetas'],
];
const infantilInicial: EntradaMosaico[] = [
  ['Conjuntos', 'conjuntos', 'conjuntos'],
  ['Camisetas', 'playeras', 'camisetas'],
  ['Jeans', null, 'jeans'],
  ['Vestidos', 'vestidos', 'vestidos'],
];

export const HOMES_COMERCIALES: Record<HomeId, HomeComercial> = {
  mujer: {
    id: 'mujer',
    ruta: '/mujer',
    identidad: 'HER STYLE',
    categoria: 'Mujer',
    campaigns: [
      campania(
        'mujer',
        'Mujer',
        'girls-night',
        'GIRLS NIGHT',
        'Brilla en cualquier ocasión.',
        { subcategoria: 'vestidos' },
        [
          ...mujerInicial.slice(0, 3),
          ['Camisas', 'camisas', 'camisas'],
        ],
      ),
      campania(
        'mujer',
        'Mujer',
        'everyday-looks',
        'EVERYDAY LOOKS',
        'Tu estilo, todos los días.',
        { coleccion: 'essential' },
        [
          ['Blusas', 'blusas', 'blusas'],
          ['Camisas', 'camisas', 'camisas'],
          ['Tops', 'tops', 'tops'],
          ['Pantalones', 'pantalones', 'pantalones'],
        ],
      ),
      campania(
        'mujer',
        'Mujer',
        'cozy-club',
        'COZY CLUB',
        'Comodidad que se siente, estilo que se nota.',
        { subcategoria: 'punto' },
        [
          ['Pantalones', 'pantalones', 'pantalones'],
          ['Prendas de punto', 'punto', 'punto'],
          ['Tops', 'tops', 'tops'],
          ['Camisas', 'camisas', 'camisas'],
        ],
      ),
    ],
    banners: [
      banner('mujer', 'TOPS EDIT', 'Tu estilo comienza aquí.', 'tops-edit', {
        categoria: 'Mujer',
        subcategoria: 'tops',
      }),
      banner('mujer', 'PANTS CLUB', 'Encuentra tu próximo look.', 'pants-club', {
        categoria: 'Mujer',
        subcategoria: 'pantalones',
      }),
    ],
  },
  hombre: {
    id: 'hombre',
    ruta: '/hombre',
    identidad: 'HIS EDIT',
    categoria: 'Hombre',
    campaigns: [
      campania(
        'hombre',
        'Hombre',
        'urban-club',
        'URBAN CLUB',
        'Estilo sin esfuerzo.',
        { coleccion: 'winter-edit' },
        hombreInicial,
      ),
      campania(
        'hombre',
        'Hombre',
        'daily-essentials',
        'DAILY ESSENTIALS',
        'Ready for every day.',
        { coleccion: 'essential' },
        [
          ['Playeras', 'playeras', 'playeras'],
          ['Polos', 'polos', 'polos'],
          ['Bermudas', 'bermudas', 'bermudas'],
          ['Camisas', 'camisas', 'camisas'],
        ],
      ),
      campania(
        'hombre',
        'Hombre',
        'denim-mood',
        'DENIM MOOD',
        'Tu estilo, tus reglas.',
        { coleccion: 'denim' },
        hombreInicial,
      ),
    ],
    banners: [
      banner('hombre', 'STREET MOOD', 'Tu ciudad. Tu estilo.', 'street-mood', {
        categoria: 'Hombre',
        subcategoria: 'sobrecamisas',
      }),
      banner('hombre', 'SMART CASUAL', 'Estilo para todos tus planes.', 'smart-casual', {
        categoria: 'Hombre',
        subcategoria: 'camisas',
      }),
    ],
  },
  infantil: {
    id: 'infantil',
    ruta: '/infantil',
    identidad: 'MINI CLUB',
    categoria: 'Infantil',
    campaigns: [
      campania(
        'infantil',
        'Infantil',
        'little-moments',
        'LITTLE MOMENTS',
        'Pequeños looks, grandes aventuras.',
        {},
        infantilInicial,
      ),
      campania(
        'infantil',
        'Infantil',
        'mini-essentials',
        'MINI ESSENTIALS',
        'Comodidad para cada día.',
        { coleccion: 'essential' },
        [
          ['Conjuntos', 'conjuntos', 'conjuntos'],
          ['Camisetas', 'playeras', 'camisetas'],
          ['Sudaderas', 'sudaderas', 'sudaderas'],
          ['Pantalones', 'pantalones', 'pantalones'],
        ],
      ),
      campania(
        'infantil',
        'Infantil',
        'play-all-day',
        'PLAY ALL DAY',
        'Listos para nuevas aventuras.',
        { subcategoria: 'sudaderas' },
        infantilInicial,
      ),
    ],
    banners: [
      banner('infantil', 'COMFY DAYS', 'Comodidad para explorar.', 'comfy-days', {
        categoria: 'Infantil',
        subcategoria: 'conjuntos',
      }),
      banner('infantil', 'MINI PARTY', 'Pequeños looks para celebrar.', 'mini-party', {
        categoria: 'Infantil',
        subcategoria: 'vestidos',
      }),
    ],
  },
};

/** Selección editorial local, sin fechas, ventas ni popularidad inventadas. */
export function seleccionHome(home: HomeComercial, productos = PRODUCTOS_DEMO) {
  const pool = productos.filter((p) => p.categoria === home.categoria);
  return { novedades: pool.slice(0, 4), destacados: pool.slice(4, 12) };
}
