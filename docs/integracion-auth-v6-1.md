# V6.1 — Compatibilidad de autenticación Laravel

Base frontend: V5.1, commit e1d45f6. Contrato inspeccionado: backend 6e61311 (main). No cambia backend, dependencias, catálogo, base de datos ni rutas de comercio.

## Contrato confirmado por código

- `POST /api/v1/auth/register`: `name` (máx. 35), `last_name` (obligatorio, máx. 30), `second_last_name` (opcional, máx. 35), `email` (máx. 50), `phone` (opcional, 10 dígitos), `password` (8–72), `password_confirmation`. Laravel asigna el rol `customer`; el cliente no envía roles. Devuelve 201 con `message` y `user`.
- `POST /api/v1/auth/login`: correo y contraseña. Devuelve token Bearer y usuario. El servicio conserva su validación posterior de `GET /api/v1/auth/me` y token únicamente en memoria.
- `POST /api/v1/auth/logout`: revoca el token actual. La respuesta esperada es 204.
- `GET /api/v1/auth/me`: devuelve directamente el usuario con nombre, apellidos, teléfono, correo, rol y estado.

El error de registro observado es consistente con el apellido obligatorio ausente. Se presentan errores 422 por campo. La página de registro histórica conserva la demostración y enlaza al registro conectado. El perfil conectado muestra los datos personales reales recibidos, sin mezclar datos de demostración.

## Comprobaciones

1. Con Laravel y Angular activos, visitar `/cuenta-conectada`, elegir Registrarme, ingresar datos ficticios con correo único y ambos campos de contraseña iguales; teléfono opcional de 10 dígitos. Verificar 201 en la red del navegador. No compartir tokens ni contraseñas en capturas.
2. Iniciar sesión con el correo recién registrado; verificar `POST /auth/login` y `GET /auth/me` 200. Ir a Mi cuenta y revisar datos personales. Cerrar sesión y comprobar que el acceso conectado desaparece.
3. Probar las tres cuentas locales del seeder; comprobar rol y acceso al panel correspondiente. Los paneles siguen usando datos demo; no constituyen integración operativa real. No exponer el ambiente local.
4. `npm.cmd test -- --watch=false` (141 casos esperados, 4 nuevos) y `npm.cmd run build -- --configuration production`.

## Alcance y límites

Compilación Angular (ngc) y comprobación TypeScript app/spec realizadas sobre fuentes V5.1 reconstruidas de los parches. Pruebas completas de Vitest y build final pendientes de ejecución en el equipo de integración. No se ha ejecutado un registro real desde aquí. MFA, recuperación, multisesiones, cambio de contraseña, Shopify y operaciones comerciales siguen requiriendo endpoints/validación del backend. No se habilitaron simulaciones de autenticación real.
