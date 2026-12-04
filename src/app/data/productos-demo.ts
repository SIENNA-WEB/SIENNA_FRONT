import type { EtiquetasStyle } from './style-studio';
import type { CategoriaProducto, SubcategoriaProducto } from './catalogo-taxonomia';
export type { CategoriaProducto } from './catalogo-taxonomia';

export interface VarianteDemo {
  id: string;
  backendId?: number;
  sku?: string;
  talla: string;
  color: string;
  stock: number;
  disponible: boolean;
  precio: number;
}

export interface ImagenProductoDemo {
  src: string;
  alt: string;
  color: string;
  vista?: 'frontal' | 'posterior' | 'detalle';
}

export interface ProductoDemo {
  /** IDs demo locales; no representan IDs definitivos del backend. */
  id: number;
  backendId?: number;
  nombre: string;
  categoria: CategoriaProducto;
  subcategoria: SubcategoriaProducto;
  composicion?: string;
  recomendacion?: EtiquetasStyle;
  temporadas?: string[];
  guiaTallas?: string;
  precio: number;
  color: string;
  tallas: string[];
  descripcion: string;
  variantes: VarianteDemo[];
  imagenes: ImagenProductoDemo[];
  demo: boolean;
}

function productoDemo(
  id: number,
  nombre: string,
  categoria: CategoriaProducto,
  subcategoria: SubcategoriaProducto,
  precio: number,
  color: string,
  talla: string,
  imagen?: string,
): ProductoDemo {
  const sizes = talla === 'Única' ? ['Única'] : talla.split('/');
  return {
    id,
    nombre,
    categoria,
    subcategoria,
    precio,
    color,
    tallas: sizes,
    descripcion: 'Prenda de catálogo de demostración. Compra en línea y recoge en sucursal.',
    variantes: sizes.map((size, index) => ({
      id: `demo-${String(id).padStart(2, '0')}-v${index + 1}`,
      talla: size,
      color,
      stock: index === sizes.length - 1 && id % 5 === 0 ? 0 : 3,
      disponible: !(index === sizes.length - 1 && id % 5 === 0),
      precio,
    })),
    imagenes: imagen
      ? [{ src: imagen, alt: `${nombre} color ${color}, vista frontal`, color, vista: 'frontal' }]
      : [],
    demo: true,
  };
}

const base: ProductoDemo[] = [
  {
    id: 1,
    nombre: 'Vestido midi de lino',
    categoria: 'Mujer',
    subcategoria: 'vestidos',
    precio: 1299,
    color: 'Beige',
    tallas: ['CH', 'M', 'G'],
    descripcion: 'Vestido midi de lino para el catálogo de demostración.',
    demo: true,
    variantes: [
      { id: 'demo-01-v1', talla: 'CH', color: 'Beige', stock: 3, disponible: true, precio: 1299 },
      { id: 'demo-01-v2', talla: 'M', color: 'Beige', stock: 0, disponible: false, precio: 1299 },
      { id: 'demo-01-v3', talla: 'G', color: 'Beige', stock: 2, disponible: true, precio: 1299 },
      { id: 'demo-01-v4', talla: 'CH', color: 'Negro', stock: 2, disponible: true, precio: 1299 },
      { id: 'demo-01-v5', talla: 'M', color: 'Negro', stock: 4, disponible: true, precio: 1299 },
    ],
    imagenes: [
      {
        src: '/imagenes/productos/essential/mujer/m01/beige/frontal.webp',
        alt: 'Vestido midi de lino beige, vista frontal',
        color: 'Beige',
        vista: 'frontal',
      },
      {
        src: '/imagenes/productos/essential/mujer/m01/beige/posterior.webp',
        alt: 'Vestido midi de lino beige, vista posterior',
        color: 'Beige',
        vista: 'posterior',
      },
      {
        src: '/imagenes/productos/essential/mujer/m01/beige/detalle.webp',
        alt: 'Vestido midi de lino beige, detalle de tela',
        color: 'Beige',
        vista: 'detalle',
      },
      {
        src: '/imagenes/productos/vestido-negro-1.png',
        alt: 'Vestido midi de lino negro, vista principal',
        color: 'Negro',
        vista: 'frontal',
      },
    ],
  },
  {
    id: 2,
    nombre: 'Camisa de algodón',
    categoria: 'Hombre',
    subcategoria: 'camisas',
    precio: 899,
    color: 'Blanco',
    tallas: ['CH', 'M', 'G', 'XG'],
    descripcion: 'Camisa de algodón de demostración.',
    demo: true,
    variantes: ['CH', 'M', 'G', 'XG'].map((talla, i) => ({
      id: `demo-02-v${i + 1}`,
      talla,
      color: 'Blanco',
      stock: i === 3 ? 0 : 3,
      disponible: i !== 3,
      precio: 899,
    })),
    imagenes: [
      {
        // Referencia visual provisional: composición textil no verificable por fotografía.
        src: '/imagenes/productos/essential/hombre/h03/blanco/frontal.webp',
        alt: 'Camisa blanca, vista frontal',
        color: 'Blanco',
        vista: 'frontal',
      },
    ],
  },
  {
    id: 3,
    nombre: 'Conjunto casual infantil',
    categoria: 'Infantil',
    subcategoria: 'conjuntos',
    precio: 749,
    color: 'Azul',
    tallas: ['4', '6', '8', '10'],
    descripcion: 'Conjunto infantil de demostración.',
    demo: true,
    variantes: ['4', '6', '8', '10'].map((talla, i) => ({
      id: `demo-03-v${i + 1}`,
      talla,
      color: 'Azul',
      stock: i === 2 ? 0 : 3,
      disponible: i !== 2,
      precio: 749,
    })),
    imagenes: [
      {
        src: '/imagenes/productos/conjunto-azul.png',
        alt: 'Conjunto casual infantil azul, vista principal',
        color: 'Azul',
      },
    ],
  },
  {
    id: 4,
    nombre: 'Blusa de manga larga',
    categoria: 'Mujer',
    subcategoria: 'blusas',
    precio: 699,
    color: 'Negro',
    tallas: ['CH', 'M', 'G'],
    descripcion: 'Blusa de manga larga de demostración.',
    demo: true,
    variantes: ['CH', 'M', 'G'].map((talla, i) => ({
      id: `demo-04-v${i + 1}`,
      talla,
      color: 'Negro',
      stock: i === 2 ? 0 : 3,
      disponible: i !== 2,
      precio: 699,
    })),
    imagenes: [
      {
        src: '/imagenes/productos/blusa-negra.png',
        alt: 'Blusa negra de manga larga, vista principal',
        color: 'Negro',
      },
    ],
  },
];

const nombresDemo: Array<
  [string, CategoriaProducto, SubcategoriaProducto, number, string, string, string?]
> = [
  ['Blusa de algodón', 'Mujer', 'blusas', 649, 'Crudo', 'CH/M/G', '/imagenes/productos/mujer/blusa-algodon-crudo/frontal.webp'],
  ['Pantalón recto', 'Mujer', 'pantalones', 999, 'Arena', 'CH/M/G', '/imagenes/productos/mujer/pantalon-recto-arena/frontal.webp'],
  ['Falda midi plisada', 'Mujer', 'faldas', 799, 'Negro', 'CH/M/G', '/imagenes/productos/mujer/falda-midi-plisada-negro/frontal.webp'],
  ['Camisa oversize', 'Mujer', 'camisas', 899, 'Blanco', 'CH/M/G', '/imagenes/productos/mujer/camisa-oversize-blanco/frontal.webp'],
  ['Vestido camisero', 'Mujer', 'vestidos', 1199, 'Azul', 'CH/M/G', '/imagenes/productos/mujer/vestido-camisero-azul/frontal.webp'],
  ['Top de punto', 'Mujer', 'tops', 499, 'Terracota', 'CH/M/G', '/imagenes/productos/mujer/top-de-punto-terracota/frontal.webp'],
  ['Cardigan ligero', 'Mujer', 'punto', 1099, 'Beige', 'CH/M/G', '/imagenes/productos/mujer/cardigan-ligero-beige/frontal.webp'],
  ['Short de lino', 'Mujer', 'shorts', 699, 'Natural', 'CH/M/G', '/imagenes/productos/mujer/short-de-lino-natural/frontal.webp'],
  ['Pantalón chino', 'Hombre', 'pantalones', 1099, 'Caqui', 'CH/M/G/XG', '/imagenes/productos/hombre/pantalon-chino-caqui/frontal.webp'],
  ['Playera de algodón', 'Hombre', 'playeras', 499, 'Blanco', 'CH/M/G/XG', '/imagenes/productos/hombre/playera-de-algodon-blanco/frontal.webp'],
  // Referencia visual provisional para la sobrecamisa olivo.
  ['Sobrecamisa ligera', 'Hombre', 'sobrecamisas', 1299, 'Olivo', 'CH/M/G/XG', '/imagenes/productos/essential/hombre/h04/oliva/frontal.webp'],
  ['Polo de punto', 'Hombre', 'polos', 749, 'Azul', 'CH/M/G/XG', '/imagenes/productos/hombre/polo-de-punto-azul/frontal.webp'],
  ['Sudadera ligera', 'Hombre', 'sudaderas', 999, 'Gris', 'CH/M/G/XG', '/imagenes/productos/hombre/sudadera-ligera-gris/frontal.webp'],
  ['Bermuda de lino', 'Hombre', 'bermudas', 799, 'Arena', 'CH/M/G/XG', '/imagenes/productos/hombre/bermuda-de-lino-arena/frontal.webp'],
  ['Vestido infantil', 'Infantil', 'vestidos', 599, 'Rosa', '4/6/8/10', '/imagenes/productos/infantil/vestido-infantil-rosa/frontal.webp'],
  ['Conjunto de algodón', 'Infantil', 'conjuntos', 799, 'Arena', '4/6/8/10', '/imagenes/productos/infantil/conjunto-de-algodon-arena/frontal.webp'],
  ['Sudadera infantil', 'Infantil', 'sudaderas', 649, 'Azul', '4/6/8/10', '/imagenes/productos/infantil/sudadera-infantil-azul/frontal.webp'],
  ['Pantalón infantil', 'Infantil', 'pantalones', 449, 'Olivo', '4/6/8/10', '/imagenes/productos/infantil/pantalon-infantil-olivo/frontal.webp'],
  ['Playera infantil', 'Infantil', 'playeras', 349, 'Blanco', '4/6/8/10', '/imagenes/productos/infantil/playera-infantil-blanco/frontal.webp'],
  ['Vestido de verano infantil', 'Infantil', 'vestidos', 699, 'Coral', '4/6/8/10', '/imagenes/productos/infantil/vestido-de-verano-infantil-coral/frontal.webp'],
];

export const PRODUCTOS_DEMO: ProductoDemo[] = [
  ...base,
  ...nombresDemo.map(([nombre, categoria, subcategoria, precio, color, tallas, imagen], index) =>
    productoDemo(index + 5, nombre, categoria, subcategoria, precio, color, tallas, imagen),
  ),
];
