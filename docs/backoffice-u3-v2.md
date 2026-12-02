# SIENNA Backoffice — U3 V2

Parche acumulativo sobre `2d01fa1` y el parche Paneles U3 V1. No modifica el repositorio Laravel, ni los recursos gráficos públicos, ni sus contratos. Incluye los 23 archivos del parche anterior (con sus versiones actualizadas donde corresponde).

## Cambios
- Layout interno compartido: sidebar oscuro con navegación específica para Administración y Personal, colapsable, barra superior con ruta y perfil. En móviles la navegación se dispone arriba. No aparece el encabezado ni el pie comercial en rutas internas.
- Administración: cuatro indicadores calculados desde servicios demo, gráfica de estados, distribución de productos por categoría, pedidos recientes y accesos rápidos. Consulta de categorías/subcategorías (solo lectura).
- Personal: filtros por estado, búsqueda, acciones contextuales que llevan al detalle y mantienen las validaciones de preparación y confirmación con folio. Historial de pedidos entregados. Resumen utiliza la bandeja operativa compartida.
- Diseño neutral común para tablas, formularios, producto, inventario, perfil, usuarios, roles y pagos. No se amplían permisos.

## Validación
Ejecutar `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration development`. Cuatro pruebas nuevas en `backoffice.spec.ts`. Se comprobó compilación Angular (ngc, aplicación y pruebas, sin emitir) y SCSS. No se ejecutó Vitest ni el servidor en Linux: dependencias nativas del archivo de referencia son de Windows.

## Pendientes
La sesión, pedidos, productos, inventario y fotografías siguen siendo demo en memoria; no hay autorización de servidor ni persistencia. El enlace salir lleva a login demo, no revoca una sesión real. Categorías se consultan, no se editan. No se implementa pasarela ni se inventan gráficas de ventas. Requiere validar visualmente escritorio y móvil, producción y pruebas completas en el equipo.

## Instalación
Detener Angular. Extraer este ZIP sobre la raíz `siennawork-frontend`, no sobre `src`. Ejecutar `npm.cmd start`. Revisar `/administracion`, `/administracion/productos`, `/administracion/categorias`, `/personal/pedidos`, `/personal/inventario`, `/personal/historial` y volver a `/mujer`.
