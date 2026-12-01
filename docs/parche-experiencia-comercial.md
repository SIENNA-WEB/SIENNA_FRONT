# SIENNA · Ajustes de experiencia comercial

Aplicar después de SIENNA_Parche_3_Homes.zip. Este parche conserva rutas, datos, servicios y lógica demo. Incluye cuatro fotografías editoriales previamente generadas, independientes de las fotografías de SKU. No se agregaron promociones, pagos reales ni envío.

## Verificación local

- `npm.cmd run build -- --configuration development`
- `npm.cmd test -- --watch=false`
- Revisar /mujer, /hombre, /infantil, /login, /carrito y /checkout.
- Abrir y cerrar menú, búsqueda y favoritos con clic y Escape. Guardar un favorito y comprobar imagen y precio.
- Agregar una variante disponible, modificar cantidad, eliminar y recorrer el checkout demo con datos ficticios.
- Probar a 390 y 1440 px.

El entorno de edición no contiene node_modules ni lockfile; no se ejecutó Angular ni Chrome. Los presupuestos SCSS preexistentes de los paneles operativos no se modificaron.
