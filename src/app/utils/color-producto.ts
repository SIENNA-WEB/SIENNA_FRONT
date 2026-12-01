/** Muestras de color de prendas; no modifica la paleta de marca. */
const COLORES_PRENDA: Record<string, string> = {
  beige: '#d3c8be',
  negro: '#1b1b1b',
  blanco: '#ffffff',
  crudo: '#f5f2ee',
  arena: '#c4b39e',
  azul: '#506780',
  terracota: '#a76e55',
  natural: '#e4d9c5',
  caqui: '#a69b78',
  olivo: '#70745b',
  gris: '#989898',
  rosa: '#d4a9a6',
  coral: '#cc8275',
};
export function colorPrenda(nombre: string): string {
  return COLORES_PRENDA[nombre.toLocaleLowerCase('es-MX')] ?? '#8b7d72';
}
