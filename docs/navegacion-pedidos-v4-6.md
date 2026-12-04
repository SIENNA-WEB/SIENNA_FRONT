# V4.6 — Retorno contextual de Mis pedidos

Parche incremental sobre V4.5. Los enlaces desde Mi cuenta y la confirmación demo del checkout transmiten `origen=cuenta` y `origen=compra` respectivamente. Mis pedidos usa solamente destinos internos predefinidos: `/perfil` para cuenta y `/catalogo` en los demás casos. La ruta directa sin parámetro permite regresar a la tienda. No se modifica ningún pedido, carrito, API, autorización, dato de sucursal ni método de pago. La selección del origen es solo de presentación y no constituye un permiso.

Prueba manual: sin recargar, desde Mi cuenta abrir los pedidos y volver al perfil; después confirmar una compra demo y abrir el seguimiento. El botón debe decir Continuar comprando y abrir el catálogo. Comprobar también `/pedidos` y cambios de origen. Se incluyen cuatro pruebas de navegación.
