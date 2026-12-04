# V6.4.2 — Continuidad de sesión al recargar

- Backend 39da88c: Sanctum emite tokens Bearer con expiración de un día. El frontend conserva temporalmente solo el token en sessionStorage, por pestaña, después de validar /auth/me. No se almacena contraseña, perfil, rol ni challenge MFA.
- Al arrancar Angular espera la comprobación de /auth/me antes de iniciar navegación; ante rechazo o error, elimina token y no concede acceso. Cerrar sesión y recibir 401/419 borran el token. No se crea otro token al recargar.
- Sesiones nuevas envían device_name (navegador y sistema aproximados); las anteriores conservan su etiqueta. Fechas en zona local del navegador.
- Seguridad: sessionStorage es accesible por JS y vulnerable a XSS; es solución provisional de integración, no almacenamiento seguro equivalente a cookie HttpOnly. Para producción, coordinar con backend sesión/cookie HttpOnly Secure SameSite, CSRF y HTTPS. No almacenar en localStorage. Una pestaña duplicada/restaurada por navegador puede heredar el token; para probar sesiones independientes iniciar sesión por separado en incógnito.
- Revocación remota se detecta al hacer solicitud autenticada o recargar; no hay detección push instantánea.
- Prueba manual: iniciar sesión, recargar /perfil y /cuenta-conectada, comprobar carrito y favoritos, cerrar sesión y recargar; revocar sesión de incógnito y recargar esa ventana.
