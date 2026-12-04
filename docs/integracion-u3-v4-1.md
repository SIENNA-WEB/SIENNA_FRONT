# V4.1 — Style Studio + autenticador TOTP

Parche incremental: instalar sobre Style Studio V2 e Integración V4. No modifica Laravel, ni instala dependencias.

## Contrato propuesto (pendiente de confirmar con el backend)
Todas las rutas bajo `/api/v1`, con el token Bearer de V4. El servidor debe aplicar autenticación, autorización, rate limiting y reautenticación. Respuestas de secretos/QR/códigos: `Cache-Control: no-store`.

| Método | Ruta | Entrada | Respuesta |
|---|---|---|---|
| GET | /auth/mfa/status | — | `{enabled:boolean,pending?:boolean}` |
| POST | /auth/mfa/setup | `{password}` | `{qr_png_base64:string}` (PNG base64 sin prefijo, secreto generado en servidor) |
| POST | /auth/mfa/confirm | `{code}` | `{enabled:true,recovery_codes?:string[]}` |
| POST | /auth/mfa/disable | `{password,code}` | `{enabled:false}` |
| POST | /auth/mfa/recovery-codes | `{password,code}` | `{recovery_codes:string[]}` |
| POST | /auth/mfa/verify | `{challenge_id,code}` o `{challenge_id,recovery_code}` | token solo tras verificación válida |

El servidor debe cifrar el secreto TOTP, generar QR de `otpauth://`, invalidar códigos de recuperación al usarlos o regenerarlos, limitar intentos, proteger los challenges contra reutilización, evitar registrar secretos y no emitir credenciales antes de completar MFA. La política de MFA obligatorio de empleados/admin debe imponerse en backend; este parche no la impone. No hay QR ficticio, código maestro ni secreto en localStorage. La interfaz muestra QR y códigos en memoria mientras está abierta; ocultarlos no invalida el alta pendiente en el servidor.

## Pruebas
- Ver los cuatro accesos de navegación en escritorio y móvil; abrir Style Studio en los tres Homes.
- Generar un look, revisar variantes, guardar y abrir miniaturas, añadir a bolsa.
- En /cuenta-conectada: con backend compatible, iniciar sesión, consultar estado, configurar QR, escanear, verificar, ocultar códigos, cerrar sesión, volver a entrar con TOTP y probar recuperación.
- Verificar rechazo de código inválido y autorización del servidor. No usar capturas con QR ni códigos reales como evidencia.
- Ejecutar npm.cmd test -- --watch=false y npm.cmd run build -- --configuration development.

La integración real queda pendiente hasta que exista el contrato de Laravel.
