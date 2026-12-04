# V4 — Preparación de integración Laravel y Shopify

## Estado y alcance
- Base: SIENNA_FRONT_U3_Actual + Style Studio V1 + V2. Este parche es incremental sobre esa base.
- La API revisada en SIENNA_BACK_Actual.zip expone health y user; las rutas restantes de este documento proceden de la hoja CONTRATO API de SiennaWork_Plan_Integral.xlsx y **no se han confirmado con un servidor real**.
- Acceso conectado separado de las pantallas demo. No se promueve la demo a producción, ni se protege mediante una sesión ficticia. Los paneles demo y sus pruebas se mantienen sin cambios.
- La cuenta conectada utiliza un token Bearer en memoria y valida el perfil mediante /auth/me. No se almacena contraseña ni token en localStorage. Al recargar debe iniciarse sesión de nuevo. No activar producción sin revisar la estrategia final de Sanctum y permisos del servidor.
- MFA verifica un challenge emitido por Laravel. Alta TOTP/QR, códigos de recuperación y pregunta secreta no están implementados aquí. SMS/llamada necesitan proveedor real/sandbox. El formulario reset acepta un token entregado por el servidor/proveedor; enlace automático de correo aún pendiente.
- El checkout conectado solo usa carrito del servidor y rol customer. No importa IDs ni precios demo. El nuevo checkout abre Shopify en otra pestaña para conservar la sesión en memoria. Al volver, se consulta manualmente el estado por referencia. Nunca se confirma un pago por la redirección.
- No se han cambiado archivos del backend, ni agregado credenciales, ni procesado pagos reales.

## Arranque Windows
1. Ejecutar el backend actualizado en 127.0.0.1:8000 (Mike confirma entorno y configuración).
2. `npm.cmd start -- --proxy-config proxy.integracion.json`
3. Abrir `/cuenta-conectada` y usar Comprobar conexión Laravel.
4. Abrir `/pago-conectado` después de autenticarse como cliente de prueba. El carrito del servidor se debe cargar previamente por sus endpoints; el catálogo/carrito demo no están conectados aún.
5. En producción el proxy de Angular no aplica: configurar reverse proxy HTTPS mismo origen para `/api/` y SPA fallback; confirmar seguridad y despliegue con Mike.

## Contrato provisional a confirmar con Mike
| Método y ruta (prefijo /api/v1) | Request asumido | Response asumido |
|---|---|---|
| GET /health | — | {status:"ok"} |
| POST /auth/login | email,password | {token} o {mfa_required:true,challenge_id} |
| POST /auth/register | name,email,password,password_confirmation | 201 |
| GET /auth/me | Bearer | {id,name,email,role:"customer" / "employee" / "admin"} o role:{name} |
| POST /auth/logout | Bearer | 204 |
| POST /auth/mfa/verify | challenge_id,code | {token} |
| GET /auth/sessions | Bearer | {sessions:[{id,device,last_active_at,current}]} |
| DELETE /auth/sessions/:id | Bearer | 204 |
| POST /auth/forgot-password | email | 202 genérico |
| POST /auth/otp/send | email,channel:sms/voice | 202 genérico |
| POST /auth/otp/verify | email,channel,code | {reset_token} |
| POST /auth/reset-password | email,token,password,password_confirmation | 200/204 |
| GET /cart | Bearer | {items:[{id,variant_id,qty,name}],totals:{total,currency}} |
| POST /orders/prepare | delivery_method:"pickup" | {order_ref,pending} |
| POST /orders/:ref/checkout | Bearer | {checkoutUrl} |
| GET /orders/:ref/status | Bearer | {status,payment_status} |

Las envolturas JSON, nombres de campos, role y estados (paid/pending/failed/declined/unpaid/cancelled) son supuestos de integración, no contrato final. Requerir idempotencia real de creación del pedido y checkout en Laravel. Si preparar falla con resultado incierto no se reintenta automáticamente. Si se configura dominio de checkout personalizado, añadir su hostname exacto tras comprobarlo con Mike. No aceptar URLs proporcionadas por el cliente.

## Pruebas / evidencia (no marcar aprobadas sin ejecución)
- Ejecutar `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration development`.
- Ejecutar `npm.cmd run build -- --configuration production` y corregir presupuestos de estilos si hay errores; no se cambiaron límites.
- Cobertura: `npm.cmd test -- --watch=false --coverage`. Si falta @vitest/coverage-v8, instalar versión compatible con vitest (5.0.3 en lock actual) y guardar package-lock. No se cambió lock ni se inventó porcentaje.
- CI: workflow frontend-quality.yml ejecuta pruebas y builds, pendiente ejecución real en GitHub; Node 24 debe cumplir engine de Angular (>=24.15 dentro de rama 24).
- Comprobar acceso correcto/incorrecto, MFA challenge y código incorrecto, recuperación, revocación de sesión, 401/403, carrito vacío, precio/stock cambiado, rechazo de URL ajena, pago pendiente/rechazado/confirmado y propiedad de pedido en API. Documentar resultado real.

## Pendientes que bloquean entrega integrada
- Confirmar rutas reales con Mike, CORS/CSRF según modo de sesión, modelos y datos reales. Conectar catálogo, carrito, perfil, favoritos, recomendaciones, usuarios, inventario, pedidos y pagos de paneles. Migrar UI demo a APIs con guardas por rol; hoy siguen en demo deliberadamente.
- Alta TOTP, recuperación completa por cuatro métodos según rúbrica, manejo de permisos reales, expiración/renovación de tokens, protección de rutas y pruebas de seguridad backend.
- Configuración Shopify pickup y tienda sandbox, sincronización de variantes, webhooks HMAC/idempotencia, estados financieros reales, devolución/cancelación, stock y pago confirmados por servidor.
- Pruebas E2E, cobertura, documentación final, despliegue HTTPS, logs, evidencias y aprobación de PR.
