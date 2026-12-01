# Inventario de imágenes del catálogo U3

## Incorporación al rediseño editorial

- Las tarjetas comparten el componente `ProductoCard` en Home, catálogo y relacionados. El área fotográfica tiene proporción 4:5 y usa `object-fit: contain` para mantener la prenda completa. Para las nuevas fotos, usar 1200 × 1500 px.
- Cada entrada de `imagenes` admite `vista: 'frontal' | 'posterior' | 'detalle'`. Vincular fotos al color exacto de la variante. La tarjeta prioriza `frontal` y solo muestra `posterior` en hover cuando existe una foto etiquetada como posterior de ese producto y color. No sustituye una posterior faltante por el detalle, otro color u otro producto.
- Si una variante no tiene foto, se muestra `sin-imagen.svg`. El placeholder tipográfico expresa que la fotografía está en preparación y no representa una prenda distinta.
- La galería del detalle tiene tres vistas identificadas por color: frontal, posterior y detalle; las miniaturas quedan a la izquierda en escritorio y debajo en móvil. Cada vista ausente se identifica como fotografía pendiente. Aún no existe una posterior confirmada en los recursos locales.
- La Home actual usa un hero inmersivo, cuatro mosaicos por campaña y tres bloques de categoría. Las 18 rutas de fotografía editorial pendientes y sus dimensiones están en [home-definitiva-implementacion.md](home-definitiva-implementacion.md); se configuran desde `src/app/data/home-editorial.ts`. Este inventario mantiene la lista de las fotografías del catálogo de 24 productos.
- No se generaron fotografías ni se incorporaron imágenes externas durante este rediseño.

Imágenes de producto: formato WebP, 1200 × 1500 px (4:5), fondo editorial neutro, prenda completa y color fiel, luz suave, sin texto, marcas, logos de terceros ni marca de agua. Mantener el mismo modelo, iluminación y encuadre en las vistas de una misma variante.

## Indispensables para sustituir los placeholders del catálogo

Una fotografía frontal única por producto/color publicado. Los cuatro productos con fotos locales conservan sus archivos actuales. Los 20 restantes usan temporalmente `public/imagenes/sin-imagen.svg` y necesitan foto principal:

| # demo | Producto | Color demo | Principal necesaria |
|---:|---|---|---|
| 1 | Vestido midi de lino | Beige y negro | Ya disponible: `productos/vestido-beige-1.png`, `productos/vestido-negro-1.png` |
| 2 | Camisa de algodón | Blanco | Ya disponible: `productos/camisa-blanca.png` |
| 3 | Conjunto casual infantil | Azul | Ya disponible: `productos/conjunto-azul.png` |
| 4 | Blusa de manga larga | Negro | Ya disponible: `productos/blusa-negra.png` |
| 5 | Blusa de algodón | Crudo | `productos/blusa-algodon-crudo-01.webp` |
| 6 | Pantalón recto | Arena | `productos/pantalon-recto-arena-01.webp` |
| 7 | Falda midi plisada | Negro | `productos/falda-midi-plisada-negro-01.webp` |
| 8 | Camisa oversize | Blanco | `productos/camisa-oversize-blanco-01.webp` |
| 9 | Vestido camisero | Azul | `productos/vestido-camisero-azul-01.webp` |
| 10 | Top de punto | Terracota | `productos/top-punto-terracota-01.webp` |
| 11 | Cardigan ligero | Beige | `productos/cardigan-ligero-beige-01.webp` |
| 12 | Short de lino | Natural | `productos/short-lino-natural-01.webp` |
| 13 | Pantalón chino | Caqui | `productos/pantalon-chino-caqui-01.webp` |
| 14 | Playera de algodón | Blanco | `productos/playera-algodon-blanco-01.webp` |
| 15 | Sobrecamisa ligera | Olivo | `productos/sobrecamisa-olivo-01.webp` |
| 16 | Polo de punto | Azul | `productos/polo-punto-azul-01.webp` |
| 17 | Sudadera ligera | Gris | `productos/sudadera-ligera-gris-01.webp` |
| 18 | Bermuda de lino | Arena | `productos/bermuda-lino-arena-01.webp` |
| 19 | Vestido infantil | Rosa | `productos/vestido-infantil-rosa-01.webp` |
| 20 | Conjunto de algodón | Arena | `productos/conjunto-algodon-arena-01.webp` |
| 21 | Sudadera infantil | Azul | `productos/sudadera-infantil-azul-01.webp` |
| 22 | Pantalón infantil | Olivo | `productos/pantalon-infantil-olivo-01.webp` |
| 23 | Playera infantil | Blanco | `productos/playera-infantil-blanco-01.webp` |
| 24 | Vestido de verano infantil | Coral | `productos/vestido-verano-infantil-coral-01.webp` |

Los nombres numerados son slugs de recursos demo, no identificadores de producto ni SKU de backend. Los cuatro actuales necesitan migración/optimización a WebP solo si se aprueba como trabajo de assets; `vestido-beige-2.png` ya funciona como vista de detalle.

## Complementarias

- Para cada variante/color que se publique: dos vistas adicionales de galería, detalle de tela/costura y vista posterior. Archivos con sufijos `-02.webp` y `-03.webp` usando el mismo slug de la principal. No generar una foto de color alterno sin que exista esa variante en el catálogo.
- Para los cuatro productos ya fotografiados: faltan vistas posteriores y detalle de camisa blanca, conjunto azul y blusa negra; el vestido beige ya tiene segunda vista.
- Tres fotografías editoriales de categoría, una por Mujer, Hombre e Infantil, orientación horizontal 4:3, para cuando el diseño incorpore módulos visuales de categoría. No son necesarias para el layout actual, que usa navegación tipográfica.
- Una imagen editorial horizontal 16:9 para reemplazar el hero cuando se defina una campaña; el home actual reutiliza el vestido beige existente.
