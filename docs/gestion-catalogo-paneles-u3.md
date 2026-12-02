# U3 — Gestión de catálogo y paneles (incremento frontend)

Base: ZIP SIENNA_FRONT_U3_Actual.zip, commit de trabajo 2d01fa1 según consola compartida. No se modifica SIENNA_BACK.

## Alcance
- RF-29: alta, edición, borrador/publicación de productos, imágenes por color y vista; selección de categorías/subcategorías existentes.
- RF-30: variantes de talla/color, precio e inventario inicial; validación de duplicados y cantidades.
- RF-28: personal solo dispone de ajustes de existencias en la interfaz, sin edición comercial.
- Catálogo compartido en memoria: catálogo público, detalle, home, favoritos, navegación y consulta de disponibilidad del carrito.
- Se conservan las pantallas demo de usuarios, roles, pedidos y pagos. Se impide saltar estados de los pedidos demo.

## Validación manual (sin recargar entre pasos)
1. Abrir /administracion/productos: deben aparecer 24 productos.
2. Nuevo producto, nombre y descripción; seleccionar categoría/subcategoría. Agregar una variante con talla, color, precio y stock. Elegir color y frontal; cargar JPG/PNG/WebP de hasta 2 MB. Publicar y guardar.
3. Pulsar Ver; confirmar imagen, variante y precio. Volver mediante navegación Angular, ir al catálogo y buscar por nombre.
4. Editar y desactivar; verificar que ya no aparece en catálogo. Reactivar.
5. Abrir /personal/inventario mediante navegación del proyecto (si se usa la barra de URL y recarga, los cambios demo se reinician). Verificar que puede ajustar existencias y que no hay edición de precio/color/talla. Comprobar rechazo de stock negativo.
6. Probar preparación y entrega de los pedidos de ejemplo; no saltar estados.
7. Ejecutar npm.cmd test -- --watch=false y npm.cmd run build -- --configuration development. Revisar también npm.cmd run build para producción.

## Límites / pendientes
No es autenticación ni autorización real; las URLs demo siguen accesibles. Las imágenes se leen en memoria, no se suben al servidor ni se persisten. Las referencias de variantes son IDs locales, no SKU definitivos. No se incluyen altas/ediciones de categorías, inventario reservado, motivo/historial de ajustes, persistencia, gestión avanzada de usuarios ni sincronización de pedidos cliente con los pedidos operativos; tampoco pagos reales. Los pedidos operativos siguen siendo ejemplos independientes. Las campañas editoriales conservan su selección inicial por IDs. La integración de Laravel, las validaciones de servidor y las pruebas de extremo a extremo requieren endpoints acordados. El límite de 2 MB es una decisión de demo. No se han instalado dependencias ni ejecutado Angular en este entorno; se comprobó la sintaxis TypeScript y la estructura ZIP. Los presupuestos de estilos de producción existentes requieren validación local.
