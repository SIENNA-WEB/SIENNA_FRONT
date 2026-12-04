# V6.3.5 — Favoritos de invitado y acceso modal

Sobre V6.3.4, el cliente puede guardar favoritos del catálogo conectado sin sesión, conservados en sessionStorage por ID editorial validado. Al iniciar sesión se incorporan a la cuenta por ID real de producto (unión sin duplicados); los fallidos permanecen disponibles para reintentar. Los favoritos demo no se importan. La bolsa conserva el mecanismo por SKU de V6.3.4. El acceso desde el icono de usuario y la bolsa usa un diálogo nativo con el formulario real de Laravel. En favoritos se puede elegir variante y añadir una unidad a la bolsa. No se habilitan cobros ni pedidos hasta disponer de endpoints verificados. Solo recolección en sucursal. 

## Pruebas manuales
1. Sin sesión: guarda dos favoritos, recarga y verifica que permanecen. Abre el panel, selecciona variante, agrega y consulta la bolsa.
2. Abre el diálogo desde el icono y cancela; no debe cambiar la ruta. Abre desde bolsa y accede con cuenta de prueba; verifica unión de favoritos y bolsa, sin duplicados.
3. Cierra sesión: no deben aparecer los datos privados de la cuenta anterior. Prueba un fallo de API; los favoritos pendientes no deben perderse.
4. Pago sigue bloqueado. No usar datos reales de pago. Ejecutar npm test y build de producción.
