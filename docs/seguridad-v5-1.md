# V5.1 — Control de acceso del frontend

Base: V4.6, commit f686052 (las dependencias no se reemplazan).

- Las rutas de administración y personal exigen el rol exacto del perfil obtenido de Laravel; no se aceptan roles por URL o almacenamiento local. Pago conectado exige cliente.
- El backoffice continúa usando exclusivamente datos ficticios. Para probarlo sin Laravel: `/cuenta-conectada` > Administrador demo / Personal demo (solo `ng serve` de desarrollo). La elección vive en memoria, no permite llamar API privada y se elimina al salir o al intentar acceso real. El build optimizado no permite este modo operativo demo. Catálogo y flujo de compra demo público se mantienen, con sus avisos existentes.
- Tras login/MFA iniciado por una guarda o el enlace de login conectado, se redirige al panel del rol autenticado. El pago requiere cliente. Desde la pantalla de seguridad abierta directamente se conserva la gestión de cuenta. No se aceptan destinos externos.
- Respuestas 401/419 autenticadas limpian la sesión local; 403 no destruye la sesión. Las respuestas tardías de otra generación de sesión se descartan. No se reintenta una operación comercial automáticamente. No se almacena el token en localStorage.
- Cambio de contraseña: contrato **propuesto**, `PUT /api/v1/auth/password`, JSON `current_password`, `password`, `password_confirmation`, bearer token. Validar con Mike. Tras éxito se cierra el acceso local y se exige login. Laravel debe validar contraseña actual, revocar sesiones según política y aplicar rate limit.
- Se mantiene recuperación por email/SMS/llamada y MFA de V4.1; siguen sujetos a endpoints/proveedores reales. Pregunta secreta pendiente: no usarla como único factor de recuperación; requiere diseño de verificación adicional del servidor. No se simula una recuperación exitosa.
- No se implementa interceptor global: `IntegrationApi` centraliza todas sus llamadas y maneja errores sin afectar recursos ajenos ni filtrar tokens. La guarda es control de navegación, no una frontera de seguridad: Laravel debe aplicar middleware, políticas, MFA, expiración/revocación, autorización por recurso y registro de auditoría. Todavía no se integran los paneles con API real.

## Validar
`npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration production`.
Probar URL directa, rol incorrecto, MFA pendiente, checkout conectado, salir de panel demo, acceso directo después de salir. No publicar `ng serve`.
