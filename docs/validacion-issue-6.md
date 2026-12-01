# Issue #6: ajustes comerciales y navegación

Rama local: `feat/u3-catalogo-issue-6`. Se conserva la identidad visual aprobada.

## Cambios

- Header fijo durante el desplazamiento, logotipo aproximadamente 40 % menor, enlaces más legibles y franja negra conservada.
- Mega menú compacto con columnas y un espacio fotográfico por categoría. Su contenido proviene de la taxonomía explícita de los productos actuales; ya no convierte subcategorías en búsquedas por texto.
- URL como fuente única del estado del catálogo: categorías, subcategorías, búsqueda, talla, color, precios y página. La selección inválida no se amplía silenciosamente a los 24 productos.
- Tarjetas 4:5, nombre y precio más legibles, muestras de color y favoritos compartidos con el detalle dentro de la sesión demo.
- Relacionados limitados a la misma categoría padre, priorizando la misma subcategoría.
- Galería compacta con tres vistas por color, miniaturas verticales en escritorio y fotografía principal completa con `object-fit: contain`.
- Compra compacta en escritorio y barra de cantidad/compra siempre visible en móvil. Acordeones para descripción, composición, guía de tallas y recolección.

## Rutas verificadas contra el catálogo demo actual

| URL | Prendas |
|---|---:|
| `/catalogo?categoria=Mujer` | 10 |
| `/catalogo?categoria=Hombre` | 7 |
| `/catalogo?categoria=Infantil` | 7 |
| `/catalogo?categoria=Mujer&subcategoria=vestidos` | 2 |
| `/catalogo?categoria=Hombre&subcategoria=camisas` | 1 |
| `/catalogo?categoria=Infantil&subcategoria=conjuntos` | 2 |

`subcategoria` es una clave de navegación del frontend sobre metadatos demo explícitos. No agrega parámetros al contrato HTTP ni crea endpoints. Los IDs de producto y variante demo se conservan. La conexión a datos definitivos requiere mapear los metadatos documentados de la API cuando estén disponibles.

## Pruebas

- `npm.cmd test -- --watch=false`: **41 pruebas aprobadas**, distribuidas en cuatro archivos. Incluyen las 20 combinaciones de categoría/subcategoría, URLs directas, pestañas, mega menú, selecciones inválidas, paginación, filtros, variantes y fotografía posterior por color.
- Chrome real en modo headless: **24 comprobaciones aprobadas** de URL directa, recarga, historial atrás/adelante, mega menú, navegación móvil, favoritos, recomendaciones compatibles, disponibilidad, carrito y header durante el desplazamiento.
- Home, catálogo y detalle comprobados en **390 × 844, 768 × 1024, 1280 × 800 y 1440 × 900 px**. Sin desbordamiento horizontal, imágenes rotas ni excepciones de la aplicación.
- En el catálogo Mujer, la primera fila comienza aproximadamente a 295 px en móvil y 342 px en escritorio de 1440 px. Cuatro columnas en escritorio y dos en móvil.
- Botón de compra visible en los cuatro tamaños; imagen principal con `contain`.
- Compilación de desarrollo correcta.
- La compilación de producción procesa las plantillas y TypeScript, pero falla por los presupuestos de estilos preexistentes de `personal.scss` (8.74 kB) y `administracion.scss` (8.84 kB), sin modificaciones en estos archivos. Los estilos de Home, catálogo, detalle y header también producen avisos al superar 4 kB, pero permanecen bajo el límite de error de 8 kB.

Las capturas y el informe automatizado quedan en `tmp/revision-comercial/` (directorio local ignorado por Git). Las capturas usan la preferencia de movimiento reducido para mostrar los estados finales.

## Contenido pendiente

- No hay fotografías posteriores confirmadas en los archivos locales. La vista posterior permanece identificada como pendiente; el hover se activa exclusivamente con una posterior del mismo producto y color. Nunca usa la foto de detalle como sustituto.
- Veinte productos siguen pendientes de fotografía frontal. No se generaron fotos.
- Composición y medidas específicas de tallas no están confirmadas. Los acordeones indican esa ausencia sin inventar porcentajes o medidas.
- Los favoritos siguen siendo locales de la sesión demo; no se simula su persistencia en un servidor.

Sin modificaciones de backend, nuevos endpoints, commit, push ni merge.
