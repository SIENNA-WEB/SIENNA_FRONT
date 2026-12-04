# Alcance del MVP de SiennaWork

**S1-01 · Planeación de U3 · 24 de noviembre de 2026.** El MVP debe permitir comprar una variante de ropa, pagar en línea en el entorno de prueba, recoger el pedido en la única sucursal y consultar el mismo folio desde los tres perfiles. La aceptación exige que pedido, pago e inventario sigan siendo coherentes al recargar o repetir una notificación.

## Línea base y decisiones

- **Aprobado en U1/U2.** Tres perfiles, catálogo por variantes, preferencias, compra en línea, una sucursal pickup y cuatro estados operativos. Se mantienen las funciones, componentes visuales, navegación y diseño responsive de U1/U2. El README conserva el enunciado y la prioridad académica originales de cada requisito. [README y prototipos](../README.md) · [Rutas de U2](../src/app/app.routes.ts)
- **Propuesta U3.** Angular 22, Laravel 13, MySQL 8, REST en `/api/v1`, Sanctum con sesión por cookie y CSRF, MXN y una preferencia de talla, color y categoría por usuario. Natalia preparará imágenes de catálogo con IA y texto alternativo por prenda y color. La procedencia de las imágenes ya incluidas no se ha verificado. [Decisiones y modelo físico](decisiones-tecnicas.md)
- **Por validar.** Checkout Shopify de prueba, pickup sin alternativa de envío, confirmación del pago, sincronización con MySQL y reserva inicial de 15 minutos. La auditoría encontró pantallas Angular con datos en memoria y una base Laravel con SQLite local. Crear un pedido en la demo de Cliente no lo coloca en la bandeja de Personal. [Compra demo](../src/app/services/compra-demo.service.ts) · [Operación demo](../src/app/services/operacion-demo.service.ts)

## Pantallas, recorridos y entidades

| Perfil y pantallas | Recorrido esperado | Entidades que intervienen |
|---|---|---|
| Cliente · registro, login y perfil | Registrar cuenta de cliente → iniciar sesión → editar datos y preferencias → recargar → cerrar sesión. Una credencial inválida o una cuenta inactiva impide el acceso. | Usuario, Roles, Preferencias |
| Cliente · catálogo y detalle | Explorar sin sesión → buscar y combinar filtros → abrir galería → seleccionar talla/color → comprobar cantidad disponible. El agotado continúa visible en detalle, con compra bloqueada. | Categoría, Producto, Variantes, ImagenProducto, Inventario |
| Cliente · personalización | Con sesión, marcar o retirar favoritos → visitar un detalle → ver recientes, relacionados y «Para ti». Propuesta de reglas: relacionados por categoría o etiqueta y recomendaciones por preferencia o favoritos, limitadas a productos publicados. | Preferencias, Favoritos, VistaReciente, Etiquetas, Producto_Etiquetas, Producto |
| Cliente · carrito, checkout, resultado y «Mis pedidos» | Identificarse → elegir variante → modificar cantidades → comprobar total MXN y sucursal → iniciar intento → pagar en Shopify de prueba → regresar y consultar resultado verificado → abrir folio e historial. Rechazo o vencimiento informa cómo continuar. | Carrito, LineaCarrito, IntentoCompra, Reservas, Pago, Pedido, LineaPedido, HistorialEstado, Inventario |
| Personal · acceso, perfil, bandeja, detalle, preparación y entrega | Entrar con rol operativo → localizar pedido recibido → preparar → marcar listo → cotejar folio en mostrador → entregar. El cliente ve las transiciones sobre su pedido. | Usuario, Roles, Pedido, LineaPedido, HistorialEstado |
| Personal · inventario | Buscar variante por SKU → consultar existencia/reservado/disponible → con permiso, registrar entrada o salida y motivo → comprobar disponibilidad actualizada en catálogo. | Variantes, Inventario, Movimiento, Usuario |
| Administrador · inicio, perfil, catálogo, categorías, imágenes, variantes e inventario | Crear categoría/producto → asociar imágenes → registrar variante y precio → cargar stock mediante movimiento → publicar → comprobar el catálogo → desactivar y conservar los pedidos históricos. | Categoría, Producto, Etiquetas, Producto_Etiquetas, ImagenProducto, Variantes, Inventario, Movimiento |
| Administrador · pedidos, usuarios, roles y pagos | Revisar bandeja/detalle → consultar historial → administrar transición autorizada. En el alcance SHOULD, buscar usuario, cambiar rol/estado permitido y consultar el movimiento de pago por pedido o intento. | Usuario, Roles, Pedido, LineaPedido, HistorialEstado, Pago, IntentoCompra |

**Rutas Angular de referencia.** Cliente usa `/registro`, `/login`, `/perfil`, `/catalogo`, `/producto/:id`, `/carrito`, `/checkout` y `/pedidos`. Personal y Administración reutilizan `/personal` y `/administracion` con sección y detalle. Las altas de catálogo, edición de categorías y estados del retorno del pago deben completar las vistas existentes respetando sus patrones de diseño. [Pantallas Angular](../src/app/pages)

## Trazabilidad funcional y aceptación

MUST delimita el flujo obligatorio. SHOULD conserva funciones del alcance U1/U2 que entran según capacidad antes del cierre funcional. La persistencia y los permisos se verifican con usuarios distintos y tras una nueva lectura de la API.

| RF | Prioridad | Pantalla y criterio observable |
|---|---|---|
| RF-01 | MUST | Registro válido crea una sola cuenta Cliente con correo único. |
| RF-02 | MUST | Login acepta credenciales válidas y rechaza las inválidas. |
| RF-03 | MUST | Laravel deniega operaciones fuera del rol y el cliente solo accede a sus recursos. |
| RF-04 | MUST | Perfil conserva los datos personales editados tras recargar. |
| RF-05 | MUST | Catálogo público muestra solo productos habilitados de categorías activas. |
| RF-06 | MUST | Detalle identifica producto, categoría, galería, precio, variantes y disponibilidad. |
| RF-07 | MUST | Seleccionar categoría devuelve solo sus productos publicados. |
| RF-08 | MUST | El detalle permite seleccionar una combinación talla/color registrada. |
| RF-09 | MUST | La búsqueda devuelve artículos coincidentes o un estado vacío comprensible. |
| RF-10 | MUST | Categoría, variante y rango de precios filtran de forma combinable. |
| RF-11 | MUST | Carrito y checkout revalidan disponibilidad. Dos clientes no pueden confirmar la última unidad. |
| RF-12 | MUST | Perfil recupera la talla, el color y la categoría preferidos del usuario. |
| RF-13 | SHOULD | Marcar dos veces el mismo favorito conserva una fila. Retirarlo actualiza la lista. |
| RF-14 | SHOULD | Abrir un producto identificado registra una visita real en los recientes del cliente. |
| RF-15 | SHOULD | Detalle ofrece productos publicados relacionados por regla explicable y excluye el actual. |
| RF-16 | SHOULD | «Para ti» cambia al cambiar la preferencia o los favoritos usados por la regla. |
| RF-17 | MUST | Agregar variante disponible produce una línea del carrito de ese cliente. |
| RF-18 | MUST | Cambiar cantidad o quitar una línea recalcula totales del servidor. |
| RF-19 | MUST | Checkout muestra resumen y pickup único y rechaza carrito vacío o información obligatoria incompleta. |
| RF-20 | MUST | El flujo de prueba admite pago aprobado o rechazado y comunica el resultado verificado. |
| RF-21 | MUST | Un pago aprobado conserva referencia e identifica el intento y pedido correspondientes. |
| RF-22 | MUST | La confirmación crea un solo pedido, folio y líneas con sus cantidades y precios históricos. |
| RF-23 | MUST | «Mis pedidos» devuelve únicamente pedidos propios con estado e historial persistentes. |
| RF-24 | MUST | Personal encuentra por estado o folio el pedido pagado del cliente. |
| RF-25 | MUST | Avanzar por los cuatro estados registra actor, fecha y transición permitida. |
| RF-26 | MUST | Tras la preparación, «Listo para recoger» aparece en bandeja y seguimiento. |
| RF-27 | MUST | El folio correcto permite entregar un pedido listo. Un folio distinto o un segundo intento no genera otra entrega. |
| RF-28 | MUST | Personal autorizado ajusta stock por SKU con motivo. El saldo nunca queda por debajo de las unidades reservadas. |
| RF-29 | MUST | Administrador crea, edita, activa y desactiva productos y categorías y gestiona sus imágenes. El catálogo refleja la publicación. |
| RF-30 | MUST | Administrador mantiene SKU único, talla, color, precio y existencias por variante. |
| RF-31 | MUST | Administrador consulta y gestiona pedidos con el mismo historial que Personal. |
| RF-32 | SHOULD | Administrador modifica un rol o estado permitido y el siguiente acceso aplica el permiso efectivo. |
| RF-33 | SHOULD | Consulta administrativa devuelve referencia, estado e importe del pago real de prueba vinculado al pedido. |

## Trazabilidad de calidad

| RNF | Aceptación durante el Sprint 3 |
|---|---|
| RNF-01 | Comprar y entregar en móvil y escritorio sin perder controles, folio o totales. |
| RNF-02 | En ficha y carrito se distinguen prenda, variante, precio MXN y disponibilidad. |
| RNF-03 | Comparar navegación, etiquetas y acciones equivalentes con U2 en los tres perfiles. |
| RNF-04 | Tras ajustar o reservar la última unidad, API y catálogo presentan el saldo correcto. |
| RNF-05 | Verificar acceso denegado entre roles y al consultar un pedido ajeno. |
| RNF-06 | Comprobar hash en almacenamiento y ausencia de contraseñas en respuestas y evidencias. |
| RNF-07 | Probar concurrencia, rechazo, repetición y pago tardío. Pedido, reserva y pago permanecen conciliables. |
| RNF-08 | Seguir una compra desde Angular hasta Laravel y MySQL y comprobar dónde se valida cada regla. |
| RNF-09 | Acceder al entorno acordado y recorrer inicio, catálogo y API durante prueba y demostración. |
| RNF-10 | Un cliente puede elegir variante, pagar y localizar su folio con las instrucciones visibles. |
| RNF-11 | Validación, sesión vencida, stock insuficiente y pago pendiente o rechazado ofrecen un mensaje y acción comprensibles. |

## Catálogo de prueba

Usar las siguientes prendas y saldos del catálogo de Cliente como juego reproducible para las primeras pruebas. Los importes actuales están en el producto demo. En la propuesta física el precio pertenece a cada variante. Los SKU e identificadores externos deben acordarse antes de importar. [Fuente de los valores](../src/app/data/productos-demo.ts)

| Prenda | Categoría | Precio MXN | Variantes y existencias iniciales |
|---|---|---:|---|
| Vestido midi de lino | Mujer | 1299.00 | Beige CH 3, M 0, G 2. Negro CH 2, M 4. |
| Camisa de algodón | Hombre | 899.00 | Blanco CH 4, M 7, G 3, XG 0. |
| Conjunto casual infantil | Infantil | 749.00 | Azul 4 con 2, 6 con 4, 8 con 0, 10 con 2. |
| Blusa de manga larga | Mujer | 699.00 | Negro CH 3, M 5, G 0. |

Para la prueba de concurrencia, preparar aparte una variante con existencia 1 y reservado 0. Dos sesiones deben obtener como máximo una reserva efectiva. Repetir la aprobación de su pago debe dejar un pedido y un único descuento. Los cinco registros del panel operativo U2 usan otra numeración. La carga futura deberá vincular cada pantalla al mismo ID de variante.

## Límites, dependencias y calendario

Quedan fuera el envío a domicilio, la operación multisucursal, el cobro en producción, los reportes avanzados y el aprendizaje automático. Las mejoras SHOULD conservan su trazabilidad aunque se difieran. Condicionan el flujo completo el acceso a la tienda de prueba, el enlace variante–Shopify, la dirección y horario de la sucursal, el despliegue apto para cookies y un medio verificable de notificación. Un pago simulado local solo acredita la interfaz. [Bloqueos y responsables](decisiones-tecnicas.md) · [Plan de trabajo](backlog-mvp.md)

**Sprint 1:** 24–26 de noviembre. **Sprint 2:** 27–30 de noviembre, incluidos sábado 28 y domingo 29. **Cierre funcional:** 30 de noviembre. **Sprint 3:** 1–3 de diciembre, dedicado a pruebas, correcciones y documentación. **Entrega oficial:** viernes 4 de diciembre de 2026. Natalia lidera frontend, diseño, imágenes y documentación. Miguel lidera backend, base de datos, API y Shopify. Ambos prueban y revisan el trabajo del otro.
