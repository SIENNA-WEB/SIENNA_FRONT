
export interface VarianteDemo {
  talla: string;
  color: string;
  stock: number;
}

export interface ImagenProductoDemo {
  src: string;
  alt: string;
  color: string;
}

export interface ProductoDemo {
  id: number;
  nombre: string;
  categoria: 'Mujer' | 'Hombre' | 'Infantil';
  precio: number;
  color: string;
  tallas: string[];
  descripcion: string;
  variantes: VarianteDemo[];
  imagenes: ImagenProductoDemo[];
}

export const PRODUCTOS_DEMO: ProductoDemo[] = [
  {
    id: 1,
    nombre: 'Vestido midi de lino',
    categoria: 'Mujer',
    precio: 1299,
    color: 'Beige',
    tallas: ['CH', 'M', 'G'],
    descripcion: 'Prenda de demostración para el catálogo de SIENNA.',

    variantes: [
      { talla: 'CH', color: 'Beige', stock: 3 },
      { talla: 'M', color: 'Beige', stock: 0 },
      { talla: 'G', color: 'Beige', stock: 2 },
      { talla: 'CH', color: 'Negro', stock: 2 },
      { talla: 'M', color: 'Negro', stock: 4 },
    ],

    imagenes: [
      {
        src: '/imagenes/productos/vestido-beige-1.png',
        alt: 'Vestido midi de lino beige, vista principal',
        color: 'Beige',
      },
      {
        src: '/imagenes/productos/vestido-beige-2.png',
        alt: 'Vestido midi beige, segunda vista',
        color: 'Beige',
      },
      {
        src: '/imagenes/productos/vestido-negro-1.png',
        alt: 'Vestido midi negro',
        color: 'Negro',
      },
    ],
  },

  {
    id: 2,
    nombre: 'Camisa de algodón',
    categoria: 'Hombre',
    precio: 899,
    color: 'Blanco',
    tallas: ['CH', 'M', 'G', 'XG'],
    descripcion: 'Camisa de demostración para el catálogo de SIENNA.',

    variantes: [
      { talla: 'CH', color: 'Blanco', stock: 4 },
      { talla: 'M', color: 'Blanco', stock: 7 },
      { talla: 'G', color: 'Blanco', stock: 3 },
      { talla: 'XG', color: 'Blanco', stock: 0 },
    ],

    imagenes: [
      {
        src: '/imagenes/productos/camisa-blanca.png',
        alt: 'Camisa de algodón blanca',
        color: 'Blanco',
      },
    ],
  },

  {
    id: 3,
    nombre: 'Conjunto casual infantil',
    categoria: 'Infantil',
    precio: 749,
    color: 'Azul',
    tallas: ['4', '6', '8', '10'],
    descripcion: 'Conjunto infantil de demostración para SIENNA.',

    variantes: [
      { talla: '4', color: 'Azul', stock: 2 },
      { talla: '6', color: 'Azul', stock: 4 },
      { talla: '8', color: 'Azul', stock: 0 },
      { talla: '10', color: 'Azul', stock: 2 },
    ],

    imagenes: [
      {
        src: '/imagenes/productos/conjunto-azul.png',
        alt: 'Conjunto infantil azul',
        color: 'Azul',
      },
    ],
  },

  {
    id: 4,
    nombre: 'Blusa de manga larga',
    categoria: 'Mujer',
    precio: 699,
    color: 'Negro',
    tallas: ['CH', 'M', 'G'],
    descripcion: 'Blusa de demostración para el catálogo de SIENNA.',

    variantes: [
      { talla: 'CH', color: 'Negro', stock: 3 },
      { talla: 'M', color: 'Negro', stock: 5 },
      { talla: 'G', color: 'Negro', stock: 0 },
    ],

    imagenes: [
      {
        src: '/imagenes/productos/blusa-negra.png',
        alt: 'Blusa negra de manga larga',
        color: 'Negro',
      },
    ],
  },
];
