# V4.3 — Mi cuenta

Parche incremental para V4.2 (Style Studio corregido). Reorganiza el perfil conforme al prototipo de la unidad 2: bienvenida, avatar por iniciales, accesos rápidos, datos personales, seguridad, pedidos recientes, favoritos, historial, preferencias, looks guardados y Para ti. Se sustituye direcciones de envío por seguridad debido al modelo pickup de una sucursal.

- El icono de cuenta del escaparate abre `/perfil`. Desde allí se puede acceder a `/cuenta-conectada` para login, MFA, recuperación y sesiones.
- En demo se usan exclusivamente los servicios compartidos. El perfil local editado se conserva durante la vida de Angular; no se guarda en disco. El teléfono es opcional y no se utiliza para OTP. No introducir datos reales.
- Los pedidos se obtienen de CompraDemoService; no se rellenan con los pedidos ficticios del personal. Los datos de favoritos, recomendaciones, visitas y looks provienen de sus servicios existentes. Los looks se gestionan también desde el archivo de Style Studio.
- Una cuenta autenticada muestra exclusivamente los datos básicos recibidos del servidor y acceso a seguridad y cierre de sesión; no mezcla registros demo. Edición y persistencia de perfil, pedidos, preferencias y favoritos reales requieren endpoints aún no confirmados. No se implementan nuevos endpoints ni se cambia el backend.
- Se agregan cinco pruebas Angular para validación de perfil, favoritos/visitas, pedidos, preferencias/looks y separación de cuenta conectada.

## Verificación local
1. Abrir `/perfil` desde el icono de cuenta. Editar datos ficticios y probar cancelación. Navegar a tienda y volver para verificar datos en memoria.
2. Añadir favorito y visitar detalle de un producto. Confirmar que aparezcan en perfil. Guardar un outfit y verificar miniaturas y acceso a Style Studio.
3. Confirmar una compra demo; abrir perfil sin recargar y verificar pedido/estado. No usar pagos reales.
4. Abrir seguridad desde perfil. Validar sesión real solo cuando Laravel esté disponible.
5. Ejecutar `npm.cmd test -- --watch=false` y `npm.cmd run build -- --configuration production`.
