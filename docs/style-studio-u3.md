# SIENNA Style Studio · U3 / V1

Parche acumulativo basado en SIENNA_FRONT_U3_Actual + Backoffice V3.1. Instalar en la raíz del frontend, no en el backend. No modifica paquetes ni instala dependencias. La ruta es `/style-studio`.

## Funcionalidad
- Entrada desde los tres homes, el menú comercial y el perfil. Cuestionario en cuatro pasos: colección y estilos, subcategorías, tallas superior/inferior y colores, ocasión y presupuesto MXN.
- Motor determinista: combina superior + inferior (+ capa opcional), vestido/conjunto por sí solo o con capa. No cruza colecciones, ni mezcla tallas elegidas, ni incluye variantes agotadas o productos inactivos. El presupuesto es un límite duro; las preferencias de color, estilo y subcategorías orientan el orden, no son filtros estrictos. Máximo 12 alternativas únicas por conjunto de productos.
- Puntuación: estilo 30, compatibilidad cromática 25, color preferido 20, ocasión 15, y 10 repartidos entre presupuesto/ahorro y subcategorías preferidas (7/3). No es IA generativa.
- El usuario puede cambiar la variante entre las elegibles, excluir piezas, guardar y recuperar hasta 20 looks, añadir la selección completa al carrito (reversión de lote ante error). Stock se vuelve a validar y no se descuenta hasta checkout demo. Los looks guardados se revalidan con el catálogo actual, no guardan precios congelados.
- «Completa tu look» en ficha: productos complementarios, acceso al cuestionario con la prenda de referencia (talla y color inicial como preferencias); «Para ti» en perfil utiliza el mismo servicio y el historial registra visitas reales en la pestaña. Favoritos comparte el servicio de favoritos existente.
- Administración > Productos > Editar > Style Studio: etiquetas opcionales de tipo de prenda, estilos y ocasiones. Si no se definen, se aplican reglas por subcategoría. Una subcategoría nueva/desconocida requiere seleccionar tipo de prenda para que el motor la considere. No hay otro módulo administrativo.
- Preferencias, historial y referencias de looks se guardan en sessionStorage de la pestaña si está disponible. Los favoritos y cambios del catálogo/carrito siguen siendo demo en memoria. No son datos de una cuenta; no guardar datos personales. No incluye Shopify, backend, sincronización entre dispositivos ni nueva autenticación.

## Verificación local
1. Instala el ZIP desde D:\Descargas y comprueba `Test-Path src/app/pages/style-studio/style-studio.ts`.
2. `npm.cmd start`; abre `/style-studio` y completa Mujer / Minimalista / CH superior / M inferior / Diario / 3000 MXN. Revisa las alternativas, el precio, cambiar color, retirar/reincluir pieza, guardar y añadir; navega a la bolsa sin recargar.
3. Prueba presupuesto de 1 MXN: mensaje vacío sin recomendaciones falsas. Prueba Hombre e Infantil (tallas 4, 6, 8, 10).
4. En detalle de una prenda pulsa «Personalizar mi look». Comprueba que la selección incluye la prenda, si está disponible.
5. En Admin modifica etiquetas o desactiva una prenda; vuelve al Studio por navegación interna en la misma sesión. Revalida un look guardado; las prendas inactivas/agotadas se excluyen. Prueba agregar un look cuando una variante ya está al máximo en bolsa: no se añade una parte del lote.
6. `npm.cmd test -- --watch=false`, `npm.cmd run build -- --configuration development`; revisar también viewport móvil. Se añaden 11 pruebas (7 reglas + 4 servicios); total esperado 98 si las 87 anteriores siguen aprobadas.

Validación realizada al empaquetar: ngc sin emisión, comprobación TypeScript de specs, Sass de archivos modificados y 11 comprobaciones directas de reglas y servicios. CLI de Angular no se ejecutó en este entorno porque Node v22.16.0 es inferior al mínimo de Angular 22.2 (v22.22.3 / v24.15.0 / v26.0.0). Pendientes: suite completa, build, pruebas visuales en Windows y conexión Laravel/Shopify.
