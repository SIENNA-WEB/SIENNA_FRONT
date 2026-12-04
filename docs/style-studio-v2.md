# SIENNA Style Studio V2

Parche incremental sobre Style Studio V1 (incluye únicamente archivos del recomendador; no cambia Backoffice, carrito, API ni Laravel).

## Cambios
- Cuestionario compacto con fotografía editorial de la colección, resumen de preferencias, pasos navegables y tarjetas visuales de prendas.
- Tallas superiores e inferiores independientes, solo con variantes disponibles. La opción explícita «Cualquier talla» permite elegir posteriormente la variante en el look.
- Presupuesto visible y combinaciones disponibles antes de finalizar. Cálculo del mínimo exacto mediante orden por precio; no modifica talla o presupuesto sin acción del usuario.
- Resultados con fotografía grande por prenda, variantes y resumen de compra; look guardado no disponible y búsqueda sin coincidencias tratados explícitamente.
- Conserva la bolsa compartida y su validación de existencias.

## Validación local
1. Mujer, Casual, cualquier talla superior e inferior, Diario, $3500: 12 looks del catálogo inicial.
2. Mujer, Casual, CH superior / M inferior, $3000: 12 looks. Seleccionar otra combinación y comprobar tallas de las piezas.
3. Hombre, Casual, cualquier talla, $3500: 12 looks. Infantil con mismas preferencias: 6 looks.
4. Mujer, cualquier talla, $500: no muestra una combinación inexistente; ofrece el mínimo de $1198 del catálogo inicial. Confirmar ajuste y ver el look.
5. Probar añadir un look y consultar la bolsa dentro de la misma sesión Angular; revisar variantes y total. Verificar que no se añade parcialmente si falla una pieza.
6. Probar regresar, cambiar preferencias, guardar y abrir un look; revisar tamaño móvil.
7. `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration development`.

Resultados dependen del inventario de la sesión. Verificado en entorno de trabajo: compilador Angular ngc, Sass y 18 comprobaciones directas del motor con los fixtures originales. Se agregaron 4 casos automatizados. CLI completa no ejecutada por Node 22.16.0 (versión inferior al mínimo de Angular CLI instalado). No se hizo comprobación visual en navegador. Persistencia y compra siguen en modo demo.
