# V6.3.2 — Favoritos y bolsa conectada

Base frontend: V6.3.1 (147 pruebas aprobadas en el equipo de Natalia). Contrato revisado contra SIENNA_BACK 0d20cb6 / 6e61311, no commits posteriores. No altera Laravel, migraciones, dependencias ni el catálogo importado.

## Flujo
1. Iniciar sesión customer en `/cuenta-conectada` (token en memoria).
2. En `/catalogo`, activar catálogo conectado. Los corazones guardan favoritos por `product_id` real; DELETE usa el ID del favorito. Los favoritos se recuperan al activar catálogo con sesión customer.
3. Abrir una prenda, seleccionar variante y cantidad, agregar. POST `/cart/items` recibe `variant_id` y `qty`. La bolsa conectada `/bolsa-conectada` usa el total del servidor. PATCH y DELETE usan ID de variante, como define el controlador actual.
4. Cambiar cantidad o eliminar; en caso de fallo se exige consultar el estado antes de repetir. Los datos de sesión se reinician al cambiar de cuenta. No se generan pedidos, reservas ni pagos.
5. Volver a demo explícitamente para probar los flujos demo. Los datos no se sincronizan entre modos. El perfil real enlaza la bolsa; los favoritos reales se muestran en el panel del encabezado en modo conectado. Style Studio y backoffice permanecen demo. La activación del catálogo y el token son de memoria, no sobreviven a F5: iniciar sesión y activar catálogo otra vez para comprobar persistencia del servidor.

## Validación
Se agregan 10 casos de prueba (7 servicio, 3 contrato HTTP). Ejecutar `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration production` en el equipo de desarrollo. Compilación Angular y TypeScript comprobadas; pruebas completas pendientes. Comprobar manualmente persistencia al salir y volver a acceder, modificación/eliminación, rechazo por stock y aislamiento entre cuentas. Los nuevos commits del backend aún no se han inspeccionado; validar antes de actualizarlos.
