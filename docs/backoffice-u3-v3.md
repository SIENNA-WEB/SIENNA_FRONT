# Backoffice U3 · V3.1 funcional y revisión de cierre

Parche acumulativo sobre `SIENNA_FRONT_U3_Actual.zip` + V2. No modifica Laravel, dependencias, archivos de configuración ni recursos gráficos. Conserva el sidebar y la identidad aprobada. Los cambios de demostración se pierden al recargar o abrir otra pestaña.

## Reglas de operación
- Productos: información comercial, estado publicado/inactivo, composición y guía opcionales, fotografías por color/vista, variantes únicas por talla/color, precio y alta inicial de stock. Las variantes registradas mantienen identidad y existencias; no se retiran con stock positivo. Cambios de stock en Inventario.
- Categorías: las tres secciones principales Mujer/Hombre/Infantil se mantienen por las rutas comerciales existentes. Alta, renombre (ID estable) y retiro de subcategorías vacías; no se retiran categorías con prendas asignadas. Se comparte la taxonomía con los formularios, catálogo y menú.
- Inventario: unidades disponibles, variantes sin stock, stock bajo provisional de 1 a 5 y normal de 6 o más. Ajuste entero con motivo, sin saldos negativos, historial de antes/después, fecha y actor de demostración. Admin y personal comparten el mismo servicio. No se muestran unidades exactas al cliente.
- Usuarios: alta de personal en demo, datos y estado, roles fijos Cliente/Personal/Administrador, correos únicos, sin conversión entre cliente y cuenta interna, último administrador activo protegido. No hay contraseña, invitación, autenticación ni guardas reales.
- Pagos: consulta de transacciones simuladas asociadas a pedidos, no cobros ni reembolsos. Se actualizaron las cuatro órdenes iniciales ficticias para usar prendas/tallas/precios del catálogo, y se incluyó el pago demo de la orden entregada. El inventario inicial se considera saldo disponible después de esas órdenes históricas.
- Checkout: verifica disponibilidad, reconfirma si cambió el precio, registra pedido y pago simulado, descuenta disponible una sola vez al confirmar. El seguimiento del cliente refleja estados de operaciones. El empleado avanza Recibido → En preparación → Listo para recoger → Entregado. La entrega exige folio coincidente (`SIENNA-DEMO-1044` para el ejemplo inicial). Sin doble descuento al entregar. La interfaz muestra el folio de prueba; no equivale a seguridad real.
- Roles: matriz informativa, asignación en Usuarios. No duplica mantenimiento de roles ni permisos configurables. No hay envíos, POS, multi-sucursal ni devoluciones añadidas al MVP.

## Verificación manual (misma pestaña, sin recargar)
1. `/administracion/categorias`: agregar Chamarras a Mujer, renombrar, crear o reasignar una prenda y comprobar que no se puede retirar la subcategoría asociada.
2. `/administracion/productos`: filtrar categoría y estado, paginar, editar precio, guardar; verificar catálogo. Para regresar a tienda usar enlaces internos o navegación del router; pegar una URL en barra puede reiniciar la sesión.
3. `/administracion/inventario`: filtrar agotadas, ajustar +2 con motivo, comprobar movimiento; intentar ajuste negativo mayor que saldo. Personal usa la misma pantalla sin acciones comerciales.
4. `/administracion/usuarios`: alta de personal; intentar correo duplicado; editar estado o rol. No permite desactivar al último administrador activo.
5. Checkout: añadir variante disponible, confirmar compra simulada, consultar Mis pedidos y anotar folio. Navegar en la misma sesión a personal, preparar, marcar listo, verificar folio incorrecto y correcto. Ver historial y estado del cliente. Verificar que la transacción aparece en pagos y que el descuento de existencias fue único.
6. Ejecutar `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration development`.

## Validación del parche
- ngc con tsconfig.app.json --noEmit: correcto.
- tsc con tsconfig.spec.json --noEmit: correcto.
- Sass de backoffice.scss: correcto.
- Prueba directa de servicios reales (Angular Injector + Node): correcta, incluyendo categorías, movimiento de stock, usuarios, actualización de precio, checkout, transacción y folio de entrega.
- Cinco casos de prueba Vitest adicionales en backoffice-v3.spec.ts. Suite completa y build de CLI pendientes: el Node disponible en el entorno de preparación (22.16.0) no cumple el mínimo de Angular CLI 22 instalado. Validación visual en navegador local pendiente.

## Pendiente de integración
Persistencia real, autorización/identidad real, vinculación de usuarios registrados con autenticación, API de Laravel, inventario transaccional/reservas, pagos reales y webhooks, manejo de cancelaciones y reversión según contrato acordado. No sustituir la lógica del backend con datos de prueba.

## Revisión V3.1 (cierre del 1 de diciembre)
- Se impide confirmar una entrega por la función genérica de cambio de estado; solo `confirmarEntrega` permite pasar a Entregado después de verificar el folio.
- El motivo de ajuste de inventario es obligatorio también en la firma del servicio; se actualizaron las pruebas anteriores.
- Se repitió la comprobación directa de servicios, incluyendo el intento de entregar sin folio: correcta. También se repitieron ngc, tsc de pruebas y Sass sin errores.
- La suite completa sigue pendiente por la versión de Node del entorno. La validación de navegador y publicación en GitHub requieren el repositorio local de Natalia. No se modificó Laravel.

## Cierre en GitHub
Instalar V3.1 sobre el frontend U3. Ejecutar `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration development`. Revisar `git status --short`, `git diff --stat` y los cambios preparados antes de confirmar. No incluir archivos LEEME de lotes gráficos, referencias ni vistas previas no relacionados. Publicar en la rama existente `feat/u3-catalogo-issue-6`, manteniendo abierta la PR #14 para integración posterior.
