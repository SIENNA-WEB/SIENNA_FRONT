# Backlog del MVP por sprint

**Plan de U3 · S1-01 · 24/11/2026.** Cada fila expresa trabajo previsto y el resultado que permitirá aceptarlo. Los responsables son propuestos. Natalia lidera Angular, diseño, imágenes y documentación. Miguel lidera Laravel, MySQL, API y Shopify. Ambos hacen pruebas y revisión cruzada. La columna de aceptación describe evidencia futura.

## Identificadores y línea base

- **S1-01** es el identificador suministrado para preparación y planeación. Las demás filas se nombran por épica y resultado. No se les ha asignado un número oficial de actividad U3.
- Los **RF-01 a RF-33** y **RNF-01 a RNF-11** conservan su significado. MUST y SHOULD se toman de la clasificación funcional del README §1.4.4. Los RNF se verifican transversalmente. [Matriz individual de requisitos y aceptación](alcance-mvp.md)
- Los identificadores **U2-01 a U2-20** pertenecen a la matriz histórica. Las referencias de abajo indican qué diseño o evidencia se reutiliza. Una actividad U2 sobre maquetación y una actividad U3 de persistencia tienen entregables distintos. [Matriz de actividades U2](anexos/Actividades_Natalia_Mike.xlsx)
- El cronograma U1, sus nueve fases y el anexo maestro de 82 tareas están referenciados en §2.6–2.7 del [README histórico](../README.md). El nuevo calendario es el solicitado para U3. Se conservan las fechas e identificadores de los materiales originales. La asignación de cada fila a un ID adicional del cronograma detallado queda pendiente de cotejar ese cronograma. La relación indicada aquí es por fase, antecedente y requisito.

| Fase histórica | Antecedentes U2 reutilizables | Destino de planeación U3 |
|---|---|---|
| Planeación y base técnica | U2-01, U2-02, U2-03, U2-06, U2-07, U2-08, U2-09, U2-10, U2-13 | S1-01, modelo físico, sesión, contrato y viabilidad técnica. |
| Usuarios, acceso y personalización | U2-04, U2-12 | Cuenta, preferencias y funciones personalizadas del cliente. |
| Catálogo e inventario | U2-04, U2-05, U2-11, U2-15 | Catálogo compartido por variante e inventario operativo. |
| Compra, pago y pickup | U2-14, U2-15 | Carrito persistente, pago de prueba, folio y operación sobre el mismo pedido. |
| Calidad, despliegue y cierre | U2-16, U2-17, U2-18, U2-19, U2-20 | Evidencias, revisión cruzada, correcciones, documentación y entrega. |

## Sprint 1 · martes 24 a jueves 26 de noviembre

| Épica y resultado | Requisitos | Prioridad | Responsable propuesto | Dependencias | Criterio de aceptación |
|---|---|---|---|---|---|
| Planeación · S1-01 | RF-01–RF-33, RNF-01–RNF-11 | MUST | Natalia, revisión Miguel | Auditorías, README, DER, Word y matriz U2 | Revisar los cuatro documentos, registrar discrepancias y dictamen del remoto backend. Resolver por separado la identidad canónica si sigue pendiente. |
| Integración · viabilidad Shopify | RF-19, RF-20, RF-21, RNF-04, RNF-07 | MUST | Miguel, revisión Natalia | Acceso autorizado a tienda de prueba, variante y ubicación de la sucursal | Demostrar checkout con retiro exclusivo, resultado aprobado/rechazado y vía de verificación en servidor. Registrar evidencia o bloqueo con efecto en el cierre. |
| Datos · base comercial en MySQL | RF-01, RF-03, RF-11, RF-19, RF-22, RF-28, RF-29, RF-30, RNF-04, RNF-08 | MUST | Miguel | Diccionario conciliado, mapeo a users y política de stock | Preparar el esquema que soporte el flujo crítico, claves compuestas, stock y referencias de venta. Verificar FK y rechazo de saldos inválidos en base de prueba. |
| Identidad · acceso y permisos | RF-01, RF-02, RF-03, RF-04, RF-12, RNF-05, RNF-06 | MUST | Miguel API, Natalia formularios | Modelo de usuarios, dominio de prueba, contrato de sesión | Registrar Cliente, entrar/salir por Sanctum, persistir perfil y preferencias y denegar una mutación sin permiso o CSRF válido. |
| Catálogo · lectura por variante y diseño U2 | RF-05, RF-06, RF-07, RF-08, RF-09, RF-10, RF-11, RNF-01, RNF-02, RNF-03 | MUST | Natalia UI e imágenes IA, Miguel lectura API | Contrato de catálogo, SKU únicos y catálogo de prueba | Las cuatro prendas tienen galería, filtros y precio MXN verificables. Una variante agotada se distingue y no se agrega. Revisar textos alternativos y versión móvil. |
| Entorno · base de demostración | RNF-08, RNF-09 | MUST | Miguel entorno, Natalia recorrido | Dominio, acceso del equipo y configuración futura para cookies | Comprobar que Angular puede consultar el catálogo Laravel en el entorno acordado y que la sesión funciona bajo HTTPS. |

## Sprint 2 · viernes 27 a lunes 30 de noviembre

**Sábado 28 y domingo 29 son jornadas de trabajo. Cierre funcional el lunes 30.** El orden propone abordar carrito y catálogo el 27, reserva y checkout el 28, confirmación y operación el 29 y la integración final el 30. La validación de Shopify del Sprint 1 condiciona los resultados de pago. Las pantallas pueden avanzar contra el contrato mientras Miguel integra el proveedor.

| Épica y resultado | Requisitos | Prioridad | Responsable propuesto | Dependencias | Criterio de aceptación |
|---|---|---|---|---|---|
| Administración · publicación y variantes | RF-05, RF-29, RF-30 | MUST | Miguel API, Natalia panel | Categorías, productos, SKU, imágenes y activos | Alta y edición de categoría/producto/variante. Desactivar la categoría oculta el producto público sin borrar líneas históricas. |
| Carrito · edición y totales | RF-11, RF-17, RF-18, RNF-04 | MUST | Natalia carrito, Miguel API | Sesión, variante y disponibilidad real | Agregar, sustituir cantidad, retirar y recargar conserva el carrito correcto por cliente. El servidor calcula precios. |
| Checkout · reserva y pago en prueba | RF-11, RF-19, RF-20, RNF-04, RNF-07, RNF-11 | MUST | Miguel integración, Natalia checkout y retorno | Carrito, viabilidad Shopify y datos de sucursal | Checkout ofrece solo recolección. Un intento repetido no duplica reservas. Aprobar, rechazar o vencer produce resultado distinguible y consultable. |
| Pedidos · conciliación y seguimiento propio | RF-21, RF-22, RF-23, RNF-05, RNF-07 | MUST | Miguel transacción, Natalia seguimiento | Resultado autenticado y reglas de reserva | Una aprobación crea un pedido con líneas e historial. Su repetición no vuelve a descontar unidades. El cliente consulta el folio tras recargar. |
| Operación · bandeja, preparación y entrega | RF-24, RF-25, RF-26, RF-27, RF-31 | MUST | Natalia paneles, Miguel estados y permisos | Pedido confirmado e historial compartido | Personal y Admin encuentran el mismo pedido. Entregar exige estado listo y folio correcto. Cliente ve el cambio. |
| Inventario · movimientos por permiso | RF-28, RF-30, RNF-04, RNF-05 | MUST | Miguel reglas, Natalia inventario | Variante, usuario autorizado y saldo reservado | Un ajuste guarda motivo y actor, actualiza disponibilidad y rechaza existencia menor que reservado. |
| Personalización · interacción y recomendaciones | RF-13, RF-14, RF-15, RF-16 | SHOULD | Natalia experiencia, Miguel persistencia | Perfil y productos publicados | Favoritos sin duplicados, recientes basados en visitas, relacionados y «Para ti» explicables por regla. |
| Administración · usuarios y pagos | RF-32, RF-33 | SHOULD | Miguel permisos y consulta, Natalia vistas | Identidad y pagos conciliados | Editar rol/estado autorizado cambia el acceso efectivo. Consultar pago por intento o pedido muestra referencia e importe. |
| Integración funcional de cierre | RF-03, RF-11, RF-19–RF-28, RF-31, RNF-07, RNF-10, RNF-11 | MUST | Ambos, revisión cruzada | Flujos anteriores y entorno de prueba | El 30/11 recorrer compra → pago verificado → retiro y documentar resultado. Registrar MUST bloqueados y SHOULD diferidos con sus RF originales. |

## Sprint 3 · martes 1 a jueves 3 de diciembre

Reservado para pruebas, correcciones y documentación. La implementación de nuevas funciones tiene su fecha límite el 30 de noviembre.

| Épica y resultado | Requisitos | Prioridad | Responsable propuesto | Dependencias | Criterio de aceptación |
|---|---|---|---|---|---|
| 1 dic · experiencia y acceso | RF-01–RF-18, RNF-01, RNF-02, RNF-03, RNF-05, RNF-06, RNF-10, RNF-11 | MUST de verificación | Natalia ejecuta, Miguel revisa | Versión del corte y cuentas de los tres perfiles | Registrar recorrido móvil/escritorio, sesión inválida, permisos y errores. Añadir evidencia de los SHOULD entregados e identificar los diferidos. |
| 1–2 dic · pago, stock y concurrencia | RF-11, RF-17–RF-23, RF-28, RF-30, RF-33, RNF-04, RNF-07 | MUST de verificación | Miguel ejecuta, Natalia revisa | Tienda de prueba y una variante con una unidad | Cubrir rechazo, vencimiento, notificación duplicada, pago tardío y dos intentos sobre la última unidad. Comparar saldo, pago, pedido y bitácora. |
| 2 dic · operación y administración | RF-03, RF-23–RF-33, RNF-05, RNF-10, RNF-11 | MUST de verificación | Ambos intercambian perfiles | Pedido pagado y SKU conocido | Completar pickup y permisos. Comprobar folio incorrecto, entrega repetida y propagación de estado al cliente. |
| 2–3 dic · defectos y regresión | RF y RNF afectados por cada defecto, RNF-07, RNF-08 | MUST | Autor corrige, el otro revisa | Incidencias reproducibles y evidencia previa | Asociar cada corrección a su RF/RNF, repetir el caso y los recorridos adyacentes. |
| 3 dic · documentación y disponibilidad | RNF-08, RNF-09, cobertura de los 33 RF y 11 RNF | MUST | Natalia documentación, Miguel entorno, ambos validan | Regresión y estado de bloqueos | Vincular requisito, resultado, evidencia y responsable. Confirmar acceso al entorno y preparar demostración de los tres perfiles. |

**Entrega oficial:** viernes 4 de diciembre de 2026. Ambos presentan los resultados verificados y las desviaciones documentadas. Los ejemplos de API y capturas U2 sirven como referencias de diseño. La aceptación funcional requiere evidencia de la versión integrada.

## Dependencias que deciden el cierre

- Resolver primero acceso a Shopify y prueba de pickup. Si el proveedor no satisface el flujo, Miguel registra evidencia y ambos escalan la decisión de alcance sin presentar pago demo como integración.
- Natalia puede mantener la navegación y preparar imágenes, formularios y casos de error mientras Miguel implementa MySQL y API. Ambos revisan los cambios de contrato antes de acoplar las pantallas. [Contrato](contrato-api.md)
- Mantener separadas las existencias disponibles, las reservas y el estado de pago al probar. Validar los 15 minutos y la autoridad de MySQL antes de comprometerlos como comportamiento confirmado. [Decisiones](decisiones-tecnicas.md)
