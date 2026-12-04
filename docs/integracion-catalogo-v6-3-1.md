# V6.3.1 — Consulta de catálogo conectado

Base frontend: V6.1 (`5bd0402`). Backend compatible con el contrato inspeccionado de `6e61311` y `0d20cb6`; lote importado V6.2.

## Uso

1. Mantener Laravel en `127.0.0.1:8000`, con la base de integración y `php artisan storage:link`.
2. Reiniciar Angular con `npm.cmd start -- --proxy-config proxy.integracion.json`.
3. Entrar en `/catalogo` y pulsar «Consultar catálogo conectado». Se solicitan las páginas de `/api/v1/products`. Solo se muestran productos activos etiquetados `catalogo-sienna-v62`. La clave SKU identifica la relación con las rutas y colecciones editoriales. Las imágenes se sirven por `/storage` a través del proxy local.
4. Revisar 24 productos (10 Mujer, 7 Hombre, 7 Infantil), detalle, precios y disponibilidad. El botón Actualizar vuelve a consultar Laravel. Volver a catálogo demo restablece el modo anterior.

## Límites explícitos

- Consulta real opt-in durante la sesión de la pestaña; no hay sustitución automática del catálogo ante un error. Los datos locales conservan los IDs editoriales, composición y metadatos de recomendaciones; el precio, stock, nombre, descripción, variantes e imágenes se obtienen de Laravel.
- El catálogo conectado es de solo lectura. Las acciones de compra y favoritos de sus productos se deshabilitan; los flujos demo de carrito, perfil y Style Studio siguen separados. No se crea ningún pedido ni se cambia inventario real.
- El modo conectado requiere API local y proxy de almacenamiento; no es una configuración de Vercel.
- Pendientes: conectar favoritos, carrito, checkout y paneles; persistencia de Style Studio; soporte de catálogo no incluido en el lote editorial. No se alteran backend ni dependencias.

## Validación

Compilador Angular y TypeScript revisados en entorno de preparación. Se agregan seis casos de prueba; ejecutar la suite completa y build de producción en Windows. La prueba manual contra Laravel y MySQL es indispensable para confirmar datos e imágenes.
