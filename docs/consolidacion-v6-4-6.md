# Consolidación V6.4.6 — Hotfix Shopify

Base exacta frontend `9b94817` (9b948174e3167687ae65b12a8de7753cdb2e76fc), backend auditado `2193e4a` (2193e4aa941ba90b8e4851bbb5d7a98d3918d1e9). Sustituye V6.4.5, V6.4.4 y V6.4.3 como parche acumulado sobre esta base.

- Conserva la validación y prueba del nuevo hotfix que rechaza URLs a la portada Shopify.
- Integra perfil, preferencias, retiro gratuito en tienda (2–4 días), y consulta de estados de pago conforme a Laravel.
- Incluye proxy local para API y storage; no cambia configuración remota de Vercel.
- No modifica Laravel, imágenes, base de datos ni Shopify alojado.
- Verificar `git rev-parse --short HEAD` antes de aplicar; respaldar cambios locales sin commit. No aplicar encima de versiones posteriores sin revisión.
- Validar suite Angular, build, migraciones pendientes en entorno local, checkout de prueba y webhook. No ejecutar importaciones ni reconciliación sobre datos reales sin revisar.
