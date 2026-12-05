# V6.4.3 — Perfil editable y preferencias reales

Base: frontend V6.4.2, backend 6f4d941.

- PATCH /api/v1/auth/me: nombre, primer y segundo apellido, teléfono; el correo y el rol no son editables. El perfil local cambia únicamente con respuesta válida del servidor.
- GET y PUT /api/v1/me/preferences: listas de tallas, colores, categorías (colección seguida de subcategorías), estilos y ocasiones; min_budget=0 porque el cuestionario no tiene mínimo, max_budget definido por el cliente. Las preferencias se consultan por cuenta y se guardan mediante acción explícita en paso 4; se pueden recuperar con «Cargar mis preferencias». No se atribuyen tallas a superior/inferior automáticamente porque el contrato no distingue ambos tipos.
- Style Studio utiliza catálogo comercial en modo real. No se sincronizan looks guardados con el servidor; siguen siendo locales por pestaña. No se habilita agregar look completo ni confirmar pedidos.
- Mi cuenta muestra preferencias recibidas y recomendaciones con los datos actuales del catálogo, usando una selección general si no hay combinaciones.
- La migración 2026_12_04_083152_extend_preferences_table agrega columnas nullable sin borrar preferencias existentes. La edición de la migración anterior de pedidos es de formato. Revisar migraciones pendientes y respaldar BD antes de migrar. No ejecutar migrate:fresh ni reseed.
- Verificación local del parche: ngc --noEmit y tsc -p tsconfig.spec.json --noEmit correctos. Siete pruebas nuevas; ejecución de la suite y prueba HTTP real pendientes en la máquina de integración.
