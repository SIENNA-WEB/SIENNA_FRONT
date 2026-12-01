export type CategoriaProducto = 'Mujer' | 'Hombre' | 'Infantil';
export type SubcategoriaProducto =
  | 'vestidos'
  | 'blusas'
  | 'pantalones'
  | 'faldas'
  | 'camisas'
  | 'tops'
  | 'punto'
  | 'shorts'
  | 'playeras'
  | 'sobrecamisas'
  | 'polos'
  | 'sudaderas'
  | 'bermudas'
  | 'conjuntos';

export interface SubcategoriaCatalogo {
  id: SubcategoriaProducto;
  nombre: string;
}
export interface CategoriaCatalogo {
  nombre: CategoriaProducto;
  imagen: string;
  alt: string;
  subcategorias: SubcategoriaCatalogo[];
}

/** Taxonomía local explícita. No son IDs ni filtros adicionales de la API. */
export const CATEGORIAS_CATALOGO: CategoriaCatalogo[] = [
  {
    nombre: 'Mujer',
    imagen: '/imagenes/productos/blusa-negra.png',
    alt: 'Blusa negra de la colección Mujer',
    subcategorias: [
      { id: 'vestidos', nombre: 'Vestidos' },
      { id: 'blusas', nombre: 'Blusas' },
      { id: 'pantalones', nombre: 'Pantalones' },
      { id: 'faldas', nombre: 'Faldas' },
      { id: 'camisas', nombre: 'Camisas' },
      { id: 'tops', nombre: 'Tops' },
      { id: 'punto', nombre: 'Prendas de punto' },
      { id: 'shorts', nombre: 'Shorts' },
    ],
  },
  {
    nombre: 'Hombre',
    imagen: '/imagenes/productos/camisa-blanca.png',
    alt: 'Camisa blanca de la colección Hombre',
    subcategorias: [
      { id: 'camisas', nombre: 'Camisas' },
      { id: 'pantalones', nombre: 'Pantalones' },
      { id: 'playeras', nombre: 'Playeras' },
      { id: 'sobrecamisas', nombre: 'Sobrecamisas' },
      { id: 'polos', nombre: 'Polos' },
      { id: 'sudaderas', nombre: 'Sudaderas' },
      { id: 'bermudas', nombre: 'Bermudas' },
    ],
  },
  {
    nombre: 'Infantil',
    imagen: '/imagenes/productos/conjunto-azul.png',
    alt: 'Conjunto azul de la colección Infantil',
    subcategorias: [
      { id: 'conjuntos', nombre: 'Conjuntos' },
      { id: 'vestidos', nombre: 'Vestidos' },
      { id: 'sudaderas', nombre: 'Sudaderas' },
      { id: 'pantalones', nombre: 'Pantalones' },
      { id: 'playeras', nombre: 'Playeras' },
    ],
  },
];
