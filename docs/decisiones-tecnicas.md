# Decisiones técnicas del MVP

**S1-01 · 24 de noviembre de 2026.** Este registro distingue el diseño académico vigente, la base técnica propuesta para U3 y las decisiones cuya aceptación requiere evidencia. Es una guía para preparar las migraciones y el checkout. La auditoría encontró un backend Laravel inicial, una SQLite local con las tres migraciones base y dos servicios Angular de demostración independientes.

## Estado de las decisiones

| Estado | Materia | Aplicación |
|---|---|---|
| Aprobado U1/U2 | Diseño y dominio | Preservar los tres perfiles, la experiencia responsive, las 21 entidades, carrito por variante, pago verificado, recolección en una sucursal y seguimiento en cuatro estados. Mantener la línea base de requisitos y priorización. |
| Aprobado U2 | Publicación, fecha y folio | Conservar Producto.Activo y Pedido.FechaPedido con sus valores iniciales documentados. El folio visible deriva de Id_pedido. |
| Propuesta U3 | Plataforma | Angular 22 para la interfaz, Laravel 13 para permisos y reglas, MySQL 8 para persistencia, REST bajo `/api/v1`, JSON en snake_case y moneda MXN. |
| Propuesta U3 | Identidad | Sanctum para SPA con cookie de sesión y CSRF. Reutilizar `users`, conservar hash y email único, mapear Cliente, Personal de tienda y Administrador. Revisar permisos y usuario activo en servidor. |
| Propuesta U3 | Catálogo | Añadir `categorias.activa` para RF-29. Mantener SKU globalmente único y precio en la variante. Natalia prepara imágenes con IA, vistas por color y texto alternativo coherente con el producto. |
| Propuesta U3 | Personalización | Una talla, un color y una categoría preferidos por usuario. Favoritos y vistas alimentan reglas sencillas de relacionados y «Para ti». Alinear el selector múltiple del prototipo con esta simplificación. |
| Propuesta sujeta a validación | Compra | Shopify en tienda de prueba, MySQL como inventario principal y reserva inicial de 15 minutos. Su implementación depende de la prueba de checkout, sincronización y expiración descrita abajo. |
| Calendario obligatorio U3 | Entrega | Desarrollo hasta el 30/11, pruebas, correcciones y documentación del 01 al 03/12 y entrega el viernes 04/12/2026. MUST tiene precedencia sobre SHOULD. |

## Conciliación de las fuentes

El README §8.2 reúne 101 campos en 21 entidades. El Word contiene 99 campos en 21 tablas. El DER editable contiene 58 atributos y las relaciones de las mismas 21 entidades. Entre los atributos compartidos coinciden tipo base y claves individuales al normalizar los nombres. El DER abrevia atributos, longitudes, precisión, nulabilidad, valores por defecto y comprobaciones. Para migraciones se debe consultar el diccionario completo junto con las reglas de entidad del Word. [README académico](../README.md) · [DER editable](diagramas/DER_SiennaWork_editable.mmd) · [Diccionario de datos](anexos/Diccionario_de_Datos.docx)

| Diferencia | Resolución documental para U3 |
|---|---|
| Falta Producto.Activo en el Word | Conservar el campo aprobado en README y DER. Nombre físico propuesto `productos.activo BOOLEAN NOT NULL DEFAULT TRUE`. |
| Falta Pedido.FechaPedido en el Word | Conservar el campo aprobado en README y DER. Nombre físico propuesto `pedidos.fecha_pedido DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP`. Representa la confirmación del pedido. |
| El Word describe el ID de pedido sin explicar su uso en mostrador | Mostrar, por ejemplo, `SIE-1042` a partir del ID 1042 y cotejarlo con el pedido listo al entregar. Conservar una sola clave. |
| Favoritos y Reservas expresan dos reglas compuestas en prosa | Trasladar a índices únicos los pares producto–usuario e intento–variante. Las FK individuales dibujadas no garantizan unicidad del par. |
| RF-29 requiere desactivar categorías y el DER solo contiene ID y nombre | Proponer `activa` en Categoría. Al desactivarla se ocultan del catálogo público sus productos y se conserva el historial. |
| La pantalla permite varias categorías preferidas y el Word representa una sola | Usar una selección opcional por atributo en U3. Se propone reemplazar la categoría como texto por una FK nullable a categorías para evitar nombres huérfanos. |
| Los precios de la demo de Cliente están en producto y los ID difieren de los de Operación | Unificar por variante persistida, con SKU único y precio por variante. Establecer un mapeo explícito al identificador de Shopify. |
| U1 menciona EventoPago y el DER U2 conserva 21 entidades | La deduplicación de notificaciones necesita diseño físico. No se incorpora una entidad comercial adicional por inferencia. |
| El README backend contiene enlaces relativos a diagramas ausentes en su clon | Para la implementación usar los enlaces locales al DER y al Word de este documento. Los anexos históricos se conservan. |

## Correspondencia lógica y física propuesta

Usar tablas y columnas en snake_case, identificadores sin acentos y nombres explícitos de tabla en Eloquent donde la convención inglesa no coincida. Propuesta: PK simple `id` y FK del mismo tipo que su padre, incluida `user_id` compatible con `users.id` de Laravel. Los nombres físicos de la tabla siguiente son propuestas. Las claves compuestas, los valores históricos y las cardinalidades se conservan.

| Entidad U2 | Tabla Laravel/MySQL propuesta | Identidad y reglas que deben preservarse |
|---|---|---|
| Roles | `roles` | Una fila por rol. Acordar representación de permisos y catálogo estable de tres roles. |
| Usuario | `users` | Reutilizar id, name, email único y password con hash. Extender con apellidos, teléfono opcional, rol_id y activo. En API, nombre personal se expone como nombre. |
| Preferencias | `preferencias` | user_id único. Talla, color y categoria_id opcionales, un valor de cada tipo. |
| Favoritos | `favoritos` | ID propio y UNIQUE(producto_id, user_id). Conservar fecha_guardado. |
| VistaReciente | `vistas_recientes` | Usuario, producto y fecha_consulta. Orden descendente por fecha al consultar. |
| Categoría | `categorias` | Nombre y ajuste U3 activa. |
| Etiquetas | `etiquetas` | Nombre de etiqueta de catálogo. |
| Producto | `productos` | FK categoria_id, nombre, descripción, marca y activo. |
| Producto_Etiquetas | `producto_etiquetas` | PK compuesta (producto_id, etiqueta_id). |
| Variantes | `variantes` | FK producto_id, SKU único, talla, color, sexo opcional y precio DECIMAL(10,2) no negativo. |
| ImagenProducto | `imagenes_producto` | FK producto_id, variante_id opcional y ruta. Verificar pertenencia de la variante. Proponer texto alternativo como metadato. |
| Inventario | `inventarios` | variante_id como PK y FK. Existencia y reservado enteros. |
| Movimiento | `movimientos` | FK variante_id y user_id, tipo, cantidad positiva, motivo y fecha. Acordar atribución de movimientos automáticos sin asignarlos a un empleado ficticio. |
| Carrito | `carritos` | user_id único para el carrito del cliente. |
| LineaCarrito | `lineas_carrito` | PK (carrito_id, variante_id), cantidad entera positiva. |
| IntentoCompra | `intentos_compra` | user_id, clave_idempotencia única, importe, estado y vencimiento. |
| Reservas | `reservas` | FK intento_id y variante_id, UNIQUE(variante_id, intento_id), cantidad positiva, precio_unitario, estado y vencimiento. |
| Pedido | `pedidos` | intento_id obligatorio y único, user_id, total, estado y fecha_pedido. Un intento confirmado genera como máximo un pedido. |
| LineaPedido | `lineas_pedido` | PK (pedido_id, variante_id), cantidad, precio_unitario y subtotal históricos. |
| HistorialEstado | `historial_estados` | pedido_id, user_id opcional para cambios de sistema, estado, origen_cambio y fecha_registro. |
| Pago | `pagos` | Referencia del proveedor, importe, fecha, estado, intento_id y pedido_id opcionales en U2. En checkout conservar el vínculo al intento incluso antes de confirmar el pedido. |

Las tablas técnicas de sesión, caché, colas o migraciones quedan fuera del conteo comercial. `Usuario` se implementa con `users`. Para las tablas con PK compuesta, proponer relaciones pivot o consultas por ambas claves y probar actualización y borrado de una sola línea. Conservar datos de venta al desactivar entidades de catálogo. Propuesta de representación: dinero DECIMAL en MySQL, cadena decimal en JSON y fechas en UTC con zona al exponerlas. Confirmar versión menor de MySQL 8 y aplicación efectiva de CHECK antes de migrar.

## Inventario, pago y reintentos

1. Al agregar al carrito, Laravel valida variante publicada, cantidad y disponibilidad. El carrito por sí solo no reserva unidades. Disponible = existencia − reservado. En todo momento, 0 ≤ reservado ≤ existencia.
2. Al iniciar checkout, recalcular precios y total desde MySQL. En una transacción validar todas las líneas, bloquear las variantes en orden estable, crear el intento y sus reservas y aumentar reservado. Una línea agotada revierte el conjunto. Repetir la clave con la misma operación recupera el intento original. Un cuerpo diferente con esa clave produce conflicto.
3. Abrir el checkout del proveedor fuera de la transacción SQL. Si la respuesta de creación es incierta, consultar y conciliar por intento antes de crear otro cobro. Un vencimiento solo puede liberar una reserva que siga activa.
4. Confirmar el pago en servidor con autenticidad, referencia, moneda, importe y asociación al intento. Al aprobar con reserva válida, guardar pago, crear pedido/líneas, iniciar historial y disminuir existencia y reservado por la misma cantidad, una sola vez y en una transacción local. El regreso del navegador consulta el resultado.
5. Ante rechazo o expiración, liberar reservado una sola vez y conservar el intento. El vencimiento propuesto es de 15 minutos. Un pago tardío, duplicado o de importe discordante debe poder conciliarse: una aprobación tardía sin reserva activa queda en revisión, sin generar una venta sin stock. La política de resolución o devolución necesita acuerdo.
6. Un ajuste manual lleva variante, tipo, cantidad positiva, motivo y usuario autorizado. Rechazar saldos incompatibles. Un pedido avanza de recibido a en preparación, listo para recoger y entregado, con bitácora y folio cotejado en la última transición. [Contrato REST y estados](contrato-api.md)

## Validaciones pendientes y criterio de decisión

| Decisión | Responsable propuesto | Evidencia necesaria |
|---|---|---|
| Identidad del remoto backend | Miguel, revisión de Natalia | El 24/11 las consultas Git de ambas direcciones devolvieron main en 1c0b7a8. El origin configurado usa natsuwa27/SIENNA_BACK, la dirección oficial usa SIENNA-WEB/SIENNA_BACK y la consulta pública de metadatos devolvió 404 para ambas. Confirmar mismo ID de repositorio o transferencia canónica con acceso autorizado. Se conserva el origin configurado. |
| Pago y retiro en Shopify | Miguel | Tienda de prueba accesible, mecanismo/API y permisos confirmados, variante y ubicación vinculadas, checkout de prueba que ofrece solo retiro en esa sucursal. Capturar aprobación y rechazo sin datos sensibles. |
| Autoridad de inventario | Miguel + Natalia | Probar MySQL como fuente principal y documentar qué operación escribe en cada sistema, cómo se reconcilian fallos y qué evita un doble descuento. Dos compras de la última unidad deben producir como máximo una venta. |
| Reserva, reintentos y conciliación | Miguel | Probar duración de 15 minutos frente a la sesión real de checkout, pago tardío, entrega duplicada de evento, orden de notificaciones y recuperación ante caídas. Acordar identificación durable del evento e intento y tratamiento de promociones, impuestos y diferencias de importe. |
| Cookies, CSRF y despliegue | Miguel + Natalia | Validar dominios compatibles de SPA y API, HTTPS, orígenes con credenciales y renovación de sesión en entorno de prueba. Rechazar mutaciones de sesión sin protección CSRF. |
| Catálogo, pickup y permisos | Natalia + Miguel | Fijar dirección, horario, uso de imágenes generadas, SKU y permisos de Personal. Definir campos editables de usuarios y protección de cuentas administrativas. |
| Cierre de alcance | Ambos | Revisar evidencia con los 33 RF y 11 RNF. Si Shopify o un MUST queda bloqueado, registrar el impacto antes del 30/11. Una simulación solo acredita interfaz. Las funciones SHOULD diferidas conservan su ID. [Backlog](backlog-mvp.md) |
