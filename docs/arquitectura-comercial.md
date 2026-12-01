# Arquitectura comercial SIENNA

Implementación local en `feat/u3-catalogo-issue-6`. Sustituye la organización anterior de Home por tres experiencias configurables; mantiene la identidad aprobada y las funcionalidades de catálogo y compra. Sin commit, push ni merge.

## Una plantilla, tres configuraciones

| URL | Identidad | Campañas | Productos de Home |
|---|---|---|---|
| `/` | Redirección a `/mujer` | — | — |
| `/mujer` | HER STYLE | GIRLS NIGHT / EVERYDAY LOOKS / DENIM GIRL | 10 prendas de Mujer |
| `/hombre` | HIS EDIT | URBAN CLUB / DAILY ESSENTIALS / DENIM MOOD | 7 prendas de Hombre |
| `/infantil` | MINI CLUB | LITTLE MOMENTS / MINI ESSENTIALS / PLAY ALL DAY | 7 prendas de Infantil |

- `src/app/pages/inicio/`: única plantilla Angular. La configuración se resuelve mediante `ActivatedRoute.data`; al cambiar de Home se restablece la primera campaña.
- `src/app/data/homes-comerciales.ts`: campañas, recursos, textos, destinos, dependencias y selección de productos por categoría. Los identificadores siguen siendo demo; no se crean productos ni taxonomía de backend.
- `src/app/components/editorial-enlace/`: presentación compartida de mosaicos y banners, enlaces tipados y estados pendientes sin enlaces activos.
- Se reutilizan `ImagenEditorial` y `ProductoCard`, incluidos favoritos, colores, disponibilidad y acceso al detalle. La selección editorial usa productos demo existentes y no afirma fechas de lanzamiento ni popularidad.
- Header y footer únicos en `App`. MUJER/HOMBRE/INFANTIL son enlaces visibles; el logo dirige a `/mujer`; los padres del mega menú abren su Home y sus opciones permiten ir al catálogo filtrado. El menú se cierra también al elegir la Home ya abierta.
- Header transparente en las tres Homes y blanco al desplazar; sólido en las otras rutas. Personal y Administrador conservan sus navegaciones. Angular restaura el desplazamiento al navegar.

## Composición

Cada Home presenta hero inmersivo con tres campañas, título y CTA centrados, cuatro mosaicos verticales 3:4 parcialmente superpuestos, dos banners editoriales 50/50, NEW IN, MUST HAVE, compra y recolección, y footer compartido. Los mosaicos tienen márgenes de 30 px y separación de 12 px en escritorio; en móvil son dos por fila, con los banners apilados.

Se conservan Bodoni Moda, DM Sans, la paleta original y los acentos borgoña/chocolate. Fotografías y texto Angular independientes, botones redondeados y movimiento reducido. No se utiliza ningún mockup completo como fondo.

NEW IN y MUST HAVE no repiten productos entre sí dentro de una Home. Las tres Homes filtran primero por su categoría padre. El catálogo general `/catalogo` se conserva. No se inventan descuentos ni promociones. Las selecciones anteriores del catálogo siguen accesibles por sus parámetros existentes.

## Recursos y dependencias

Inventario completo: [inventario-recursos-comerciales.md](inventario-recursos-comerciales.md), con archivo, ruta, Home, campaña, tipo, proporción, resolución y estado. **102 rutas específicas de las tres Homes pendientes; 25 imágenes anteriores conservadas como recursos de reserva o anticipos.** Los archivos aportados por el usuario se mantienen sin editar. Algunos son ampliaciones de originales pequeños.

Los nuevos espacios todavía usan anticipos compatibles o el placeholder explícito. Los anticipos no son la fotografía definitiva; sus sustituciones tienen rutas independientes. Las fotografías de producto faltantes siguen pendientes y no se sustituyen por editoriales de prendas distintas.

- Blazers de Mujer, Jeans de Hombre/Infantil y Chaquetas de Hombre: mosaicos Próximamente sin enlace; no existen en la taxonomía actual.
- Campañas Denim de Mujer y Hombre: colección sin productos confirmados, con mensaje de preparación y CTA al estado vacío de su categoría.
- Camisetas Infantil corresponde al identificador real `playeras`.
- Los filtros utilizan parámetros explícitos, nunca búsquedas por texto. No se añaden endpoints ni se modifica el contrato API.
- API activa y fotografías definitivas pendientes. Compra exclusivamente con recolección en la sucursal existente.

## Validación y revisión

Los resultados siguientes corresponden a la versión anterior de cuatro Homes, antes de este ajuste. No representan pruebas ejecutadas sobre el parche actual.

- `npm.cmd test -- --watch=false`: **70 pruebas aprobadas** en ocho archivos.
- `npm.cmd run build -- --configuration development`: compilación correcta.
- Chrome real: **372 comprobaciones aprobadas**, 48 vistas de campañas, 28 visitas a rutas existentes y **60 capturas**, sin excepciones JavaScript. Resoluciones: 390, 768, 1280 y 1440 px.
- `npm.cmd run build`: bloqueado por los presupuestos preexistentes de `personal.scss` (8.74 kB) y `administracion.scss` (8.84 kB), ambos con límite de 8 kB. Los demás avisos de componentes permanecen bajo el umbral de error.
- Corregidos: cierre del menú al seleccionar la misma Home y parámetros de catálogo innecesarios en los mosaicos que abren una Home comercial. Los enlaces de subcategoría conservan sus filtros exactos.

Capturas reales e informe de Chrome en `tmp/homes-comerciales/` (ignorado por Git): doce campañas a 390, 768, 1280 y 1440 px, capturas completas de las cuatro Homes a 390/1440 y mega menú en las cuatro resoluciones. El informe comprueba recarga, acceso directo, categoría, CTA, proporciones, superposición, columnas, desplazamiento, imágenes cargadas y excepciones JavaScript.

Las pruebas automatizadas actualizadas cubren la redirección raíz, las tres rutas comerciales, aislamiento de categorías, cambio de campañas/mosaicos, navegación del header y mega menú, cierre en la misma ruta, enlaces de mosaicos/banners y dependencias sin datos fabricados. Se conservan las pruebas anteriores de catálogo, variantes y recomendaciones.

Para revisar: desde `siennawork-frontend`, ejecutar `npm.cmd install` si faltan dependencias y `npm.cmd start`; abrir `http://localhost:4200/`, `/mujer`, `/hombre` y `/infantil`. Validación: `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration development`.

La compilación de producción conserva el bloqueo preexistente por los límites de estilos de Personal y Administración. Esos estilos y presupuestos no se modifican en esta actividad. Sin cambios de backend, contratos, stock ni generación de fotografías.

Para el parche de tres Homes, ejecutar nuevamente las pruebas y la compilación local; no se han ejecutado Angular ni Chrome en el entorno de preparación del parche.
