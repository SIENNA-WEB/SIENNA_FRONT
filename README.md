# SiennaWork — Frontend

## Descripción

SiennaWork es una plataforma web de comercio electrónico
para una tienda de ropa, orientada a facilitar la consulta
del catálogo, la compra en línea y la recolección de
pedidos en sucursal (pickup).

Este repositorio contiene el frontend de la plataforma,
desarrollado con Angular.

## Tecnologías

- Angular 22
- TypeScript
- SCSS
- Node.js 24 LTS

## Arquitectura

El sistema contempla una arquitectura separada:

- Frontend: Angular
- Backend: Laravel (repositorio independiente)
- Base de datos: MySQL

La comunicación entre frontend y backend se realizará
mediante una API. Esta integración está pendiente.

## Instalación y ejecución

Requisitos:
- Node.js 24 LTS
- npm

Instalar dependencias:

npm ci

Iniciar servidor de desarrollo:

npm start

Abrir en el navegador:

http://localhost:4200

## Estado del proyecto

- [x] Creación inicial del proyecto Angular.
- [x] Compilación y ejecución local verificadas.
- [ ] Implementación de pantallas.
- [ ] Configuración de navegación funcional.
- [ ] Integración con el backend.
- [ ] Pruebas funcionales.

## Proyecto académico

Universidad Tecnológica de Torreón  
Formulación de Proyectos de Tecnología  
Equipo 3 — Unidad 2

## Índice

1. [1.1 Problemática](#11-problemática)
2. [1.2 Justificación](#12-justificación)
3. [1.3 Objetivos del proyecto](#13-objetivos-del-proyecto)
4. [1.4 Alcance, limitaciones y MVP](#14-alcance-limitaciones-y-mvp)
5. [1.5 Actores y usuarios del sistema](#15-actores-y-usuarios-del-sistema)
6. [2.1 Requisitos funcionales](#21-Requisitos-funcionales)
7. [2.2 Requisitos no funcionales](#22-requisitos-no-funcionales)
8. [2.3 Trazabilidad de requisitos](#23-trazabilidad-de-requisitos)
9. [2.4 Análisis de riesgos](#24-análisis-de-riesgos)
10. [2.5 Metodología de trabajo y roles](#25-metodología-de-trabajo-y-roles)
11. [2.6 Separación del proyecto en tareas](#26-separación-del-proyecto-en-tareas)
12. [2.7 Cronograma general](#27-cronograma-general)
13. [3.1 Arquitectura web](#31-arquitectura-web)
14. [3.2 Tecnologías seleccionadas](#32-tecnologías-seleccionadas)
15. [3.3 Estructura funcional y navegación](#33-estructura-funcional-y-navegación)
16. [3.4 Wireframes](#34-wireframes)
17. [3.5 Definición de contenido](#35-definición-de-contenido)
18. [4.1 Correspondencia entre alcance, requisitos y diseño](#41-correspondencia-entre-alcance-requisitos-y-diseño)
19. [4.2 Decisiones pendientes de validación](#42-decisiones-pendientes-de-validación)
20. [4.3 Auditoría S0 R14 contra la rúbrica](#43-auditoría-s0-r14-contra-la-rúbrica)
21. [4.4 Conclusiones](#44-conclusiones)


## 1.1 Problemática

Durante la definición del proyecto se identificó que la operación de Sienna depende principalmente de la atención y venta física. Esta situación limita la consulta de productos fuera del establecimiento y vuelve más difícil mantener una presentación digital estructurada de prendas, variantes y disponibilidad.

Una de las áreas de oportunidad se relaciona con la organización del inventario. La disponibilidad de una prenda depende de combinaciones específicas de talla y color, por lo que una representación imprecisa del stock puede generar diferencias entre lo que se ofrece al cliente y lo que realmente puede prepararse para venta. El proyecto plantea que la disponibilidad presentada en la plataforma provenga del registro de inventario asociado a cada variante.

También se identificó una limitación comercial: sin un catálogo digital, el cliente debe acudir a la sucursal para conocer buena parte de la oferta y realizar la compra. Esta dependencia reduce la posibilidad de consultar prendas, características, precios y variantes fuera del horario de atención.

Finalmente, el proyecto busca evitar que la experiencia digital se limite a mostrar productos. Por ello, el alcance contempla preferencias de talla, color y categorías, favoritos, productos vistos recientemente, productos relacionados y una sección “Para ti”, utilizando reglas sencillas e interacciones del usuario en lugar de un modelo avanzado de Machine Learning dentro del MVP.

## 1.2 Justificación

### 1.2.1 Pertinencia práctica
SiennaWork concentra en una misma solución la consulta del catálogo, la administración de productos y variantes, la disponibilidad, el proceso de compra y el seguimiento de pedidos pickup. Esta integración permite que el cliente consulte y compre sin depender de una visita previa a la sucursal, mientras que el personal dispone de un flujo definido para preparar y entregar pedidos.

### 1.2.2 Pertinencia funcional
La propuesta responde directamente a las funciones identificadas en el alcance: registro e inicio de sesión, control por roles, catálogo, búsqueda, filtros, detalle de producto, personalización, carrito, checkout, pago, pedidos, inventario y administración.
 
### 1.2.3 Pertinencia teórica y tecnológica
Desde la perspectiva teórica y tecnológica, SiennaWork se sustenta en principios de separación de responsabilidades, modelado relacional y trazabilidad. La separación entre producto y variante permite representar talla, color e inventario sin duplicar información; la arquitectura por capas concentra reglas y permisos en el backend; y la trazabilidad vincula necesidad, requisito, tarea y criterio de aceptación.
 
### 1.2.4 Pertinencia metodológica
El proyecto se organiza mediante Scrum, complementado con un tablero Kanban en Notion, para dividir el trabajo en periodos manejables, identificar dependencias y mantener visible el estado de las actividades. La definición de Ready y Done establece criterios mínimos para iniciar y cerrar el trabajo, reduciendo la posibilidad de considerar terminada una actividad que aún no ha sido revisada.

## 1.3 Objetivos del proyecto

### 1.3.1 Objetivo general
Desarrollar una plataforma web de comercio electrónico para la tienda de ropa Sienna que permita digitalizar la gestión y comercialización de sus productos, facilitar a los clientes la consulta y compra de prendas mediante pago en línea y recolección en sucursal, y proporcionar una experiencia personalizada de acuerdo con sus gustos, preferencias e interacción con la plataforma.

### 1.3.2 Objetivos específicos
1. Digitalizar el catálogo de productos de Sienna para facilitar la consulta de prendas, características, categorías y disponibilidad.
2. Implementar un sistema de gestión de productos que permita administrar categorías, variantes, tallas, colores e inventario.
3. Desarrollar mecanismos de registro e inicio de sesión que permitan identificar a los diferentes usuarios y aplicar permisos por rol.
4. Facilitar la búsqueda y selección de productos mediante herramientas de búsqueda, filtrado y clasificación.
5. Implementar una experiencia personalizada basada en preferencias de talla, color, categorías de interés, favoritos, productos vistos recientemente y la sección “Para ti”.
6. Implementar un carrito de compras que permita seleccionar variantes, modificar cantidades y consultar el resumen del pedido.
7. Desarrollar un proceso de checkout que valide la disponibilidad de productos y procese el pago en línea.
8. Gestionar los pedidos realizados mediante la plataforma bajo la modalidad pickup, dando seguimiento desde la generación hasta la entrega.
9. Proporcionar al personal de tienda herramientas para consultar, preparar y actualizar el estado operativo de los pedidos e inventario.
10. Proporcionar al administrador herramientas para gestionar productos, categorías, variantes, inventario, pedidos, usuarios y roles.
11. Diseñar una arquitectura web basada en Angular, Laravel y MySQL que permita separar la interfaz, la lógica del sistema y la persistencia.
12. Completar una primera versión funcional de SiennaWork a mediados de diciembre de 2026, priorizando las funcionalidades del MVP.

### 1.3.3 Relación entre objetivos y verificación
| Objetivo | Resultado | Requisitos | Forma de comprobarlo |
|:---|:---:|:---:|---:|
| OE-01 | Digitalizar catálogo | RF-05 a RF-07 | Consultar productos activos con sus datos registrados. |
| OE-02 | Gestionar productos e inventario | RF-28 a RF-30 | Crear variante, ajustar existencia y comprobar disponibilidad. |
| OE-03 | Identificar usuarios y permisos | RF-01 a RF-03 | Probar credenciales válidas e impedir acceso de otro rol. |
| OE-04 | Buscar y filtrar | RF-09 y RF-10 | Comparar resultados con un conjunto de productos de prueba. |
| OE-05 | Personalizar la experiencia | RF-12 a RF-16 | Cambiar preferencias y verificar la selección mostrada. |
| OE-06 | Gestionar carrito | RF-17 y RF-18 | Agregar, editar y retirar líneas; comprobar totales. |
| OE-07 | Validar checkout y pago | RF-11, RF-19 a RF-21 | Probar pago aprobado, rechazado y stock insuficiente. |
| OE-08 | Gestionar pedidos pickup | RF-22 a RF-27 | Recorrer los cuatro estados y conservar historial. |
| OE-09 | Apoyar operación de tienda | RF-24 a RF-28 | Preparar y entregar un pedido con permisos de personal. |
| OE-10 | Administrar la plataforma | RF-29 a RF-33 | Mantener catálogo, usuarios, pedidos y consulta de pagos. |
| OE-11 | Separar capas técnicas | RNF-08 | Revisar componentes, API y persistencia del capítulo 3. |
| OE-12 | Entregar primera versión | MVP MUST y cronograma | Demostrar flujo principal y registrar aceptación al 15/12/2026. |

## 1.4 Alcance, limitaciones y MVP

### 1.4.1 Alcance funcional
SiennaWork contempla una plataforma web de comercio electrónico que permita organizar y publicar productos, manejar categorías y variantes, consultar disponibilidad, registrar usuarios, personalizar la experiencia, realizar compras y gestionar pedidos para recolección en sucursal. La plataforma deberá poder utilizarse desde escritorio y dispositivos móviles, manteniendo las funciones esenciales del flujo de compra.

### 1.4.2 Usuarios contemplados
- Cliente: consulta el catálogo, gestiona su cuenta y preferencias, utiliza favoritos y personalización, realiza compras y consulta sus pedidos.
- Personal de tienda: consulta pedidos, prepara las compras, actualiza estados del flujo pickup y realiza las operaciones de inventario autorizadas.
- Administrador: gestiona catálogo, categorías, variantes, inventario, pedidos, usuarios, roles e información asociada a pagos.

### 1.4.3 Limitaciones de la primera versión
- La operación de pickup se limita a una sola sucursal.
- El MVP no contempla envío a domicilio.
- La preparación y entrega depende del horario comercial y de la actualización oportuna del inventario.
- La personalización se basa en reglas, preferencias e interacciones explícitas; no se implementará un motor avanzado de Machine Learning en la primera versión.

### 1.4.4 Priorización del MVP mediante MoSCoW
| Prioridad MoSCoW | Funcionalidades Incluidas |
|:---|---:|
| MUST (Obligatorio) | Registro e inicio de sesión; roles y permisos (Cliente, Personal, Admin); catálogo digital; búsqueda y filtros; detalle de producto con variantes (talla/color) y disponibilidad; preferencias del usuario; carrito de compras; checkout con pago en línea; generación y seguimiento de pedidos pickup; panel de administración de productos, inventario y pedidos. |
| SHOULD (Deseable) | Lista de favoritos; productos vistos recientemente; sección de productos relacionados; sección personalizada 'Para ti'; administración diferenciada de usuarios y consulta básica de pagos. |
| COULD (Opcional) | Reportes administrativos detallados; refinamientos avanzados de UI/UX; mejoras secundarias en la personalización. |
| WON'T (Fuera del MVP) | Envíos a domicilio; gestión multi-sucursal; motor de recomendaciones avanzado basado en IA / Machine Learning. |

## 1.5 Actores y usuarios del sistema

| Actor | Responsabilidad funcional principal |
|:---|---:|
| Cliente | Consultar y comprar productos; gestionar perfil, preferencias, favoritos y pedidos propios. |
| Personal de tienda | Preparar pedidos pickup, actualizar estados operativos y ejecutar operaciones de inventario autorizadas. |
| Administrador | Administrar catálogo, inventario, usuarios, roles, pedidos y consulta de pagos. |
| Sistema | Aplicar reglas de disponibilidad, autorización, transaccionalidad y manejo de errores. |

## 2.1 Requisitos funcionales

| ID | Actor | Requisito | Prior. | Criterio de aceptación |
|:---|:---:|:---:|:---:|---:|
| RF-01 | Cliente | El sistema deberá permitir al cliente registrar una cuenta con la información requerida por la plataforma. | Alta | Al ingresar datos válidos y confirmar el registro, la cuenta queda creada y disponible para autenticación. |
| RF-02 | Usuario registrado | El sistema deberá permitir iniciar sesión mediante las credenciales registradas. | Alta | Con credenciales válidas el usuario accede; con credenciales inválidas no se concede acceso y se informa el error. |
| RF-03 | Sistema | El sistema deberá restringir las funciones disponibles de acuerdo con el rol asignado al usuario: Cliente, Personal de tienda o Administrador. | Alta | Un usuario autenticado solo puede acceder a las funciones autorizadas para su rol. |
| RF-04 | Cliente | El sistema deberá permitir al cliente consultar y actualizar la información de su perfil y sus preferencias definidas para la personalización. | Alta | Los cambios válidos se guardan y vuelven a mostrarse al consultar el perfil. |
| RF-05 | Cliente | El sistema deberá permitir consultar el catálogo de productos activos y disponibles para publicación. | Alta | El catálogo muestra los productos habilitados con su información básica. |
| RF-06 | Cliente | El sistema deberá mostrar el detalle de cada producto, incluyendo nombre, descripción o características disponibles, categoría, precio, imágenes, variantes y disponibilidad. | Alta | Al seleccionar un producto se visualiza la información asociada al mismo. |
| RF-07 | Cliente | El sistema deberá organizar los productos mediante categorías para facilitar su consulta. | Alta | Al seleccionar una categoría, se muestran los productos asociados a ella. |
| RF-08 | Cliente | El sistema deberá permitir seleccionar las variantes disponibles de un producto, incluyendo talla y color cuando correspondan. | Alta | Solo pueden seleccionarse combinaciones de variante registradas para el producto. |
| RF-09 | Cliente | El sistema deberá permitir buscar productos mediante los criterios de búsqueda definidos para el catálogo. | Media | Al realizar una búsqueda se muestran productos relacionados con el criterio ingresado. |
| RF-10 | Cliente | El sistema deberá permitir filtrar productos utilizando las características habilitadas para el catálogo, incluyendo categoría y las variantes aplicables. | Media | Al aplicar filtros, los resultados se actualizan mostrando productos que cumplen las condiciones seleccionadas. |
| RF-11 | Sistema | El sistema deberá validar la disponibilidad de la variante seleccionada antes de agregarla al carrito y antes de confirmar la compra. | Alta | Una variante sin disponibilidad no puede confirmarse como parte de la compra. |
| RF-12 | Cliente | El sistema deberá permitir al cliente registrar preferencias de talla, color y categorías de interés. | Alta | Las preferencias guardadas quedan asociadas al usuario y pueden consultarse o modificarse. |
| RF-13 | Cliente | El sistema deberá permitir agregar y eliminar productos de una lista de favoritos. | Media | Al marcar o desmarcar un producto, la lista de favoritos del usuario se actualiza. |
| RF-14 | Cliente | El sistema deberá registrar y mostrar productos vistos recientemente por el usuario autenticado. | Media | Después de consultar productos, estos pueden visualizarse en la sección de vistos recientemente. |
| RF-15 | Cliente | El sistema deberá mostrar productos relacionados utilizando reglas definidas sobre la información disponible del catálogo. | Media | En el detalle o sección definida se muestran productos relacionados con el producto consultado. |
| RF-16 | Cliente | El sistema deberá mostrar una sección “Para ti” utilizando las preferencias e interacciones registradas del usuario. | Media | La sección presenta productos seleccionados a partir de preferencias, favoritos, categorías de interés u otras interacciones definidas para el MVP. |
| RF-17 | Cliente | El sistema deberá permitir seleccionar una variante disponible y agregarla al carrito de compras. | Alta | La variante seleccionada aparece en el carrito con cantidad, precio e información correspondiente. |
| RF-18 | Cliente | El sistema deberá permitir consultar, modificar cantidades y eliminar productos del carrito antes de confirmar la compra. | Alta | Los cambios realizados se reflejan en las líneas y totales del carrito. |
| RF-19 | Cliente | El sistema deberá permitir realizar el proceso de checkout con los productos seleccionados y la información requerida para generar la compra. | Alta | El sistema valida la información obligatoria y no permite continuar si existen datos requeridos incompletos. |
| RF-20 | Cliente | El sistema deberá permitir realizar el pago de la compra mediante una pasarela de pago en línea. | Alta | Un resultado de pago aprobado permite continuar con la confirmación de la compra; un resultado no aprobado no debe registrarse como pago exitoso. |
| RF-21 | Sistema | El sistema deberá asociar el resultado del pago con el pedido correspondiente. | Alta | El pedido conserva una referencia o estado que permita identificar el resultado del pago asociado. |
| RF-22 | Sistema | El sistema deberá generar y registrar un pedido con los productos, variantes, cantidades e importes confirmados por el cliente. | Alta | Al finalizar correctamente la compra se genera un identificador de pedido y se registran sus líneas. |
| RF-23 | Cliente | El sistema deberá permitir consultar el estado y el historial de los pedidos realizados por el cliente. | Alta | El cliente puede visualizar sus pedidos y el estado actual de cada uno. |
| RF-24 | Personal de tienda | El sistema deberá permitir al personal de tienda consultar los pedidos que requieren preparación o entrega. | Alta | El personal autorizado puede visualizar los pedidos asociados al flujo operativo. |
| RF-25 | Personal de tienda | El sistema deberá permitir actualizar el estado operativo del pedido dentro del flujo pickup. | Alta | El pedido puede avanzar, como mínimo, por los estados: recibido, en preparación, listo para recoger y entregado. |
| RF-26 | Personal de tienda | El sistema deberá permitir confirmar que un pedido se encuentra listo para ser recogido en la sucursal. | Alta | Al confirmar la preparación, el pedido queda registrado como listo para recoger. |
| RF-27 | Personal de tienda | El sistema deberá permitir confirmar la entrega del pedido al cliente. | Alta | Al confirmar la entrega, el pedido cambia al estado entregado. |
| RF-28 | Personal de tienda | El sistema deberá permitir al personal de tienda autorizado actualizar la disponibilidad o existencias de los productos cuando esta actividad forme parte de sus permisos operativos. | Alta | Al registrar una actualización válida, la nueva existencia queda asociada a la variante correspondiente y se refleja posteriormente en la disponibilidad mostrada por el sistema. |
| RF-29 | Administrador | El sistema deberá permitir registrar, modificar, activar y desactivar productos y categorías del catálogo, incluyendo la información e imágenes asociadas a los productos. | Alta | Los cambios válidos quedan registrados y se reflejan en el catálogo de acuerdo con el estado de publicación correspondiente. |
| RF-30 | Administrador | El sistema deberá permitir administrar variantes de producto, incluyendo tallas, colores y la información de inventario asociada. | Alta | El administrador puede registrar o modificar variantes y sus existencias según las reglas definidas. |
| RF-31 | Administrador | El sistema deberá permitir consultar y administrar los pedidos registrados en la plataforma. | Alta | El administrador puede consultar la información y el estado de los pedidos de acuerdo con sus permisos. |
| RF-32 | Administrador | El sistema deberá permitir administrar usuarios y roles autorizados para la operación de la plataforma. | Media | Los cambios de rol o estado del usuario quedan registrados y afectan sus permisos de acceso. |
| RF-33 | Administrador | El sistema deberá permitir consultar la información de pagos asociada a los pedidos sin requerir que el proveedor de pago específico esté definido en esta etapa. | Media | El administrador puede identificar el estado o referencia del pago relacionado con un pedido. |

## 2.2 Requisitos no funcionales

| ID | Categoría | Requisito | Prior. | Verificación |
|:---|:---:|:---:|:---:|---:|
| RNF-01 | Adaptabilidad | La plataforma deberá contar con una interfaz adaptable para su consulta desde dispositivos de escritorio y dispositivos móviles. | Alta | Las pantallas principales definidas en los wireframes pueden utilizarse en ambas presentaciones sin perder las funciones esenciales. |
| RNF-02 | Usabilidad | La información de los productos deberá presentarse de forma clara, organizada y comprensible para el cliente. | Alta | Nombre, precio, variantes y disponibilidad se muestran de forma identificable en las pantallas correspondientes. |
| RNF-03 | Consistencia | La navegación y los componentes principales deberán mantener una estructura consistente entre las diferentes secciones de la plataforma. | Media | Elementos equivalentes conservan denominación y comportamiento coherentes entre pantallas. |
| RNF-04 | Integridad de inventario | La disponibilidad mostrada para una variante deberá corresponder con la información registrada y actualizada en el sistema. | Alta | La disponibilidad consultada se obtiene del registro de inventario asociado a la variante correspondiente. |
| RNF-05 | Autorización | El acceso a las funciones de administración y operación deberá estar restringido a usuarios con el rol y permisos correspondientes. | Alta | Un usuario sin autorización no puede acceder a una función restringida. |
| RNF-06 | Seguridad de credenciales | Las contraseñas de los usuarios no deberán almacenarse en texto plano. | Alta | La información persistida para autenticación no expone la contraseña original del usuario. |
| RNF-07 | Integridad transaccional | Las operaciones relacionadas con pedido, pago e inventario deberán evitar dejar información contradictoria cuando una operación crítica no se complete correctamente. | Alta | Ante un fallo en una operación crítica, el sistema no presenta simultáneamente estados incompatibles entre compra, pago e inventario. |
| RNF-08 | Mantenibilidad | La solución deberá mantener separación entre la interfaz Angular, la lógica y API desarrolladas en Laravel y la persistencia de datos en MySQL. | Media | La estructura del proyecto mantiene responsabilidades separadas entre frontend, backend y base de datos. |
| RNF-09 | Disponibilidad técnica | La plataforma deberá contar con la infraestructura de alojamiento necesaria para estar disponible durante los periodos de operación, prueba y demostración definidos por el proyecto. | Alta | El sistema puede accederse desde el entorno desplegado durante los periodos acordados por el equipo. |
| RNF-10 | Comprensibilidad | La interfaz deberá permitir que el cliente consulte y compre productos sin requerir conocimientos técnicos sobre el funcionamiento interno del sistema. | Media | Los flujos principales utilizan etiquetas y acciones comprensibles para un usuario final. |
| RNF-11 | Manejo de errores | La plataforma deberá mostrar mensajes comprensibles cuando una operación no pueda completarse, sin presentar información técnica interna al cliente. | Media | Ante validaciones o errores previstos, la interfaz informa el problema mediante un mensaje orientado al usuario. |

## 2.3 Trazabilidad de requisitos

| Módulo del alcance | Requisitos funcionales | Requisitos no funcionales relacionados |
|:---|:---:|---:|
| Usuarios y acceso | RF-01 a RF-04 | RNF-05, RNF-06 |
| Catálogo y productos | RF-05 a RF-11 | RNF-01 a RNF-04 |
| Personalización | RF-12 a RF-16 | RNF-02, RNF-03, RNF-10 |
| Carrito, checkout y pago | RF-17 a RF-21 | RNF-05, RNF-07, RNF-11 |
| Pedidos y pickup | RF-22 a RF-27 | RNF-05, RNF-07, RNF-11 |
| Operación de tienda e inventario | RF-28 | RNF-04, RNF-05 |
| Administración | RF-29 a RF-33 | RNF-05, RNF-08 |
| Infraestructura y operación | — | RNF-09 |

## 2.4 Análisis de riesgos

| ID y categoría | Riesgo | Probabilidad / impacto / estimación | Plan de mitigación propuesto | Responsable y señal de seguimiento |
|:---|:---:|:---:|:---:|---:|
| R-01 Externo / alcance | Cambios en las peticiones del cliente | Probable (4) × Menor (2) = Medio (8) | Registrar la solicitud, revisar impacto sobre requisitos y cronograma con el Product Owner y mantener fuera del Sprint los cambios no esenciales. | Mike / Product Owner. Señal: nueva solicitud fuera del MVP comprometido. | 
| R-02 Técnico / equipo | Tecnologías nuevas de aprender entre los integrantes del equipo | Casi seguro (5) × Severo (5) = Extremo (25) | Realizar ejercicios pequeños de integración, trabajo en pareja y división de tareas; solicitar apoyo técnico antes de bloquear una dependencia crítica. | Natalia + Mike. Señal: tarea detenida por falta de conocimiento. | 
| R-03 Externo | Problemas de conexión a internet | Moderado (3) × Menor (2) = Medio (6) | Mantener repositorio y documentos sincronizados; continuar con tareas locales que no dependan de conexión y replanificar integraciones si la falla se prolonga. | Todo el equipo. Señal: imposibilidad de sincronizar o acceder a servicios. | 
| R-04 Equipo | Ausentismo del equipo | Probable (4) × Insignificante (1) = Medio (4) | Mantener avances y decisiones documentados, compartir el estado de cada tarea y reasignar únicamente actividades que bloqueen dependencias prioritarias. | Natalia. Señal: ausencia que afecta una actividad comprometida. | 
| R-05 Tiempo | Tareas no concluídas en el tiempo especificado | Probable (4) × Significativo (3) = Alta (12) | Revisar dependencias y capacidad; dividir tareas extensas, priorizar funciones MUST y reprogramar actividades secundarias sin alterar el alcance esencial. | Natalia + Mike. Señal: desviación de una fecha comprometida. | 
| R-06 Equipo | Falta de comunicación | Moderado (3) × Significativo (3) = Medio (9) | Actualizar el tablero, registrar bloqueos y siguiente paso, y asignar un responsable claro para cada actividad antes de iniciar el trabajo. | Natalia. Señal: estados o instrucciones contradictorias. | 
| R-07 Técnico | Falla del equipo | Poco probable (2) × Insignificante (1) = Muy bajo (2) | Conservar el código en el repositorio y los documentos en almacenamiento compartido; restaurar el entorno en otro equipo disponible si fuera necesario. | Cada integrante. Señal: pérdida de acceso al entorno local. | 
| R-08 Externo / técnico | Falla en la API de pagos | Raro (1) × Insignificante (1) = Muy bajo (1) | Probar la integración en ambiente de pruebas y evitar confirmar un pedido como pagado cuando el servicio no devuelva un resultado verificable. | Mike + Natalia. Señal: error, timeout o resultado inconcluso de la pasarela. | 
| R-09 Tiempo / calidad | Tarea entregada a tiempo pero no en forma | Moderado (3) × Mayor (4) = Alta (12) | Aplicar criterios de aceptación, REVIEW y TESTING / VALIDATION; devolver la tarea a IN PROGRESS cuando no cumpla el Definition of Done. | Revisor asignado. Señal: observaciones de revisión no resueltas. | 
| R-10 Tiempo | Imprevistos a la hora de realizar las actividades | Moderado (3) × Significativo (3) = Medio (9) | Identificar tareas críticas, conservar margen de recuperación y redistribuir apoyo antes de posponer funciones obligatorias del MVP. | Natalia. Señal: bloqueo inesperado que afecta dependencias. | 
| R-11 Técnico | Incongruencias entre el Front y el Back | Raro (1) × Menor (2) = Muy bajo (2) | Definir contratos de API, datos de ejemplo y formatos esperados; ejecutar pruebas de integración antes de considerar terminado el módulo. | Natalia + Manuel. Señal: campos o respuestas incompatibles. | 
| R-12 Técnico | Incongruencias entre la BD y el Back | Raro (1) × Menor (2) = Muy bajo (2) | Versionar migraciones, revisar relaciones y ejecutar pruebas de persistencia e integridad antes de integrar cambios al flujo principal. | Mike. Señal: error de esquema, relación o integridad referencial. | 

## 2.5 Metodología de trabajo y roles

### 2.5.1 Enfoque metodológico
SiennaWork utilizará Scrum como marco principal de organización y un tablero Kanban en Notion como herramienta de seguimiento. Scrum permitirá seleccionar y revisar trabajo por Sprint, mientras que Kanban hará visible el estado de cada actividad y los bloqueos que puedan impedir su avance.
La metodología se adapta al tamaño del equipo y al contexto académico. No se busca reproducir ceremonias de forma rígida, sino mantener prioridades, dependencias, revisión y criterios de cierre suficientemente claros para coordinar el proyecto.

### 2.5.2 Roles del equipo
| Integrante | Rol | Responsabilidades principales |
|:---|:---:|---:|
| Juan Miguel Hinojos Gutiérrez (Mike) | Product Owner + Developer Backend/BD | Priorizar el Product Backlog; validar valor funcional; aclarar prioridades y criterios; participar en backend, base de datos, entidades, relaciones y reglas técnicas. |
| Natalia Anile Díaz Alvarado | Scrum Master + Tech Lead + Developer | Coordinar metodología y Sprints; facilitar seguimiento; detectar bloqueos; apoyar decisiones de arquitectura e integración; revisar trabajo técnico y apoyar transversalmente al equipo. |
| Manuel González Ramos | Developer Frontend + Análisis | Apoyar desarrollo frontend; documentar flujos; elaborar wireframes; colaborar en requisitos funcionales y mantener organizada la documentación funcional. |
| Luis Ángel Bravo Ostiguin | Developer / apoyo general | Apoyar actividades de análisis, validación, documentación y desarrollo según las necesidades del Sprint y las habilidades requeridas. |

### 2.5.3 Definition of Ready (DoR)
- La actividad tiene un nombre o identificador claro.
- El objetivo o resultado esperado está descrito de forma comprensible.
- Existe un responsable principal.
- Se conocen las dependencias necesarias para iniciar.
- No existen bloqueos conocidos que impidan comenzar.
- Los requisitos o criterios de aceptación necesarios están disponibles.
- El equipo entiende qué evidencia o entregable deberá producirse.
- La actividad tiene prioridad definida dentro del Sprint o Product Backlog.

### 2.5.4 Definition of Done (DoD)
- El entregable o cambio solicitado está completo de acuerdo con el alcance de la actividad.
- Los criterios de aceptación definidos fueron verificados.
- La actividad fue revisada por la persona asignada o por el equipo cuando corresponda.
- Las observaciones detectadas durante REVIEW fueron corregidas.
- La evidencia necesaria quedó registrada o integrada en la ubicación correspondiente.
- La tarjeta puede moverse a DONE sin depender de trabajo pendiente indispensable para considerarla terminada.

### 2.5.5 Flujo Kanban y contingencia
| Estado | Criterio para avanzar |
|:---|---:|
| BACKLOG | Trabajo identificado pendiente de selección o de completar información. |
| READY | Cumple DoR y puede iniciarse sin dependencias bloqueantes. |
| IN PROGRESS | El responsable desarrolla y registra bloqueos. |
| REVIEW | Otro integrante revisa el entregable contra sus criterios. |
| TESTING / VALIDATION | Se verifican pruebas o criterios documentales y se registra evidencia. |
| DONE | Cumple DoD, validación terminada y evidencia vinculada. |


| Situación | Acción acordada |
|:---|---:|
| Tarea bloqueada por falta de información | Registrar el bloqueo en Notion, detener el avance basado en suposiciones y solicitar la definición al Product Owner o al integrante responsable de la información. |
| Retraso de una actividad crítica | Revisar prioridad, dividir la tarea si es posible y reasignar apoyo de otro integrante antes de continuar con actividades de menor prioridad. |
| Ausencia temporal de un integrante | Documentar el estado actual de su trabajo, conservar archivos y decisiones en la ubicación compartida y reasignar únicamente las tareas urgentes que afecten dependencias. |
| Problema técnico con una tecnología o integración | Registrar el problema, realizar una revisión técnica con Natalia y Mike y, si es necesario, ajustar la solución manteniendo el alcance funcional del MVP. |
| Cambio o solicitud nueva durante el Sprint | Registrar la solicitud en el Product Backlog. Solo se incorporará al Sprint actual si Mike, como Product Owner, determina que es prioritaria y el equipo confirma que el cambio es viable sin comprometer trabajo crítico. |
| Entregable rechazado en REVIEW | Devolver la tarjeta a IN PROGRESS, documentar las observaciones y realizar una nueva revisión antes de DONE. |
| Riesgo de no cumplir el Sprint | Priorizar requisitos esenciales del MVP, posponer mejoras no críticas y replanificar las tareas incompletas para el siguiente Sprint. |

El flujo documentado coincide con la captura del tablero: BACKLOG, READY, IN PROGRESS, REVIEW, TESTING / VALIDATION y DONE. Si una revisión falla, la tarjeta regresa a IN PROGRESS con observaciones y vuelve a pasar por revisión y validación. CORRECTIONS no se utiliza como columna independiente. La captura demuestra la organización del tablero; por sí sola no acredita tareas terminadas.

<img width="1901" height="942" alt="Evidencia 1 Tablero real de SiennaWork en Notion" src="https://github.com/user-attachments/assets/ef84cc8b-d104-49ca-9cd7-d91d86e995fa" />

### 2.5.6 Eventos y revisión del trabajo
| Evento | Aplicación y resultado |
|:---|---:|
| Planning | Mike prioriza MUST; el equipo confirma dependencias, capacidad, responsable y criterio de aceptación. |
| Seguimiento | Actualizar tarjetas durante el trabajo y comunicar bloqueos; Natalia coordina apoyo. |
| Review | Demostrar resultados y registrar aceptación u observaciones; nadie aprueba en solitario su propia implementación. |
| Retrospectiva | Identificar un problema de coordinación y acordar una mejora para el siguiente Sprint. |


## 2.6 Separación del proyecto en tareas

El proyecto fue desglosado en 82 tareas agrupadas en nueve fases lógicas. La separación busca que cada actividad pueda relacionarse con un requisito o entregable, estimarse mediante Story Points, reconocer sus dependencias y contar con un criterio de terminado. El listado completo se incluye en el Anexo A.

Documentación complementaria: [SiennaWork_Informe_Final_Unidad1_FINAL (1).docx](https://github.com/user-attachments/files/33901125/SiennaWork_Informe_Final_Unidad1_FINAL.1.docx)
Anexo A (a partir de la página 42): listado maestro de tareas con identificadores, requisitos de origen, dependencias, Story Points y criterios de terminado.


### 2.6.1 Escala de Story Points
| Story Points | Esfuerzo de referencia | Complejidad | Riesgo / incertidumbre |
|:---|:---:|:---:|---:|
| 1 | Mínimo | Muy baja | Nulo |
| 2 | Bajo | Baja | Bajo |
| 3 | Medio | Moderada | Moderado |
| 5 | Moderado | Compleja | Medio |
| 8 | Alto | Alta | Alto |
| 13 | Máximo | Muy alta | Muy alto |

### 2.6.2 Resumen por fases
| Fase | Tareas | Story Points | Propósito |
|:---|:---:|:---:|---:|
| Planeación y análisis | 19 | 71 | Definir el proyecto, requisitos, metodología, arquitectura inicial, documentación y lista de trabajo. |
| Base técnica | 9 | 33 | Preparar repositorio, Angular, Laravel, MySQL, integración base y estructura de interfaz. |
| Usuarios y acceso | 5 | 23 | Implementar cuentas, autenticación, perfiles, roles y administración de usuarios. |
| Catálogo e inventario | 11 | 54 | Construir productos, categorías, variantes, búsqueda, filtros, inventario y disponibilidad. |
| Personalización | 5 | 24 | Implementar preferencias, favoritos, vistos recientemente, relacionados y “Para ti”. |
| Compra y pago | 8 | 44 | Implementar carrito, checkout, pasarela, pedido confirmado e impacto en inventario. |
| Pedidos y pickup | 6 | 30 | Desarrollar operación de pedidos, estados pickup, entrega y funciones administrativas. |
| Calidad y pruebas | 9 | 44 | Validar seguridad, integridad, usabilidad y flujos mediante pruebas y corrección de incidencias. |
| Despliegue y cierre | 10 | 38 | Publicar el sistema, cargar contenido, validar, documentar y preparar demostración/entrega. |

La agrupación por fases no implica que cada fase corresponda a un Sprint independiente. Algunas actividades pueden ejecutarse en paralelo cuando sus dependencias y responsables lo permiten. Esta flexibilidad es necesaria para mantener el avance con una dedicación aproximada del 50 % del tiempo disponible del equipo. Los 361 SP son esfuerzo relativo, no horas. La capacidad supuesta del Excel debe contrastarse con la disponibilidad real del equipo antes de comprometer cada Sprint.

## 2.7 Cronograma general

El cronograma detallado se entrega como archivo Excel complementario. La línea base revisada abarca del 21 de septiembre al 15 de diciembre de 2026, trabaja con una dedicación aproximada del 50 % y distribuye actividades en paralelo cuando las dependencias y responsables lo permiten. La síntesis y el Gantt siguientes reproducen la planeación vigente; no certifican por sí mismos la finalización de las actividades.
| Periodo | Enfoque principal | Resultado esperado |
|:---|:---:|---:|
| 21-30 sep | Planeación y análisis | Problemática, objetivos, alcance, requisitos, riesgos, metodología, backlog, arquitectura inicial y documentación de Unidad 1. |
| 1-14 oct | Base técnica | Estructura del proyecto, Angular, Laravel, MySQL, migraciones, integración inicial, layout y comportamiento responsive base. |
| 8-27 oct | Usuarios y acceso | Registro, autenticación, perfiles, roles, permisos y administración de usuarios. |
| 14 oct-7 nov | Catálogo e inventario | Categorías, productos, imágenes, variantes, inventario, catálogo, detalle, búsqueda, filtros y disponibilidad. |
| 3-17 nov | Personalización | Preferencias, favoritos, vistos recientemente, relacionados y sección Para ti. |
| 4 nov-5 dic | Compra y pago | Carrito, checkout, selección e integración de pasarela, asociación del pago, generación de pedido y actualización de inventario. |
| 30 nov-11 dic | Pedidos y pickup | Historial, bandeja operativa, estados pickup, confirmación de entrega y consulta administrativa. |
| 23 nov-12 dic | Calidad y pruebas | Mensajes, seguridad, integridad, responsive, pruebas unitarias, integración, E2E y regresión. |
| 23 nov-15 dic | Despliegue y cierre | Infraestructura, configuración, despliegue, carga inicial, pruebas de humo, documentación, validación y demostración final. |

Archivo complementario: Cronograma del Equipo 4 en formato Excel. El documento conserva el detalle por tarea, responsables, fechas, duración, porcentaje de avance y diagrama de Gantt. Cualquier ajuste posterior deberá registrarse sin eliminar la línea base, para poder comparar la planeación con el avance real.
[Cronograma TIENDA DE ROPA SIENNA.xlsx](https://github.com/user-attachments/files/33900937/Cronograma.TIENDA.DE.ROPA.SIENNA.xlsx)


### 2.7.1 Hitos de la línea base
| Hito | Fecha prevista | Responsables principales | Resultado verificable |
|:---|:---:|:---:|---:|
| Planeación de Unidad 1 | 30/09/2026 | Natalia + equipo | Documento, requisitos, metodología, backlog y cronograma integrados y revisados. |
| Base técnica | 14/10/2026 | Natalia + Mike + Manuel | Angular, Laravel y MySQL configurados y comunicados en entorno de prueba. |
| Usuarios y acceso | 27/10/2026 | Mike + Natalia | Registro, sesión, perfil, roles y permisos comprobables. |
| Catálogo e inventario | 07/11/2026 | Mike + Manuel + Natalia | Catálogo navegable con variantes e inventario consultable. |
| Personalización | 17/11/2026 | Natalia + Manuel | Preferencias e interacciones alimentan las funciones personalizadas del MVP. |
| Compra y pago | 05/12/2026 | Mike + Natalia + Manuel | Carrito, checkout, pago, pedido e inventario mantienen un flujo coherente. |
| Pedidos y pickup | 11/12/2026 | Mike + Manuel | Pedido puede avanzar por recibido, en preparación, listo para recoger y entregado. |
| Calidad y regresión | 12/12/2026 | Todo el equipo | Flujos críticos revisados y sin incidencias bloqueantes conocidas. |
| Cierre y demostración | 15/12/2026 | Todo el equipo | MVP demostrable, documentación disponible y validación final registrada. |

<img width="1978" height="1058" alt="Figura 1  Línea base del proyecto por fases a partir del cronograma corregido" src="https://github.com/user-attachments/assets/3dcf80dc-676d-4c13-8c09-0fdb2fa8e7d0" />

### 2.7.2 Control de coherencia del calendario
La planeación utiliza como supuesto cuatro integrantes con una dedicación aproximada del 50 % del tiempo disponible. Esta capacidad es una referencia de planificación, no un registro de horas efectivamente trabajadas. Las fases se superponen cuando existen responsables distintos y las dependencias permiten trabajo paralelo.

La línea base fue revisada para evitar domingos como fecha de inicio o entrega. Las tareas dependientes se programan después de contar con una base técnica suficiente, mientras que actividades independientes pueden desarrollarse en paralelo. Las actividades que inician y terminan el mismo día representan trabajo planificado dentro de una misma jornada y deberán interpretarse de acuerdo con la fórmula de duración utilizada en el Excel.

Las fechas mostradas son compromisos de planeación. El avance real se actualizará en el archivo complementario y en el tablero del proyecto; ante un retraso se registrará la nueva fecha, la causa y el efecto sobre las dependencias, conservando la línea base para comparación.


## 3.1 Arquitectura web

SiennaWork se plantea con una arquitectura web desacoplada en tres capas: presentación con Angular, lógica de aplicación y API con Laravel, y persistencia relacional con MySQL. La separación busca mantener las responsabilidades técnicas delimitadas y evitar que decisiones de interfaz sustituyan validaciones que corresponden al servidor.

### 3.1.1 Vista general
<img width="1804" height="915" alt="Figura 2 Diagrama de componentes propuesto" src="https://github.com/user-attachments/assets/1ce86086-3599-4901-8b4d-f078f15590b3" />

La integración externa prevista para el proceso de pago se realizará desde Laravel hacia la pasarela seleccionada. El proveedor específico todavía no ha sido definido, por lo que el documento no asigna una tecnología de pago no validada por el equipo.


## 3.2 Tecnologías seleccionadas

| Tecnología | Función | Justificación para SiennaWork | Requisitos relacionados |
|:---|:---:|:---:|---:|
| Angular | Frontend / capa de presentación | Permite organizar la interfaz en componentes y rutas, construir una experiencia web interactiva y mantener separada la presentación de la lógica del servidor. Su uso se relaciona directamente con la necesidad de catálogo, filtros, formularios, vistas por rol y adaptación móvil/escritorio. | RNF-01, RNF-02, RNF-03, RNF-10; RF de catálogo, perfil, carrito y pedidos. |
| Laravel (PHP) | Backend / API / lógica de negocio | Centraliza validaciones, permisos, reglas de negocio y acceso a datos. Resulta adecuado para separar la lógica de Angular, implementar operaciones del catálogo y pedidos, y controlar procesos que requieren consistencia como pago, pedido e inventario. | RNF-05, RNF-06, RNF-07, RNF-08, RNF-11; RF de usuarios, administración, compra y pickup. |
| MySQL | Persistencia relacional | El dominio posee relaciones estructuradas entre productos, variantes, existencias, usuarios y pedidos. Una base relacional permite mantener dichas relaciones y soportar operaciones consistentes sobre inventario y transacciones. | RNF-04, RNF-07, RNF-08; RF de catálogo, inventario, usuarios, pedidos y pagos. |

### 3.2.1 Distribución de responsabilidades por módulo
| Módulo | Angular | Laravel | MySQL |
|:---|:---:|:---:|---:|
| Usuarios y acceso | Formularios, sesión, perfil y navegación según rol. | Validación, autenticación, autorización y reglas de acceso. | Usuarios, roles, perfil y preferencias. |
| Catálogo e inventario | Catálogo, producto, variantes, búsqueda, filtros y vistas de administración. | Gestión de categorías/productos, validación de variantes y disponibilidad. | Categorías, productos, imágenes/referencias, variantes e inventario. |
| Personalización | Preferencias, favoritos, recientes, relacionados y “Para ti”. | Aplicación de reglas de personalización definidas para el MVP. | Preferencias e interacciones necesarias para construir las secciones personalizadas. |
| Carrito, checkout y pago | Carrito, resumen, captura de datos y comunicación del resultado al usuario. | Validación de compra, coordinación del pago, generación del pedido y consistencia transaccional. | Pedidos, líneas, referencia/estado del pago e inventario relacionado. |
| Pedidos y pickup | Historial del cliente y pantallas operativas para preparación/entrega. | Consulta de pedidos, transiciones de estado y reglas de operación pickup. | Pedido, estado actual y datos necesarios para el flujo operativo. |
| Administración | Interfaces para gestionar catálogo, usuarios, inventario y pedidos. | Permisos administrativos y operaciones autorizadas. | Información administrada por cada módulo, sin acceso directo desde el frontend. |

### 3.2.2 Respuesta a requisitos no funcionales
| Requisito | Respuesta de la arquitectura |
|:---|---:|
| RNF-01 Adaptabilidad | Angular implementará las vistas responsive requeridas para escritorio y móvil. |
| RNF-04 Integridad de inventario | Laravel consultará y actualizará el inventario persistido en MySQL; Angular mostrará la disponibilidad recibida desde el backend. |
| RNF-05 Autorización | Laravel controlará el acceso a operaciones restringidas; Angular adaptará la navegación y las opciones visibles al rol. |
| RNF-06 Seguridad de credenciales | La persistencia no almacenará contraseñas en texto plano; la lógica de autenticación quedará en el backend. |
| RNF-07 Integridad transaccional | Laravel y MySQL deberán mantener coherencia entre pago, pedido e inventario ante operaciones críticas. |
| RNF-08 Mantenibilidad | La separación Angular / Laravel / MySQL define responsabilidades técnicas independientes y evita mezclar interfaz, lógica y persistencia. |
| RNF-09 Disponibilidad técnica | La solución será desplegada en una infraestructura por definir que permita las etapas de operación, prueba y demostración. |
| RNF-11 Manejo de errores | Laravel devolverá respuestas controladas y Angular presentará mensajes orientados al usuario. |

### 3.2.3 Modelo de datos propuesto
El siguiente modelo lógico desarrolla las tareas de UML y base de datos del backlog. Define una propuesta inicial implementable con migraciones, no una base ya desplegada. PK identifica la clave primaria, FK una referencia y 1:N una relación de uno a varios. Los nombres físicos podrán ajustarse sin perder las relaciones ni las restricciones descritas.
<img width="1804" height="1208" alt="Figura 3 Modelo lógico del catálogo y la compra" src="https://github.com/user-attachments/assets/4cc44a2a-5c78-4b8a-89c1-9777f46101c2" />

| Entidad o relación | Atributos y restricciones esenciales |
|:---|---:|
| Rol y Usuario | Rol: id y nombre único. Usuario: id, rol_id, nombre, correo único, password_hash y activo. Un rol tiene varios usuarios. |
| Categoría, Producto y Variante | Producto pertenece a categoría. Variante pertenece a producto; combinación producto/talla/color única. Precio decimal; SKU único y estado activo. |
| ImagenProducto | Ruta de archivo y orden; pertenece a producto y opcionalmente a variante del mismo producto. No se guardan imágenes ajenas a la variante seleccionada. |
| Inventario y Movimiento | Una fila por variante. Existencia y reservado no negativos; reservado no supera existencia. Movimiento registra variación, actor, motivo y fecha. |
| Carrito y LíneaCarrito | Carrito pertenece a usuario; línea referencia variante, cantidad positiva y carrito. Combinación carrito/variante única. Precio final se revalida en servidor. |
| IntentoCompra y Reserva | Intento con usuario, clave idempotente única, estado, importe y vencimiento. Reserva referencia intento y variante; cantidad positiva y vencimiento. Puede existir antes del pedido confirmado. |
| Pedido y LíneaPedido | Pedido referencia usuario e intento único. Línea conserva variante, nombre, talla/color, cantidad, precio y subtotal como fotografía de la compra. No se recalcula con precios futuros. |
| Pago y EventoPago | Pago referencia intento de compra y pedido cuando se confirme; referencia del proveedor única. Evento conserva identificador externo único y resultado procesado. No almacenar datos de tarjeta. |
| HistorialEstado | Pedido, actor y transición con fecha. Solo se admiten cambios autorizados; un pedido entregado no vuelve al flujo normal. |
| Preferencia y categorías preferidas | Usuario tiene preferencias de talla/color. Relación usuario/categoría con clave compuesta evita duplicados. |
| Favorito y VistaReciente | Relación usuario/producto única. Favorito guarda fecha; vista reciente actualiza fecha de última consulta. |

Las claves foráneas evitarán registros huérfanos. Los productos utilizados en pedidos se desactivarán en lugar de eliminarse físicamente. Los importes se manejarán con precisión decimal y se verificará que el total coincida con las líneas. El modelo de la figura resume el núcleo; carrito, intento, eventos y personalización se detallan en la tabla para conservar legibilidad.


### 3.2.4 Secuencia de compra y consistencia
<img width="1804" height="1062" alt="Figura 4 Diagrama de secuencia propuesto para confirmar una compra" src="https://github.com/user-attachments/assets/9e1767ca-d35c-4173-905c-eb2287b01543" />

Angular envía variantes y cantidades; Laravel obtiene precios vigentes y valida existencias. En una transacción corta se reserva stock y se registra el intento de compra. La llamada a la pasarela ocurre fuera de la transacción de base de datos. Un resultado autenticado se procesa con una clave única para impedir pedidos o descuentos de stock duplicados.

Si el pago se confirma, Laravel convierte la reserva en venta y registra pedido, líneas y referencia del pago en una transacción local. Ante rechazo se libera la reserva. Si el resultado es incierto, el intento permanece pendiente de conciliación; el retorno del navegador no se considera prueba suficiente del pago. Una confirmación tardía después del vencimiento exige revalidar stock y resolver la incidencia con la pasarela, sin prometer entrega de una variante agotada. El mecanismo concreto de conciliación depende del proveedor que se seleccione.


### 3.2.5 Casos de uso y estados operativos
| Caso | Actor y precondición | Resultado y excepción |
|:---|:---:|---:|
| CU-01 Consultar y elegir | Cliente; producto publicado | Selecciona variante; si no hay existencia, no puede comprar. RF-05 a RF-11. |
| CU-02 Confirmar compra | Cliente autenticado; carrito válido | Pago verificado y pedido registrado; rechazo o stock insuficiente impiden confirmar. RF-17 a RF-22. |
| CU-03 Preparar pedido | Personal autorizado; pedido pagado recibido | Recibido → En preparación → Listo para recoger. RF-24 a RF-26. |
| CU-04 Entregar pedido | Personal autorizado; pedido listo | Comprobar folio y registrar entrega con actor/fecha. RF-27. |
| CU-05 Mantener inventario | Personal con permiso o administrador | Ajuste por variante con motivo; rechazar saldo negativo o reservado incompatible. RF-28 y RF-30. |
| CU-06 Administrar acceso | Administrador autenticado | Asignar rol permitido; acceso denegado a otro perfil. RF-03 y RF-32. |

Los estados de pago y de preparación son independientes. Solo un pedido con pago confirmado entra al flujo recibido, en preparación, listo para recoger y entregado. Las excepciones de pago se gestionan fuera de ese flujo; nunca se marca como entregado un intento de pago pendiente.


## 3.3 Estructura funcional y navegación

La estructura de navegación se organiza de acuerdo con el perfil del usuario. Las funciones públicas y de cliente se orientan al descubrimiento y compra; las vistas operativas permiten preparar y entregar pedidos; y las vistas administrativas concentran la gestión del catálogo, inventario, usuarios y pedidos.

| Perfil / área | Ruta funcional principal |
|:---|---:|
| Público / Cliente | Inicio → Catálogo → Búsqueda/Filtros → Detalle de producto → Carrito → Checkout → Confirmación / Historial de pedidos. |
| Cliente autenticado | Perfil → Preferencias → Favoritos / Vistos recientemente / Para ti → Pedidos. |
| Personal de tienda | Pedidos → Preparación → Cambio de estado pickup → Listo para recoger → Entregado; operaciones de inventario autorizadas. |
| Administrador | Productos → Categorías → Variantes → Inventario → Usuarios/Roles → Pedidos → Consulta de pagos. |


## 3.4 Wireframes

Los wireframes representan las pantallas principales antes del desarrollo. Se documentan con anotaciones y consideraciones de escritorio y móvil para validar jerarquía, navegación, elementos esenciales y adaptación responsive. Los textos, precios e imágenes utilizados son ejemplos de diseño; únicamente se consideran parte del MVP las funciones respaldadas por los requisitos del proyecto.

<img width="1448" height="1086" alt="Figura 5 Wireframe de Inicio,Catálogo" src="https://github.com/user-attachments/assets/e0dd0586-f38d-4a08-a122-79aaae7fe510" />
Incluye navegación, categorías, filtros y productos. Newsletter y textos comerciales son referencias de diseño sujetas a validación; no amplían el alcance funcional.

<img width="1448" height="1086" alt="Figura 6 Wireframe de Detalle de producto" src="https://github.com/user-attachments/assets/0218f672-3d96-4f4f-8f24-6420ca467ac2" />
Incluye galería, variantes, disponibilidad y compra. Las reseñas visibles en el boceto son una referencia visual y no forman parte del MVP aprobado.

<img width="1448" height="1086" alt="Figura 7 Wireframe de Carrito y checkout" src="https://github.com/user-attachments/assets/dbd31387-0aa3-4674-80e7-d99802363d13" />
Incluye líneas, cantidades y resumen de compra. El checkout deberá indicar pago en línea y recolección en sucursal. Los envíos, descuentos y proveedores de acceso o pago visibles en el boceto no forman parte de las decisiones del MVP.

<img width="1448" height="1086" alt="Figura 8 Wireframe de Acceso y registro" src="https://github.com/user-attachments/assets/8201632f-eb93-4b21-9c76-ec7869b4b10d" />
Incluye inicio de sesión, registro y validaciones. El acceso social y la recuperación de contraseña del boceto son complementarios y requieren priorización antes de implementarse.

<img width="1448" height="1086" alt="Figura 9 Wireframe de Perfil y personalización" src="https://github.com/user-attachments/assets/5c67502e-a9ba-4b34-901e-e41e47f18e8d" />
Incluye datos personales, pedidos, favoritos, recientes, preferencias y Para ti. Las direcciones de envío visibles se excluyen del MVP; los estados de pedido deberán utilizar el flujo pickup definido.

### 3.4.1 Gestión de pedidos pickup

<img width="1804" height="1135" alt="Figura 10 Wireframe propuesto de personal de tienda en escritorio y móvil" src="https://github.com/user-attachments/assets/1201dc2e-bc83-4a56-92f4-437f53f95d0d" />
La bandeja permite buscar por folio y filtrar por estado. El detalle muestra variantes y cantidades antes de marcar el pedido listo. Confirmar entrega exige una acción explícita y conserva actor y fecha. En móvil las filas se convierten en tarjetas y el detalle se abre como vista independiente. El personal solo accede a pedidos operativos autorizados; un error muestra un mensaje y conserva el estado previo. Los datos del boceto son ejemplos, no pedidos reales. Cubre RF-24 a RF-27 y RNF-01, RNF-05 y RNF-11.

### 3.4.2 Administración e inventario

<img width="1804" height="1135" alt="Figura 11 Wireframe propuesto de administración e inventario en escritorio y móvil" src="https://github.com/user-attachments/assets/513ea975-94a3-42c8-9f78-840145bfc90a" />
El administrador busca productos o SKU, mantiene variantes y revisa existencia y reservas. El ajuste requiere cantidad, motivo y confirmación; el servidor rechaza cantidades incompatibles. En móvil se muestran tarjetas por variante, con formularios de una columna. La gestión de usuarios y pagos se alcanza desde navegación administrativa y conserva las restricciones de rol. Los valores del boceto son ilustrativos. Cubre RF-28 a RF-33 y RNF-01, RNF-04 y RNF-05.

### 3.4.3 Reglas de navegación y validación visual
Las siete vistas cubren los tres perfiles del sistema: cliente, personal de tienda y administrador. El flujo principal del cliente será catálogo, detalle, carrito, checkout y confirmación con recolección en sucursal; no se solicitará dirección de envío. En móvil, los listados se reorganizarán en tarjetas o bloques de una columna, los filtros podrán colapsarse y las acciones críticas deberán permanecer accesibles sin desplazamiento horizontal. Los campos conservarán etiquetas visibles y los errores se mostrarán junto a la acción correspondiente.


## 3.5 Definición de contenido

La definición de contenido establece qué información debe existir en cada vista y bajo qué criterio debe utilizarse. El inventario no fija textos comerciales definitivos ni inventa productos, precios o políticas; identifica los tipos de contenido necesarios para que diseño y desarrollo trabajen sobre la misma base.

### 3.5.1 Componentes globales
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Encabezado | Logotipo de Sienna; navegación principal; búsqueda; acceso a cuenta/perfil; acceso al carrito. | Texto / iconos / UI | Debe conservar una jerarquía consistente en las vistas principales. |
| Navegación | Categorías y secciones principales disponibles para el usuario. | Texto / UI | La denominación final dependerá de la organización definitiva del catálogo. |
| Búsqueda | Campo de búsqueda y mensajes asociados a resultados o ausencia de resultados. | Texto / UI | Los criterios de búsqueda se alinearán con el catálogo implementado. |
| Footer | Información de Sienna; categorías; atención al cliente; contacto; privacidad; términos y otros enlaces aplicables. | Texto / enlaces | No incluir enlaces legales o de contacto que todavía no hayan sido proporcionados o aprobados. |
| Mensajes del sistema | Confirmaciones, advertencias, validaciones y errores orientados al usuario. | Texto / UI | Lenguaje breve, comprensible y sin detalles técnicos internos. |

### 3.5.2 Inicio y catálogo
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Hero principal | Imagen de colección; etiqueta de temporada o categoría; título de campaña; descripción breve y llamadas a la acción. La propuesta original utiliza como referencia “Cápsula Lino & Seda”. | Texto / imagen / UI | El texto de campaña es editable y no debe considerarse definitivo hasta su aprobación. |
| Categorías | Opciones para consultar o filtrar categorías de productos. | Texto / UI | Deben corresponder a categorías realmente registradas. |
| Productos destacados / catálogo | Imagen, nombre, categoría, descripción breve, precio y disponibilidad de cada producto. | Texto / imagen | La disponibilidad debe proceder del sistema y no de texto capturado manualmente. |
| Acciones de producto | Consultar producto y guardar/quitar de favoritos cuando corresponda. | Iconos / UI | Las acciones deben ser consistentes con las funciones habilitadas. |
| Filtros | Categoría, colección/característica, talla y rango de precio según la propuesta original; podrán ajustarse a los filtros finalmente implementados. | Texto / UI | Incluir acciones para aplicar y restablecer filtros. |
| Identidad de marca | Contenido editorial relacionado con elaboración, materiales y propuesta de valor. La versión original incluye “Confección consciente en talleres artesanales ibéricos”. | Texto / imagen | Debe validarse con la identidad comercial real de Sienna antes de publicación. |
| Información de producción | Información sobre materiales seleccionados y procesos de producción. | Texto | Solo debe publicarse información proporcionada o validada por la marca. |
| Suscripción | Campo de correo y acción de suscripción, si esta función permanece dentro del diseño final. | Texto / formulario | No se asume una plataforma externa de newsletter. |

### 3.5.3 Detalle de producto
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Galería | Imagen principal y fotografías adicionales del producto. | Imagen / UI | Las imágenes deben corresponder al producto y, cuando aplique, a sus variantes. |
| Información principal | Nombre, categoría, precio, descripción o características disponibles. | Texto | Información proveniente del catálogo administrado. |
| Variantes | Tallas y colores disponibles. | Texto / UI | Solo mostrar combinaciones registradas para el producto. |
| Disponibilidad | Estado de existencia de la variante seleccionada. | Texto / indicador | Debe estar ligado al inventario registrado. |
| Acción de compra | Cantidad seleccionada y botón para agregar al carrito. | UI | La acción debe bloquear variantes sin disponibilidad. |
| Favoritos | Acción para guardar o quitar producto de favoritos. | UI | Disponible para usuario autenticado según la implementación final. |
| Información complementaria | Materiales, cuidados u otra información comercial disponible del producto. | Texto | No inventar datos de cuidado o composición inexistentes. |
| Productos relacionados | Productos sugeridos mediante reglas simples del catálogo. | Texto / imagen | Debe utilizar productos reales y activos del sistema. |

### 3.5.4 Acceso y registro
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Inicio de sesión | Correo/credencial, contraseña, acción de ingreso y mensajes de validación. | Texto / formulario | Las credenciales inválidas deben informar el error sin exponer datos sensibles. |
| Registro | Campos requeridos para crear la cuenta y acción de confirmación. | Texto / formulario | Solo solicitar la información que el equipo defina como necesaria. |
| Recuperación / ayuda | Enlace o indicación para recuperación de acceso si se implementa. | Texto / enlace | No definir mecanismo específico hasta implementarlo. |
| Beneficios de cuenta | Mensajes de apoyo sobre favoritos, seguimiento de pedidos, preferencias u otras funciones disponibles. | Texto / iconos | Deben corresponder a funciones reales del MVP. |

### 3.5.5 Carrito y checkout
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Líneas del carrito | Imagen, producto, variante, cantidad, precio, subtotal y opción de eliminación. | Texto / imagen / UI | Debe reflejar las selecciones y precios del sistema. |
| Resumen del pedido | Subtotal y total de la compra; otros conceptos solo si realmente aplican. | Texto / datos | No inventar impuestos, envío o cargos no definidos en el proyecto. |
| Validaciones | Mensajes por datos faltantes, cambios de disponibilidad o errores previstos. | Texto / UI | Redacción clara y orientada a la acción. |
| Pickup | Indicación de recolección en sucursal y datos que el equipo defina para la entrega. | Texto / UI | El MVP contempla una sola sucursal y no incluye envío a domicilio. |
| Pago | Acción para iniciar el pago y mostrar el resultado de la operación. | Texto / UI | El proveedor específico de pasarela permanece pendiente de selección. |
| Confirmación | Identificador de pedido, estado inicial e instrucciones posteriores a una compra exitosa. | Texto / datos | Debe mostrarse únicamente después de una operación válida. |

### 3.5.6 Perfil y personalización
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Datos del perfil | Información del usuario que pueda consultarse y modificarse. | Texto / formulario | Los campos definitivos dependen del modelo de usuario implementado. |
| Preferencias | Talla, color y categorías de interés. | Texto / UI | La información alimenta las reglas de personalización. |
| Favoritos | Listado de productos guardados por el usuario. | Texto / imagen / UI | Utilizar productos reales y su información vigente. |
| Vistos recientemente | Productos consultados recientemente por el usuario autenticado. | Texto / imagen | El contenido proviene del historial registrado por el sistema. |
| Para ti | Selección personalizada derivada de preferencias e interacciones registradas. | Texto / imagen | No implica Machine Learning avanzado; las reglas exactas quedan por definir técnicamente. |
| Historial de pedidos | Pedidos del cliente y estado actual. | Texto / datos | El usuario solo debe consultar sus propios pedidos. |

### 3.5.7 Pedidos y pickup
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Bandeja de pedidos | Identificador, fecha, productos/resumen y estado operativo del pedido. | Texto / datos / UI | Visible para personal autorizado. |
| Estados pickup | Recibido, en preparación, listo para recoger y entregado. | Texto / UI | Utilizar la misma denominación en todas las vistas. |
| Detalle del pedido | Productos, variantes, cantidades, importes y referencia de pago disponible. | Texto / datos | La información debe derivarse del pedido registrado. |
| Acciones operativas | Cambiar estado, confirmar listo para recoger y confirmar entrega. | UI | Solo para roles con permisos correspondientes. |

### 3.5.8 Administración
| Sección / elemento | Contenido definido | Tipo de contenido | Criterio / observación |
|:---|:---:|:---:|---:|
| Productos y categorías | Formularios/listados para registrar, modificar, activar o desactivar productos y categorías. | Texto / formularios / UI | Los campos deben corresponder al modelo de datos implementado. |
| Variantes e inventario | Talla, color, existencias y disponibilidad asociada. | Texto / datos / UI | Mantener relación clara entre variante e inventario. |
| Pedidos | Listado y detalle de pedidos registrados. | Texto / datos | Acceso restringido al rol administrador. |
| Usuarios y roles | Listado de usuarios y controles para modificar rol o estado autorizado. | Texto / datos / UI | No exponer contraseñas ni datos de autenticación sensibles. |
| Pagos | Estado o referencia del pago asociado al pedido. | Texto / datos | No se define todavía un proveedor específico. |

### 3.5.9 Recursos visuales
| Recurso | Uso | Criterio |
|:---|:---:|---:|
| Imagen principal de colección | Hero de Inicio | Fotografía o recurso visual autorizado que represente la colección/campaña. |
| Fotografías de productos | Catálogo, detalle, favoritos, vistos recientemente, “Para ti” y carrito | Imágenes proporcionadas por la marca o con autorización de uso; deben identificar claramente el producto correspondiente. |
| Imagen editorial de marca / taller | Sección de identidad de marca | Recurso visual que acompañe el contenido sobre elaboración, materiales o identidad de Sienna, siempre que exista autorización y corresponda a información real. |
| Logotipo de Sienna | Encabezado, acceso y footer | Activo oficial proporcionado o aprobado por la marca. |
| Iconografía | Navegación, favoritos, perfil, carrito, estados y acciones | Conjunto consistente de iconos con licencia compatible o recursos propios. |

### 3.5.10 Tono, tipografía y licencias
La propuesta visual utiliza un tono elegante, moderno y cercano. Las referencias a identidad artesanal, materiales o procedencia deben validarse con Sienna antes de publicarse. En registro, pago, pedidos y errores se priorizarán instrucciones claras y comprensibles.

La interfaz utilizará una combinación tipográfica que permita distinguir títulos, textos, navegación y botones; la familia tipográfica definitiva todavía no está aprobada. Las imágenes, iconos y tipografías deberán ser recursos propios de Sienna o contar con autorización o licencia compatible con el proyecto. Los datos legales, de contacto y las políticas deberán provenir de información proporcionada o validada por la tienda.

## 4.1 Correspondencia entre alcance, requisitos y diseño

La consistencia del documento se comprueba relacionando cada módulo del alcance con requisitos, arquitectura, diseño de interfaz y contenido. Esta correspondencia evita que una pantalla o actividad exista únicamente por preferencia visual y facilita que las decisiones posteriores puedan rastrearse hasta una necesidad definida.
| Módulo | Requisitos base | Diseño / evidencia |
|:---|:---:|---:|
| Usuarios y acceso | RF-01 a RF-04; RNF-05, RNF-06 | Wireframe de acceso/registro; perfil; autorización en Laravel. |
| Catálogo y productos | RF-05 a RF-11; RNF-01 a RNF-04 | Inicio/catálogo y detalle de producto; Angular + Laravel + MySQL. |
| Personalización | RF-12 a RF-16; RNF-02, RNF-03, RNF-10 | Perfil/personalización, favoritos, recientes y Para ti. |
| Carrito, checkout y pago | RF-17 a RF-21; RNF-05, RNF-07, RNF-11 | Wireframe carrito/checkout; lógica transaccional backend. |
| Pedidos y pickup | RF-22 a RF-27; RNF-05, RNF-07, RNF-11 | Historial de pedidos y flujo operativo pickup. |
| Inventario operativo | RF-28; RNF-04, RNF-05 | Administración de existencias y validación de variante. |
| Administración | RF-29 a RF-33; RNF-05, RNF-08 | Módulos administrativos y control por rol. |

## 4.2 Decisiones pendientes de validación

Para evitar introducir datos no confirmados, las siguientes decisiones se mantienen abiertas y deberán cerrarse durante la planeación técnica o el desarrollo:
- Proveedor específico de la pasarela de pago.
- Proveedor de hosting o infraestructura de despliegue.
- Métricas numéricas definitivas de rendimiento y disponibilidad.
- Reglas y ponderaciones exactas utilizadas para construir la sección “Para ti”.
- Familias tipográficas definitivas y banco final de fotografías autorizado por Sienna.
- Textos legales, políticas y datos de contacto definitivos.
Mantener estas decisiones como pendientes no impide definir la estructura del MVP; evita presentar como acordada información que el equipo todavía no ha confirmado.

## 4.3 Auditoría S0 R14 contra la rúbrica

La auditoría S0-R14 compara el informe con los criterios generales y específicos de la rúbrica F-ACAD-174. No asigna una calificación ni sustituye la evaluación del profesor. “Integrado” indica que el criterio cuenta con evidencia localizable en el informe; “parcial” identifica una condición que depende de evidencia o validación todavía no disponible.

| Criterio de rúbrica | Ubicación | Estado documental | Evidencia / observación |
|:---|:---:|:---:|---:|
| Cumplimiento de la actividad | Documento completo | Integrado | El informe reúne problemática, objetivos, alcance, requisitos, riesgos, metodología, tareas, cronograma, arquitectura, wireframes, contenido y anexos. |
| Calidad del trabajo | Documento completo | Integrado | Contenido desarrollado, trazable y organizado mediante tablas, criterios de aceptación, diagramas y evidencias. |
| Creatividad y originalidad | Arquitectura, wireframes y metodología | Integrado | La propuesta adapta arquitectura, navegación, tablero, wireframes y flujo pickup a las necesidades definidas para SiennaWork. |
| Presentación y orden | Portada, índice, numeración y formato | Integrado | Estructura uniforme, tablas con encabezados, figuras identificadas y paginación continua después de la portada. |
| Ortografía y redacción | Documento completo | Revisado | Redacción técnica y académica revisada para mantener términos y nombres consistentes. |
| Entrega y responsabilidad | Plataforma académica | Por comprobar | La puntualidad y el comprobante de entrega son evidencia externa al archivo. |
| Portada y estructura documental | Portada e índice | Integrado | Equipo 3, nombres completos, asignatura, profesor, fecha, índice y numeración. |
| Problemática y justificación | 1.1 y 1.2 | Parcial | La problemática cuenta con sustento documental inicial y justificación práctica, funcional, teórica/tecnológica y metodológica. Falta evidencia primaria autorizada de la tienda. |
| Objetivos | 1.3 y matriz OE | Integrado | Objetivo general y 12 objetivos específicos en infinitivo, relacionados con requisitos y formas de comprobación. |
| Alcance, limitaciones y MVP | 1.4 y 1.5 | Integrado | Funciones, usuarios, plazo, una sucursal, exclusiones y priorización MoSCoW claramente delimitados. |
| Requisitos funcionales y no funcionales | 2.1 a 2.3 | Integrado | 33 RF y 11 RNF numerados, priorizados, verificables y relacionados con criterios de aceptación. |
| Análisis de riesgos | 2.4 | Integrado | 12 riesgos originales conservados con probabilidad, impacto, estimación, categoría y plan de mitigación propuesto. |
| Metodología y roles | 2.5 y Evidencia 1 | Integrado | Scrum + Kanban justificados; roles, DoR, DoD, contingencias y flujo real de Notion documentados. |
| Separación del proyecto en tareas | 2.6 y Anexo A | Integrado | 82 tareas y 361 Story Points con origen/requisito, dependencias y criterio de terminado. |
| Cronograma | 2.7 y Excel complementario | Integrado | Línea base corregida del 21/09/2026 al 15/12/2026, hitos verificables, responsables, secuencia lógica y trabajo paralelo cuando aplica. |
| Estructura web y tecnologías | 3.1 a 3.3 | Integrado como propuesta | Arquitectura Angular-Laravel-MySQL justificada por requisitos, modelo lógico, secuencia y casos de uso. |
| Wireframes | 3.4, Figuras 5 a 11 | Integrado como diseño | Pantallas principales de cliente, personal y administrador; navegación, anotaciones y consideraciones responsive. |
| Definición de contenido | 3.5 | Integrado | Inventario por vista, tipos de texto e imagen, tono, recursos, criterios de selección y licencias. |


### 4.3.1 Acciones de cierre documental
Antes de la entrega, el equipo deberá adjuntar el cronograma final y conservar evidencia del envío en la plataforma académica. La única condición documental que permanece abierta por falta de información verificable es la evidencia primaria autorizada del diagnóstico con la tienda. No se incorporan entrevistas, métricas ni resultados que no hayan sido proporcionados por el equipo.

## 4.4 Conclusiones

La formulación de SiennaWork transforma una necesidad de digitalización en una propuesta delimitada, trazable y planificable. La problemática se relaciona con objetivos, alcance, requisitos, riesgos, tareas y criterios de aceptación, de modo que el equipo pueda avanzar al desarrollo con una referencia común y verificable.

La arquitectura Angular-Laravel-MySQL separa la experiencia de usuario, las reglas de negocio y la persistencia; el modelo de datos, los casos de uso, los wireframes y el inventario de contenido complementan esta definición técnica. El cronograma revisado hasta el 15 de diciembre establece una línea base para construir, probar, desplegar y demostrar el MVP con una dedicación aproximada del 50 %.

El documento mantiene abiertas únicamente las decisiones que todavía requieren validación, como proveedor de pago, alojamiento, métricas cuantitativas y elementos visuales definitivos. Esta separación entre decisiones confirmadas y pendientes evita presentar supuestos como hechos y permite que la documentación siga siendo útil durante los siguientes Sprints.


La documentación completa se integrará conforme
avance el desarrollo del proyecto.
