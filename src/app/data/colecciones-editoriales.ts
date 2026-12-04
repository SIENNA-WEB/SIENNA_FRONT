import { PRODUCTOS_DEMO } from './productos-demo';

export type ColeccionEditorialId =
  'winter-edit' | 'essential' | 'denim' | 'new-in' | 'must-have' | 'trending';
export interface ColeccionEditorial {
  id: ColeccionEditorialId;
  titulo: string;
  descripcion: string;
  productoIds: readonly number[];
}

/** Selecciones editoriales locales sobre productos demo existentes.
 * No son descuentos, estadísticas de ventas ni IDs o filtros nuevos de API.
 */
export const COLECCIONES_EDITORIALES: Record<ColeccionEditorialId, ColeccionEditorial> = {
  'winter-edit': {
    id: 'winter-edit',
    titulo: 'THE WINTER EDIT',
    descripcion: 'Viste tus mejores momentos.',
    productoIds: [11, 15, 17, 21],
  },
  essential: {
    id: 'essential',
    titulo: 'BACK TO BASICS',
    descripcion: 'Los esenciales que nunca pasan de moda.',
    productoIds: [2, 4, 5, 6, 8, 10, 13, 14, 16, 20, 23],
  },
  // No hay jeans o tejido denim confirmados. No se sustituyen por pantalones de lino.
  denim: {
    id: 'denim',
    titulo: 'DENIM DAYS',
    descripcion: 'Tu actitud. Tus jeans. Tus reglas.',
    productoIds: [],
  },
  'new-in': {
    id: 'new-in',
    titulo: 'NEW IN',
    descripcion: 'Novedades de la selección demo SIENNA.',
    productoIds: [1, 2, 3, 4],
  },
  'must-have': {
    id: 'must-have',
    titulo: 'MUST HAVE',
    descripcion: 'Productos destacados por SIENNA.',
    productoIds: [5, 6, 7, 8, 9, 10, 11, 12],
  },
  trending: {
    id: 'trending',
    titulo: 'TRENDING NOW',
    descripcion: 'Una selección editorial para tu temporada.',
    productoIds: [15, 17, 19, 21],
  },
};

export function productosColeccion(id: ColeccionEditorialId, productos = PRODUCTOS_DEMO) {
  return COLECCIONES_EDITORIALES[id].productoIds
    .map((productoId) => productos.find((p) => p.id === productoId))
    .filter((p): p is (typeof PRODUCTOS_DEMO)[number] => !!p);
}
