# Home SIENNA: implementación del mockup

La organización vigente y su validación están en [Arquitectura comercial](arquitectura-comercial.md), evolución de [Fall/Winter 2026](fall-winter-2026.md). Este documento conserva la composición e inventario originales.

Implementación local en `feat/u3-catalogo-issue-6`, conservando todos los cambios sin confirmar anteriores.

## Estructura implementada

- Hero de borde a borde, hasta 720 px en escritorio, con fotografía independiente, superposición para legibilidad, encabezado, subtítulo y CTA en Angular.
- Header transparente en Home, sólido al desplazar o abrir un panel. Menú y búsqueda a la izquierda; Cuenta, Favoritos y Bolsa a la derecha. Las demás rutas mantienen el header compacto sólido y la navegación de roles.
- Tres campañas seleccionables sin autoplay: Otoño–Invierno, Essential y Denim. Cambian fotografía, título, subtítulo, CTA y cuatro mosaicos. Selector con flechas, Inicio/Fin, foco y atributos de pestañas.
- Cuatro mosaicos, tres bloques Mujer/Hombre/Infantil, Novedades (4 productos), Destacados (8 distintos), compra/pago en línea y retiro en la única sucursal. Tarjetas y favoritos demo reutilizados; footer conservado.
- Menú de cliente con columnas en escritorio y acordeones móviles, cierre con Escape/clic exterior, recorrido de foco dentro del panel y recuperación del foco al cerrar.
- Ninguna referencia al PNG del mockup en el código de la aplicación. El mockup solo se leyó como referencia desde el ZIP.

Configuración editable: `src/app/data/home-editorial.ts`. Cada recurso tiene una ruta definitiva, alt, fallback compatible y alt del fallback. Las fotos definitivas se intentan primero; al copiarlas a las rutas indicadas y recargar la página, se muestran sin sustituir la estructura ni los textos Angular.

## Fotografías definitivas pendientes

Base en disco: `public/imagenes/home/`. De estas 18 rutas originales, `hero-otono-invierno.webp`, `mujer.webp` y `hombre.webp` ya están disponibles en el lote parcial aportado; las otras 15 siguen pendientes. Las nuevas rutas móviles y el mosaico NEW IN se detallan en [Fall/Winter 2026](fall-winter-2026.md). No se generaron fotografías ni se recortó el mockup.

| Ruta pública exacta | Uso | Dimensión recomendada |
|---|---|---|
| `/imagenes/home/hero-otono-invierno.webp` | Hero Otoño–Invierno | 2400 × 1350 px |
| `/imagenes/home/hero-essential.webp` | Hero Essential | 2400 × 1350 px |
| `/imagenes/home/hero-denim.webp` | Hero Denim | 2400 × 1350 px |
| `/imagenes/home/mujer.webp` | Bloque Mujer | 1200 × 1000 px |
| `/imagenes/home/hombre.webp` | Bloque Hombre | 1200 × 1000 px |
| `/imagenes/home/infantil.webp` | Bloque Infantil | 1200 × 1000 px |
| `/imagenes/home/mosaico-punto.webp` | Prendas de punto | 1200 × 1000 px |
| `/imagenes/home/mosaico-camisas-mujer.webp` | Camisas de Mujer | 1200 × 1000 px |
| `/imagenes/home/mosaico-pantalones.webp` | Pantalones de Mujer | 1200 × 1000 px |
| `/imagenes/home/mosaico-sudaderas.webp` | Sudaderas de Hombre | 1200 × 1000 px |
| `/imagenes/home/mosaico-playeras.webp` | Playeras de Hombre | 1200 × 1000 px |
| `/imagenes/home/mosaico-camisas-hombre.webp` | Camisas de Hombre | 1200 × 1000 px |
| `/imagenes/home/mosaico-tops.webp` | Tops de Mujer | 1200 × 1000 px |
| `/imagenes/home/mosaico-pantalones-hombre.webp` | Pantalones de Hombre | 1200 × 1000 px |
| `/imagenes/home/mosaico-denim-mujer.webp` | Campaña Denim / Mujer | 1200 × 1000 px |
| `/imagenes/home/mosaico-denim-hombre.webp` | Campaña Denim / Hombre | 1200 × 1000 px |
| `/imagenes/home/mosaico-denim-infantil.webp` | Campaña Denim / Infantil | 1200 × 1000 px |
| `/imagenes/home/mosaico-faldas.webp` | Faldas de Mujer | 1200 × 1000 px |

Fotografías sin texto, botones, precios, marcas de terceros ni marcas de agua. Dejar espacio seguro para el título central y el selector inferior del hero. Los encuadres se adaptan con `object-fit: cover`; las categorías se estrechan en móvil. `position` en la configuración permite ajustar el punto de interés por fotografía.

## Diferencias de catálogo para coordinar con Miguel

Los destinos usan exclusivamente `categoria` y `subcategoria` ya validados; no son búsquedas por texto ni endpoints nuevos. El mockup no cambia productos, precios, stock o promociones.

| Elemento solicitado | Datos actuales y resolución |
|---|---|
| Suéteres | Hay un cardigan en Mujer / punto; el acceso dice «Prendas de punto». |
| Blazers | No existen; el segundo mosaico de Otoño–Invierno enlaza «Camisas» de Mujer. |
| Jeans | No existen; el tercer mosaico de Otoño–Invierno enlaza «Pantalones» de Mujer. |
| Sudaderas | Existe Hombre / sudaderas; se usa ese destino exacto. |
| Essential / Camisetas | La categoría existente se llama «Playeras»; el acceso usa Hombre / playeras. |
| Denim por perfil | No hay jeans ni atributos de tejido denim confirmados. Los accesos usan las colecciones padre Mujer, Hombre e Infantil. |
| Falda Denim | Hay faldas, pero no denim confirmado; el acceso dice «Faldas» y enlaza Mujer / faldas, sin inventar un producto. |
| Chalecos, chaquetas, blazers y jeans del menú | Se omiten porque no existen en los datos actuales. Se conservan los accesos tipados a las subcategorías existentes. |

La campaña visual Denim queda preparada, con fotografía pendiente y CTA general al catálogo. No afirma que las prendas actuales sean denim. Los contenidos y filtros específicos podrán actualizarse cuando existan productos confirmados, manteniendo los contratos API.

## Validación

- `npm.cmd run build -- --configuration development`: compilación correcta.
- `npm.cmd test -- --watch=false`: **49 pruebas aprobadas**, incluidas las pruebas existentes de categorías, variantes, relacionados y carrito.
- Chrome: **49 comprobaciones aprobadas**, con tres campañas, cuatro tamaños (390, 768, 1280 y 1440 px), 12 mosaicos con resultados válidos, teclado, Escape/foco, clic exterior, búsqueda, favoritos y header al desplazar. Sin imágenes rotas, desbordamientos ni excepciones de la aplicación. Los 404 de las fotografías definitivas pendientes se resuelven mediante los fallbacks configurados.
- Ocho rutas adicionales verificadas en los cuatro tamaños: catálogo Mujer, detalle, Personal, inventario de Personal, Administración, productos de Administración, login y carrito.
- Capturas reales y resultados en `tmp/home-definitiva/`, ignorado por Git. Las capturas usan movimiento reducido para mostrar el estado final.

**Bloqueo preexistente de producción:** `npm.cmd run build` sigue fallando por los presupuestos de `personal.scss` (8.74 kB) y `administracion.scss` (8.84 kB), que no se modificaron. Home y otros componentes mantienen avisos al superar 4 kB, pero no exceden el límite de error de 8 kB.

Sin cambios de backend, nuevos endpoints, commit, push ni merge. Fotografías finales y conexión a API activa permanecen pendientes explícitos.
