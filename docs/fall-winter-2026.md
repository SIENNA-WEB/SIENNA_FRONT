# SIENNA — Fall/Winter 2026

> Evolución vigente: [arquitectura-comercial.md](arquitectura-comercial.md). Las cuatro Homes y el lote nuevo de 25 imágenes sustituyen la organización y el estado de recursos descritos en este registro anterior.

Implementación local sobre `feat/u3-catalogo-issue-6`, conservando los cambios anteriores y el lote parcial de imágenes aportado por el usuario. Sin commit, push ni merge.

## Dirección visual aplicada

- Paleta original y fuentes Bodoni Moda / DM Sans conservadas. Borgoña **#651C32** y chocolate **#493128** como acentos estacionales.
- Hero de aproximadamente 80vh en escritorio, texto y CTA centrados en ambos ejes, botón blanco redondeado, selector inferior y transiciones compatibles con movimiento reducido. Degradado limitado a los bordes superior/inferior.
- Fotografías, títulos, subtítulos y botones independientes. El mockup no forma parte de los recursos renderizados.
- Fotografía de invierno nueva incorporada sin modificarla. Encuadre configurable: `position` para escritorio y `mobilePosition` para móvil; la campaña principal utiliza `50% 0%` y `0% 0%`, respectivamente. El área fotográfica comienza debajo de la franja negra.
- Header transparente en Home, blanco con iconos oscuros al desplazar. Menú y búsqueda a la izquierda; Cuenta, Favoritos y Bolsa a la derecha. Iconos y textos ampliados.
- Mosaicos principales **HER STYLE / Mujer**, **HIS EDIT / Hombre**, **MINI CLUB / Infantil** y **NEW IN / Novedades**, con botones de contorno blanco.
- Banners propios de categoría: **HER STYLE — Encuentra tu próxima obsesión.**, **HIS EDIT — Estilo sin esfuerzo.**, **MINI CLUB — Pequeños looks, grandes aventuras.** Cada uno mantiene el filtrado por su categoría padre.
- Home con **NEW IN**, **MUST HAVE**, **TRENDING NOW** y **EVERYDAY ESSENTIALS**: 20 tarjetas reutilizables de 20 productos distintos. Las tendencias son una selección editorial, sin estadísticas de popularidad.
- **YOU MAY ALSO LIKE** nombra los relacionados del detalle, conservando su compatibilidad por categoría. **SHOPPING BAG** nombra la bolsa; instrucciones, formularios, errores y compra permanecen en español.
- Menú con fotografías editoriales, subcategorías existentes y accesos a NEW IN y campañas con productos disponibles. Cierre exterior, Escape, foco y acordeones móviles conservados.

## Campañas y destinos

| Selector | Título | Subtítulo | CTA | Destino |
|---|---|---|---|---|
| WINTER EDIT | THE WINTER EDIT | Viste tus mejores momentos. | SHOP NOW | `/catalogo?coleccion=winter-edit` — 4 prendas existentes |
| ESSENTIAL | BACK TO BASICS | Los esenciales que nunca pasan de moda. | SHOP THE LOOK | `/catalogo?coleccion=essential` — 11 prendas existentes |
| DENIM | DENIM DAYS | Tu actitud. Tus jeans. Tus reglas. | EXPLORE NOW | `/catalogo?coleccion=denim` — selección pendiente, sin sustituciones |

**Pendiente de datos:** no existen jeans ni tejido denim confirmado en el catálogo actual. La campaña Denim está implementada visualmente, pero no puede ofrecer prendas correspondientes hasta que se incorporen productos confirmados. Home y catálogo indican que la selección está en preparación; no muestran pantalones de otro tejido como denim. El mega menú solo ofrece las campañas que actualmente tienen productos.

Las selecciones son locales y explícitas en `src/app/data/colecciones-editoriales.ts`. `coleccion` es un parámetro de navegación del frontend, no un endpoint ni un filtro nuevo enviado a Laravel. No se añadieron productos, stock, descuentos ni promociones.

## Recursos gráficos

Configuración: `src/app/data/home-editorial.ts`. Se mantienen las 18 rutas originales documentadas en [home-definitiva-implementacion.md](home-definitiva-implementacion.md), incluidas las cuatro rutas de subcategorías de invierno preparadas para uso posterior.

Disponibles en el lote parcial:

- `/imagenes/home/hero-otono-invierno.webp`.
- `/imagenes/home/mujer.webp`.
- `/imagenes/home/hombre.webp`.

Las imágenes de Mujer y Hombre son provisionales y llegan recortadas desde su archivo de origen; no representan nuevos SKU ni se reutilizan como variantes de producto.

Se agregan estas rutas para completar la dirección visual:

| Ruta pendiente | Uso | Tamaño recomendado |
|---|---|---|
| `/imagenes/home/mosaico-new-in.webp` | Mosaico NEW IN | 1200 × 1000 px |
| `/imagenes/home/hero-otono-invierno-mobile.webp` | Hero móvil de invierno | 1080 × 1440 px |
| `/imagenes/home/hero-essential-mobile.webp` | Hero móvil Essential | 1080 × 1440 px |
| `/imagenes/home/hero-denim-mobile.webp` | Hero móvil Denim | 1080 × 1440 px |
| `/imagenes/home/mujer-mobile.webp` | Editorial móvil Mujer | 1080 × 1440 px |
| `/imagenes/home/hombre-mobile.webp` | Editorial móvil Hombre | 1080 × 1440 px |
| `/imagenes/home/infantil-mobile.webp` | Editorial móvil Infantil | 1080 × 1440 px |

Son **25 rutas preparadas: 3 disponibles y 22 pendientes**, contando las rutas originales y las nuevas. No se generaron ni editaron fotografías. Los fallbacks son controlados y tienen descripciones fieles. En móvil se intenta primero el archivo móvil, después el de escritorio, luego el recurso provisional compatible y finalmente el placeholder. Al copiar los archivos finales, recargar la página.

Los recursos provisionales claros usan texto chocolate para mantener la legibilidad; cuando se carga la fotografía definitiva se restablece el texto blanco del hero. El contenido nunca se incrusta en la imagen.

## Validación

- `npm.cmd run build -- --configuration development`: correcto.
- `npm.cmd test -- --watch=false`: **55 pruebas aprobadas** en siete archivos.
- Chrome real: **84 comprobaciones aprobadas**, con las tres campañas, banners de Mujer/Hombre/Infantil, menú, CTA y encuadres en **390, 768, 1280 y 1440 px**. Sin excepciones de JavaScript, desbordamientos ni imágenes rotas; los recursos finales ausentes se resuelven con fallbacks.
- Rutas existentes verificadas: **28 visitas** (siete rutas en las cuatro resoluciones), incluidos Personal, Administrador, autenticación, bolsa y detalle. Variantes, disponibilidad, favoritos y recomendaciones conservados.
- Corregidos durante la revisión de capturas: texto blanco sobre imágenes provisionales claras, desbordamiento del título EVERYDAY ESSENTIALS en móvil y contraste de los pasos de recolección sobre chocolate. La comprobación de Home exige que tanto el viewport como el ancho del documento coincidan con la resolución emulada.
- Capturas e informe automatizado: `tmp/fall-winter-2026/`, ignorado por Git. Las capturas usan movimiento reducido para mostrar estados finales.
- Producción sigue bloqueada únicamente por los presupuestos preexistentes de `personal.scss` (8.74 kB) y `administracion.scss` (8.84 kB). No se modificaron esos estilos ni se ampliaron sus límites. Los avisos de otros componentes permanecen bajo el límite de error de 8 kB.

Backend y contratos API conservados. La API activa y los productos Denim confirmados siguen pendientes.
