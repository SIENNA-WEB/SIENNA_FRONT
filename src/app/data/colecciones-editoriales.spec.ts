import { COLECCIONES_EDITORIALES, productosColeccion } from './colecciones-editoriales';
import { PRODUCTOS_DEMO } from './productos-demo';

describe('Colecciones editoriales', () => {
  it('solo referencia productos existentes y no repite IDs dentro de una selección', () => {
    for (const coleccion of Object.values(COLECCIONES_EDITORIALES)) {
      expect(new Set(coleccion.productoIds).size).toBe(coleccion.productoIds.length);
      expect(coleccion.productoIds.every((id) => PRODUCTOS_DEMO.some((p) => p.id === id))).toBe(
        true,
      );
    }
  });
  it('no presenta prendas de otros tejidos como denim cuando no hay productos confirmados', () => {
    expect(productosColeccion('denim')).toHaveLength(0);
    expect(productosColeccion('winter-edit').length).toBeGreaterThan(0);
    expect(productosColeccion('essential').length).toBeGreaterThan(0);
  });
});
