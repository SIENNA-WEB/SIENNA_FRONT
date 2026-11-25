# Contrato REST propuesto para Angular y Laravel

**S1-01 · U3 · versión de planeación del 24/11/2026.** Las rutas de esta guía son propuestas. El backend auditado aún carece de API comercial. La interfaz de U2 aporta las pantallas y el README define los 33 RF. Las formas concretas de Shopify quedan sujetas a una prueba en tienda. [Pantallas](../src/app/app.routes.ts) · [Alcance y trazabilidad](alcance-mvp.md) · [Integridad y decisiones pendientes](decisiones-tecnicas.md)

## Transporte, identidad y convenciones

Prefijo **`/api/v1`** en todas las tablas. La ruta de inicialización de CSRF de Sanctum se expresa con su dirección completa. Usar HTTPS, JSON UTF-8 y claves en snake_case. Los ejemplos contienen datos ficticios. Las colecciones paginadas aceptan `pagina` y `por_pagina` enteros positivos y devuelven `data` más `meta`. Propuesta de paginación: 20 elementos por defecto y máximo de 100. Las listas cortas de roles y categorías pueden devolverse en `data` sin paginación.

| Permiso | Regla aplicada por Laravel |
|---|---|
| Público | Solo catálogo publicado, sucursal, registro o inicio de sesión. |
| Sesión | Usuario activo de cualquiera de los tres roles, limitado a sus campos personales. |
| Cliente | Cliente autenticado. Usuario, carrito, preferencias, intento y pedidos se resuelven desde sesión. |
| Personal / Admin | Lectura operativa y transición pickup sobre pedidos confirmados. |
| Personal autorizado / Admin | Además del rol operativo, se comprueba el permiso de ajuste de inventario. |
| Admin | Administración del catálogo, variantes, roles, usuarios y consulta de pagos. |
| Shopify | Autenticidad de la notificación comprobada en Laravel mediante el mecanismo validado para la integración. Canal máquina a máquina. |

**Sesión propuesta.** Angular inicia con `GET /sanctum/csrf-cookie` (204), conserva las cookies y envía en las mutaciones el valor CSRF en `X-XSRF-TOKEN`. Registro y login también se protegen. Login establece la sesión y logout la invalida. Validar cookies, orígenes con credenciales y dominios de confianza en el despliegue real. La respuesta de login aporta rol y permisos para la UI. Laravel revalida autorización en cada solicitud. El webhook utiliza autenticación del proveedor, separada de la sesión del navegador.

**Representación.** ID interno entero, folio derivado como `SIE-1042`, moneda `MXN`, importes como cadenas decimales con dos posiciones y fechas ISO 8601 con zona. `GET` devuelve 200, altas nuevas 201 y operaciones sin cuerpo 204. En los ejemplos de respuesta, `data` contiene el recurso o la colección. Un detalle ajeno consultado por el cliente responde 404.

## Cuenta y catálogo

| Método y ruta | Permiso | Entrada | Resultado |
|---|---|---|---|
| POST /registro | Público | nombre, apellido_paterno, apellido_materno opcional, email, password, password_confirmation | 201 usuario Cliente. Email único. Rol asignado por el servidor. |
| POST /login | Público | email, password | 200 usuario, rol y permisos, más cookie de sesión. |
| POST /logout | Sesión | Sin cuerpo | 204. |
| GET /me · PATCH /me | Sesión | PATCH acepta nombre, apellidos, email y teléfono propio | 200 usuario con id, nombre, email, rol, activo y permisos. Se filtran los campos editables. |
| GET /me/preferencias · PUT /me/preferencias | Cliente | PUT reemplaza talla, color y categoria_id. Cada uno admite un valor o null para borrarlo. | 200 preferencias guardadas. |
| GET /categorias | Público | Sin filtros | 200 lista de id y nombre de categorías activas. |
| GET /productos | Público | q, categoria_id, talla, color, precio_min, precio_max, pagina, por_pagina | 200 lista de productos publicados. Tarjeta con id, nombre, imagen y precio_desde obtenido de sus variantes publicables. |
| GET /productos/{id} | Público | ID de producto publicado | 200 nombre, descripción, marca, categoría, imágenes, variantes con id, sku, talla, color, precio, moneda y disponible. |
| GET /sucursal | Público | Sin parámetros | 200 nombre, dirección, horario e instrucciones de la única sucursal. |
| GET /me/favoritos · PUT /me/favoritos/{producto_id} · DELETE /me/favoritos/{producto_id} | Cliente | Producto en la ruta de escritura | 200 lista de tarjetas, 204 al marcar o retirar de forma idempotente. |
| POST /me/vistas · GET /me/vistas | Cliente | POST recibe producto_id. GET acepta paginación. | 201 visita o 200 colección ordenada de recientes. |
| GET /productos/{id}/relacionados · GET /me/recomendaciones | Público para relacionados, Cliente para recomendaciones | Producto actual en relacionados. Preferencias de sesión en recomendaciones. | 200 lista de productos publicados según reglas sencillas. |

Ejemplo de PUT /me/preferencias y su respuesta 200, respectivamente.

```json
{"talla":"M","color":"Negro","categoria_id":1}
```

```json
{"data":{"talla":"M","color":"Negro","categoria_id":1}}
```

Ejemplo de GET /productos?q=vestido&pagina=1.

```json
{"data":[{"id":1,"nombre":"Vestido midi de lino","imagen":"/imagenes/productos/vestido-beige-1.png","precio_desde":"1299.00","moneda":"MXN"}],"meta":{"pagina":1,"por_pagina":20,"total":1}}
```

## Carrito, checkout y pedidos propios

| Método y ruta | Permiso | Entrada | Resultado |
|---|---|---|---|
| GET /carrito | Cliente | Sin parámetros | 200 carrito propio con líneas, precios calculados, subtotal, total y moneda. |
| PUT /carrito/lineas/{variante_id} | Cliente | cantidad entera final mayor que cero | 200 carrito actualizado. Crear o sustituir una sola línea. Repetir el PUT con igual cantidad preserva su valor. |
| DELETE /carrito/lineas/{variante_id} | Cliente | ID de variante | 200 carrito recalculado. |
| POST /checkout | Cliente | Cabecera Idempotency-Key, carrito de sesión y modalidad recoleccion. Contacto de la cuenta. | 201 intento con id, estado, importe, moneda, vence_en y checkout_url si está disponible. Si el enlace aún se prepara, devolver null y consultar el intento. Reintento idéntico devuelve 200 con el mismo intento. |
| GET /checkout/intentos/{id} | Cliente | ID propio | 200 estado del intento, estado_pago, importe, vence_en, checkout_url si sigue disponible, pedido_id y folio si está confirmado. |
| POST /integraciones/shopify/webhook | Shopify | Cuerpo original y metadatos de autenticidad e identidad del evento acordados tras la prueba del proveedor. | 204 al registrar de forma durable el evento o reconocer el duplicado. Error transitorio antes de guardarlo permite reintento. |
| GET /mis-pedidos · GET /mis-pedidos/{id} | Cliente | Paginación en lista, ID propio en detalle | 200 lista o detalle con id, folio, fecha_pedido, líneas históricas, total, moneda, estado, estado_pago, sucursal e historial. |

Ejemplo de PUT /carrito/lineas/101 y respuesta 200. Los ID del contrato son ilustrativos.

```json
{"cantidad":1}
```

```json
{"data":{"lineas":[{"variante_id":101,"nombre":"Vestido midi de lino","talla":"CH","color":"Beige","cantidad":1,"precio_unitario":"1299.00","subtotal":"1299.00"}],"subtotal":"1299.00","total":"1299.00","moneda":"MXN"}}
```

Ejemplo de POST /checkout con cabecera `Idempotency-Key: compra-demo-0001` y respuesta 201. La URL ilustra el campo esperado. Shopify debe suministrar el destino efectivo. Precios, totales, ID de usuario, entrega a domicilio y selección de sucursal quedan fuera del cuerpo aceptado.

```json
{"modalidad":"recoleccion"}
```

```json
{"data":{"id":73,"estado":"pendiente_pago","estado_pago":"pendiente","importe":"1299.00","moneda":"MXN","vence_en":"2026-11-30T18:15:00Z","checkout_url":"https://checkout.example.invalid/prueba/73","pedido_id":null,"folio":null}}
```

Ejemplo de GET /checkout/intentos/73 tras confirmación autenticada.

```json
{"data":{"id":73,"estado":"confirmado","estado_pago":"aprobado","importe":"1299.00","moneda":"MXN","vence_en":"2026-11-30T18:15:00Z","checkout_url":null,"pedido_id":1042,"folio":"SIE-1042"}}
```

## Operación de tienda y administración

| Método y ruta | Permiso | Entrada | Resultado |
|---|---|---|---|
| GET /pedidos-pickup · GET /pedidos-pickup/{id} | Personal / Admin | estado, folio y paginación en lista | 200 bandeja o detalle con líneas por SKU, estado e historial del pedido. |
| PATCH /pedidos/{id}/estado | Personal / Admin | estado_esperado y nuevo_estado. En entrega, folio_presentado obligatorio. | 200 pedido actualizado. Se cotejan folio y estado antes de escribir el historial. |
| GET /inventario · GET /inventario/{variante_id} | Personal / Admin | sku, producto_id y paginación en lista | 200 variante, sku, existencia, reservado y disponible. |
| POST /inventario/{variante_id}/movimientos | Personal autorizado / Admin | Idempotency-Key y cuerpo con tipo entrada/salida, cantidad positiva y motivo | 201 movimiento y saldo. Reintento idéntico devuelve 200 con el mismo movimiento. |
| GET /admin/productos · GET /admin/productos/{id} | Admin | q, categoria_id, activo y paginación en lista | 200 lista o detalle administrativo, incluidos inactivos. |
| POST /admin/productos · PATCH /admin/productos/{id} | Admin | nombre, marca, categoria_id, activo, descripcion opcional. PATCH parcial. | 201/200 producto. |
| GET /admin/categorias · POST /admin/categorias · PATCH /admin/categorias/{id} | Admin | En escritura, nombre y activa. PATCH parcial. | 200 lista, 201 alta o 200 categoría editada. |
| POST /admin/productos/{id}/variantes · PATCH /admin/variantes/{id} | Admin | sku, talla, color, precio, sexo opcional. PATCH parcial. | 201/200 variante. El stock se gestiona con movimientos. |
| POST /admin/productos/{id}/imagenes · DELETE /admin/productos/{id}/imagenes/{imagen_id} | Admin | Alta multipart con archivo, texto alternativo y variante_id opcional. | 201 metadatos con id y URL, o 204 al retirar. La variante debe pertenecer al producto. |
| GET /admin/usuarios · GET /admin/usuarios/{id} · PATCH /admin/usuarios/{id} | Admin | q, rol, activo y paginación en lista. PATCH acepta rol y/o activo según política. | 200 lista, detalle o usuario actualizado. |
| GET /admin/roles | Admin | Sin parámetros | 200 catálogo de tres roles y permisos. |
| GET /admin/pagos · GET /admin/pagos/{id} | Admin | pedido_id, intento_id, estado, referencia y paginación en lista | 200 movimientos o detalle con importe, moneda, referencia, fecha, estado e identificadores vinculados. |

Ejemplo de PATCH /pedidos/1042/estado y respuesta 200.

```json
{"estado_esperado":"listo_para_recoger","nuevo_estado":"entregado","folio_presentado":"SIE-1042"}
```

```json
{"data":{"id":1042,"folio":"SIE-1042","estado":"entregado","ultimo_cambio":{"estado":"entregado","origen":"personal","usuario_id":8,"fecha":"2026-11-30T19:05:00Z"}}}
```

Ejemplo de POST /inventario/101/movimientos con clave de operación propia, y respuesta 201.

```json
{"tipo":"entrada","cantidad":2,"motivo":"Recepción de prendas"}
```

```json
{"data":{"movimiento_id":17,"variante_id":101,"existencia":5,"reservado":1,"disponible":4}}
```

## Estados y reglas de conciliación

| Recurso | Estados y transiciones |
|---|---|
| Pedido · aprobado U2 | `recibido → en_preparacion → listo_para_recoger → entregado`. Solo un pedido confirmado puede avanzar. El cambio usa el estado esperado y registra actor y fecha. |
| Intento · propuesto U3 | `pendiente_pago` pasa a `confirmado`, `rechazado` o `expirado`. Una aprobación tardía sin reserva válida o un importe discordante lleva el intento a `en_revision` para conciliación. |
| Pago · vocabulario interno propuesto | `pendiente`, `aprobado`, `rechazado`. Antes de conocer el resultado se muestra pendiente. El vencimiento de reserva pertenece al intento. Un cobro aprobado tardíamente puede coexistir con intento en revisión y pedido_id null. Validar la traducción de eventos Shopify a estos estados. |
| Reserva · propuesta U3 | `activa` pasa una sola vez a `consumida`, `liberada` o `expirada`. La creación del pedido y el consumo local deben ser atómicos. |

Un mismo evento repetido no crea otro pago, pedido, movimiento ni cambio de estado. Un rechazo fuera de orden no revierte una aprobación ya conciliada. El servidor compara importe, moneda, identidad del intento y resultado autenticado. La clave de idempotencia queda ligada al usuario, propósito y contenido de la operación. Reutilizarla con otro contenido produce conflicto. La selección del evento Shopify, su firma, el identificador externo, la resolución de pagos tardíos y la reserva de 15 minutos están pendientes de prueba. [Decisiones](decisiones-tecnicas.md)

## Errores y comportamiento de Angular

| HTTP | Código de aplicación ilustrativo | Acción de interfaz |
|---|---|---|
| 400 | solicitud_invalida | Corregir una petición malformada. |
| 401 | sesion_requerida | Solicitar login. En el callback de proveedor, rechazar una notificación sin autenticidad. |
| 403 | permiso_insuficiente | Mostrar que la operación requiere otro permiso. |
| 404 | recurso_no_encontrado | Mostrar recurso ausente, incluido el detalle de otro cliente. |
| 409 | stock_insuficiente, estado_en_conflicto, clave_reutilizada | Volver a consultar carrito, saldo o pedido y presentar el resultado actualizado. |
| 419 | csrf_o_sesion_vencida | Renovar CSRF y comprobar sesión antes de reintentar con la misma clave de operación. |
| 422 | validacion, folio_incorrecto | Marcar campos afectados y conservar los valores editables. |
| 429 | limite_de_solicitudes | Respetar Retry-After cuando se incluya. |
| 503 | proveedor_no_disponible | Conservar el intento y consultar su estado. Antes de una nueva compra, conciliar la existente. |

Ejemplo de respuesta 409 en checkout.

```json
{"error":{"codigo":"stock_insuficiente","mensaje":"Solo quedan 2 unidades de esta variante.","campos":{"cantidad":["Elige hasta 2 unidades."]},"variante_id":101}}
```

Los importes, datos de identidad y estados enviados por Angular nunca sustituyen el cálculo, sesión y comprobación de Laravel. Las respuestas de error omiten secretos, contraseñas y trazas internas.
