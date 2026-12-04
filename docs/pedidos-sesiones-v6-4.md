# V6.4.1 — Historial de pedidos y sesiones

Compatible con frontend V6.3.6 (77ae8f8) y backend 39da88c.

- GET /api/v1/my/orders?page=N y GET /api/v1/my/orders/{id}: solo lectura, autenticación customer, sin datos demo.
- GET /api/v1/auth/sessions devuelve items; DELETE /api/v1/auth/sessions/{id} revoca una sesión; DELETE /api/v1/auth/sessions/others revoca las demás.
- Mi cuenta conserva la distribución visual y muestra los pedidos recientes; la bolsa muestra datos del cliente autenticado.
- No se llama a orders/prepare ni se habilita Shopify desde el flujo normal. Reservas e idempotencia pendientes. No se generan pedidos ficticios.
- Validar en local: iniciar sesión, consultar historial (puede estar vacío), abrir detalle si ya existe un pedido, iniciar sesión en otra pestaña y revocarla desde Seguridad; comprobar que la sesión actual permanece y que la otra recibe 401 en una consulta posterior. No usar cuentas de producción.
- 5 casos nuevos de contrato HTTP. La ejecución completa en Windows y la validación manual siguen pendientes.
