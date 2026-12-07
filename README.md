# SiennaWork — Frontend y documentación académica

**Universidad Tecnológica de Torreón** · Formulación de Proyectos de Tecnología · **Unidades 1–3**<br>
**Proyecto:** SiennaWork, plataforma web de comercio electrónico para tienda de ropa, con **compra en línea y recolección en una sola sucursal (pickup)**.  
**Responsables de la entrega:** Natalia Anile Díaz Alvarado y Juan Miguel Hinojos Gutiérrez (Mike).  
**Última actualización documental:** 4 de diciembre de 2026.<br>
**Repositorios de la organización:** [SIENNA_FRONT](https://github.com/SIENNA-WEB/SIENNA_FRONT) · [SIENNA_BACK](https://github.com/SIENNA-WEB/SIENNA_BACK).

> **Guía de lectura.** Los capítulos **1–4** integran la documentación de la **Unidad 1** (antecedentes, análisis, requisitos, riesgos, metodología y diseño). Los capítulos **5–13** conservan la documentación de la **Unidad 2**. Los capítulos **14–23** agregan el seguimiento de **Unidad 3** sin sustituir el material anterior. Los diagramas y requisitos previos se conservan como antecedentes cuando la evolución del proyecto los ajusta.

## Resumen técnico y estado verificable

| Elemento | Tecnología | Evidencia y estado a la fecha |
|---|---|---|
| **Frontend** | Angular 22, TypeScript, SCSS | Aplicación navegable para Cliente, Personal y Administrador, con catálogo, detalle, carrito demo, perfil, pedidos, Style Studio y paneles operativos. En este workspace, el 04/12/2026, pasaron **72/72 tests en 8 archivos** y el build de producción finalizó correctamente, con advertencias de presupuesto SCSS documentadas en §19. |
| **Responsive** | CSS/SCSS con media queries | **Implementado en Angular**, con evidencia de ficha del cliente y pedidos operativos en formato móvil. Las capturas prueban estados visibles; no equivalen a una auditoría exhaustiva de accesibilidad. |
| **Interacción académica** | Servicios Angular con datos de demostración | Carrito, pedidos, cambios de estado y ajustes de productos/usuarios cuentan con lógica demostrativa. **No implica almacenamiento persistente ni compras reales**. |
| **Backend** | Laravel 13, PHP, Composer | `main` incluye rutas/lógica parcial para autenticación, catálogo, disponibilidad, favoritos y carrito, y rutas adicionales para Sprint 2. El reporte JUnit incluido acredita 72 tests/335 aserciones; pedidos/checkout, MFA, recuperación, sesiones API, Shopify y operaciones staff/admin tienen controladores placeholder HTTP 501. Integración E2E pendiente. |
| **Base de datos** | MySQL | Existen migraciones para las entidades del dominio y las tablas base de Laravel/Sanctum. La ejecución contra una base aislada y la persistencia integrada deben verificarse antes de afirmar disponibilidad operativa. |
| **Pagos** | Pasarela por definir | Representados en la experiencia y diseño; **no hay transacciones reales ni proveedor integrado**. |
| **Diseño UX/UI** | Figma | Enlaces definitivos del Cliente y de Personal/Administrador, documentados en el capítulo 6. |
| **Colaboración** | Git + GitHub | Se conservan las evidencias históricas de PR #1–#4. La rama `feat/u3-catalogo-issue-6` y la PR #14 aparecen en el handoff; su estado de merge, aprobación y CI no está confirmado en este documento. |

El handoff de Unidad 3 reporta una ejecución V5.1 de **137/137 pruebas** y build de producción el 03/12/2026. Ese dato se conserva como evidencia previa, pero **no coincide con la copia local probada para esta actualización** (72/72); no se deben sumar ni intercambiar ambos resultados. Consultar [§19, pruebas y resultados](#19-plan-de-pruebas-y-resultados) para el alcance y las limitaciones.

### Ejecución local del maquetado

Desde la raíz de `SIENNA_FRONT`, con **Node.js 24 LTS recomendado** y npm compatible con `package.json`:

```bash
npm ci
npm start
```

Abrir `http://localhost:4200` y visitar, por ejemplo, `/catalogo`, `/producto/1`, `/carrito`, `/perfil`, `/personal` y `/administracion`. Para validar la compilación:

```bash
npm run build
```

En compilaciones de producción, los estilos de componente generan una advertencia al superar 4 kB y bloquean la compilación al superar 10 kB.

El prototipo permite demostrar pantallas e interacciones con información ficticia. El flujo de pago, las cuentas persistentes y las reglas transaccionales definitivas se desarrollarán mediante Laravel/MySQL en una fase posterior. **No se deben utilizar credenciales o información personal reales en el entorno demo.**

## Equipo responsable y aportaciones realizadas

| Integrante | Función en Unidad 2 | Aportaciones documentadas |
|---|---|---|
| **Natalia Anile Díaz Alvarado** | Scrum Master, coordinación e integración, desarrollo frontend | Organización de la Unidad 2, guía Git/GitHub, repositorios y documentación; base de Angular y PR [#1](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/1), catálogo/detalle y PR [#2](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/2), carrito/checkout/pedidos y PR [#3](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/3), además de acceso/registro/perfil evidenciados en commits; integración y revisión del informe académico. |
| **Juan Miguel Hinojos Gutiérrez (Mike)** | Product Owner, modelado de datos y desarrollo frontend operativo | Definición funcional de pickup, DER y diccionario, integración de Unidad 1 al README, maquetado de Personal y Administrador incorporado mediante PR [#4](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/4), implementación responsive reportada por el equipo, revisión técnica y preparación del backend Laravel. |

Las contribuciones de código se consultan en el historial de GitHub; esta distribución describe actividades documentadas y evita atribuir automáticamente la autoría de todo material histórico a quienes realizan la entrega final.

---
## Índice general

### Unidad 1 — formulación

1. [1.1 Problemática](#11-problemática)
2. [1.2 Justificación](#12-justificación)
3. [1.3 Objetivos del proyecto](#13-objetivos-del-proyecto)
4. [1.4 Alcance, limitaciones y MVP](#14-alcance-limitaciones-y-mvp)
5. [1.5 Actores y usuarios del sistema](#15-actores-y-usuarios-del-sistema)
6. [2.1 Requisitos funcionales](#21-requisitos-funcionales)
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



### Unidad 2 — construcción documental y evidencias

- [5. Propósito, alcance y rúbrica](#5-unidad-2--propósito-alcance-y-entregables)
- [6. Figma, UX y maquetado](#6-prototipado-perfiles-y-maquetado-angular)
- [7. Arquitectura y UML](#7-arquitectura-de-la-solución-y-casos-de-uso-uml)
- [8. DER y diccionario](#8-modelo-entidad-relación-y-diccionario-de-datos-v21)
- [9. Git/GitHub, workflow y colaboración](#9-control-de-versiones-y-colaboración-con-git-y-github)
- [10. Instalación, pruebas y límites](#10-instalación-calidad-pruebas-y-límites-del-prototipo)
- [11. Evidencias y anexos](#11-evidencias-anexos-y-trazabilidad-de-la-entrega)
- [12. Pendientes](#12-pendientes-priorizados-y-plan-de-cierre)
- [13. Conclusiones](#13-conclusión-de-unidad-2)

### Unidad 3 — construcción, integración y calidad

- [14. Construcción del MVP y UI/UX](#14-construcción-del-mvp-y-uiux)
- [15. Arquitectura y patrones de diseño](#15-arquitectura-y-patrones-de-diseño)
- [16. API, persistencia e integración de pagos](#16-api-persistencia-e-integración-de-pagos)
- [17. Seguridad y control de acceso](#17-seguridad-y-control-de-acceso)
- [18. Git, Scrum y riesgos por sprint](#18-git-scrum-y-riesgos-por-sprint)
- [19. Plan de pruebas y resultados](#19-plan-de-pruebas-y-resultados)
- [20. Defectos, auditoría y seguimiento](#20-defectos-auditoría-y-seguimiento)
- [21. CI/CD, despliegue y logging](#21-cicd-despliegue-y-logging)
- [22. Manual de usuario y evidencias](#22-manual-de-usuario-y-evidencias)
- [23. Trazabilidad y conclusión de Unidad 3](#23-trazabilidad-y-conclusión-de-unidad-3)

---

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
| R-05 Tiempo | Tareas no concluidas en el tiempo especificado | Probable (4) × Significativo (3) = Alta (12) | Revisar dependencias y capacidad; dividir tareas extensas, priorizar funciones MUST y reprogramar actividades secundarias sin alterar el alcance esencial. | Natalia + Mike. Señal: desviación de una fecha comprometida. | 
| R-06 Equipo | Falta de comunicación | Moderado (3) × Significativo (3) = Medio (9) | Actualizar el tablero, registrar bloqueos y siguiente paso, y asignar un responsable claro para cada actividad antes de iniciar el trabajo. | Natalia. Señal: estados o instrucciones contradictorias. | 
| R-07 Técnico | Falla del equipo | Poco probable (2) × Insignificante (1) = Muy bajo (2) | Conservar el código en el repositorio y los documentos en almacenamiento compartido; restaurar el entorno en otro equipo disponible si fuera necesario. | Cada integrante. Señal: pérdida de acceso al entorno local. | 
| R-08 Externo / técnico | Falla en la API de pagos | Raro (1) × Insignificante (1) = Muy bajo (1) | Probar la integración en ambiente de pruebas y evitar confirmar un pedido como pagado cuando el servicio no devuelva un resultado verificable. | Mike + Natalia. Señal: error, timeout o resultado inconcluso de la pasarela. | 
| R-09 Tiempo / calidad | Tarea entregada a tiempo pero no en forma | Moderado (3) × Mayor (4) = Alta (12) | Aplicar criterios de aceptación, REVIEW y TESTING / VALIDATION; devolver la tarea a IN PROGRESS cuando no cumpla el Definition of Done. | Revisor asignado. Señal: observaciones de revisión no resueltas. | 
| R-10 Tiempo | Imprevistos a la hora de realizar las actividades | Moderado (3) × Significativo (3) = Medio (9) | Identificar tareas críticas, conservar margen de recuperación y redistribuir apoyo antes de posponer funciones obligatorias del MVP. | Natalia. Señal: bloqueo inesperado que afecta dependencias. | 
| R-11 Técnico | Incongruencias entre el Front y el Back | Raro (1) × Menor (2) = Muy bajo (2) | Definir contratos de API, datos de ejemplo y formatos esperados; ejecutar pruebas de integración antes de considerar terminado el módulo. | Natalia + Mike (seguimiento actual). Señal: campos o respuestas incompatibles. | 
| R-12 Técnico | Incongruencias entre la BD y el Back | Raro (1) × Menor (2) = Muy bajo (2) | Versionar migraciones, revisar relaciones y ejecutar pruebas de persistencia e integridad antes de integrar cambios al flujo principal. | Mike. Señal: error de esquema, relación o integridad referencial. | 

## 2.5 Metodología de trabajo y roles

### 2.5.1 Enfoque metodológico
SiennaWork utilizará Scrum como marco principal de organización y un tablero Kanban en Notion como herramienta de seguimiento. Scrum permitirá seleccionar y revisar trabajo por Sprint, mientras que Kanban hará visible el estado de cada actividad y los bloqueos que puedan impedir su avance.
La metodología se adapta al tamaño del equipo y al contexto académico. No se busca reproducir ceremonias de forma rígida, sino mantener prioridades, dependencias, revisión y criterios de cierre suficientemente claros para coordinar el proyecto.

### 2.5.2 Roles vigentes del equipo
| Integrante | Rol | Responsabilidades principales |
|:---|:---|---|
| **Juan Miguel Hinojos Gutiérrez (Mike)** | Product Owner, desarrollador Angular y backend/BD | Priorizar y validar el alcance del MVP; definir reglas de compra pickup; revisar el modelo de datos, Laravel y documentación técnica; desarrollar la adaptación responsive del frontend. |
| **Natalia Anile Díaz Alvarado** | Scrum Master, líder técnica, frontend e integración | Coordinar actividades, comunicar bloqueos y avances; configurar y mantener la organización de repositorios; documentar el flujo Git; preparar Angular; revisar prototipos y consolidar los entregables de ambas unidades. |

Los responsables aquí indicados corresponden a la **etapa actual de Unidad 2**. El plan y los anexos de Unidad 1 funcionan como línea base de planificación, no como registro de autoría de los aportes de Unidad 2.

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

La agrupación por fases no implica que cada fase corresponda a un Sprint independiente. Algunas actividades pueden ejecutarse en paralelo cuando sus dependencias y responsables lo permiten. La organización futura se ajustará a la capacidad real de Natalia y Mike. Los 361 SP son esfuerzo relativo, no horas. La capacidad supuesta del Excel requiere revisión para ajustarse a los dos responsables actuales antes de comprometer cada Sprint.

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

Archivo complementario: Cronograma de SiennaWork (planeación histórica de Unidad 1) en formato Excel. El documento conserva el detalle por tarea, responsables, fechas, duración, porcentaje de avance y diagrama de Gantt. Cualquier ajuste posterior deberá registrarse sin eliminar la línea base, para poder comparar la planeación con el avance real.
[Cronograma TIENDA DE ROPA SIENNA.xlsx](https://github.com/user-attachments/files/33900937/Cronograma.TIENDA.DE.ROPA.SIENNA.xlsx)


### 2.7.1 Hitos de la línea base
| Hito | Fecha prevista | Responsables principales | Resultado verificable |
|:---|:---:|:---:|---:|
| Planeación de Unidad 1 | 30/09/2026 | Natalia + equipo | Documento, requisitos, metodología, backlog y cronograma integrados y revisados. |
| Base técnica | 14/10/2026 | Natalia + Mike | Angular, Laravel y MySQL configurados y comunicados en entorno de prueba. |
| Usuarios y acceso | 27/10/2026 | Mike + Natalia | Registro, sesión, perfil, roles y permisos comprobables. |
| Catálogo e inventario | 07/11/2026 | Mike + Natalia | Catálogo navegable con variantes e inventario consultable. |
| Personalización | 17/11/2026 | Natalia + Mike | Preferencias e interacciones alimentan las funciones personalizadas del MVP. |
| Compra y pago | 05/12/2026 | Natalia y Mike | Carrito, checkout, pago, pedido e inventario mantienen un flujo coherente. |
| Pedidos y pickup | 11/12/2026 | Mike + Natalia | Pedido puede avanzar por recibido, en preparación, listo para recoger y entregado. |
| Calidad y regresión | 12/12/2026 | Todo el equipo | Flujos críticos revisados y sin incidencias bloqueantes conocidas. |
| Cierre y demostración | 15/12/2026 | Todo el equipo | MVP demostrable, documentación disponible y validación final registrada. |

<img width="1978" height="1058" alt="Figura 1  Línea base del proyecto por fases a partir del cronograma corregido" src="https://github.com/user-attachments/assets/3dcf80dc-676d-4c13-8c09-0fdb2fa8e7d0" />

### 2.7.2 Control de coherencia del calendario
La línea base académica de la Unidad 1 utilizó supuestos de capacidad y dedicación del equipo de entonces. Para el seguimiento actual se trabaja con Natalia y Mike; cualquier fecha o carga de trabajo debe recalcularse con la disponibilidad efectiva de ambas personas. Esta capacidad es una referencia de planificación, no un registro de horas efectivamente trabajadas. Las fases se superponen cuando existen responsables distintos y las dependencias permiten trabajo paralelo.

La línea base fue revisada para evitar domingos como fecha de inicio o entrega. Las tareas dependientes se programan después de contar con una base técnica suficiente, mientras que actividades independientes pueden desarrollarse en paralelo. Las actividades que inician y terminan el mismo día representan trabajo planificado dentro de una misma jornada y deberán interpretarse de acuerdo con la fórmula de duración utilizada en el Excel.

Las fechas mostradas son compromisos de planeación. El avance real se actualizará en el archivo complementario y en el tablero del proyecto; ante un retraso se registrará la nueva fecha, la causa y el efecto sobre las dependencias, conservando la línea base para comparación.


## 3.1 Arquitectura web

> **Nota de versión:** este capítulo reproduce la propuesta académica de Unidad 1. La arquitectura para Unidad 2, su estado de implementación y las decisiones pendientes se documentan en el capítulo 7.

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
| RNF-01 Adaptabilidad | El equipo confirma que Mike ya implementó la responsividad en Angular. Su alcance se acreditará con capturas y pruebas por resolución; las versiones móviles de Figma pueden documentarse por separado. |
| RNF-04 Integridad de inventario | Laravel consultará y actualizará el inventario persistido en MySQL; Angular mostrará la disponibilidad recibida desde el backend. |
| RNF-05 Autorización | Laravel controlará el acceso a operaciones restringidas; Angular adaptará la navegación y las opciones visibles al rol. |
| RNF-06 Seguridad de credenciales | La persistencia no almacenará contraseñas en texto plano; la lógica de autenticación quedará en el backend. |
| RNF-07 Integridad transaccional | Laravel y MySQL deberán mantener coherencia entre pago, pedido e inventario ante operaciones críticas. |
| RNF-08 Mantenibilidad | La separación Angular / Laravel / MySQL define responsabilidades técnicas independientes y evita mezclar interfaz, lógica y persistencia. |
| RNF-09 Disponibilidad técnica | La solución será desplegada en una infraestructura por definir que permita las etapas de operación, prueba y demostración. |
| RNF-11 Manejo de errores | Laravel devolverá respuestas controladas y Angular presentará mensajes orientados al usuario. |

### 3.2.3 Modelo de datos propuesto

> **Modelo histórico de U1:** esta figura se conserva como antecedente. El modelo actualizado de **21 entidades**, sus campos y el DER v2.1 de Unidad 2 se encuentran en el capítulo 8; ante diferencias, consultar dicho modelo y las migraciones una vez verificadas.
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


La documentación de Unidad 2 y sus evidencias se desarrolla a continuación. La implementación y las pruebas siguen el estado declarado y verificable, no la funcionalidad hipotética del plan de Unidad 1.

---

## 5. Unidad 2 — Propósito, alcance y entregables

### 5.1 Objetivo de la unidad

Dar continuidad a la formulación de SiennaWork mediante un prototipo navegable, maquetado Angular alineado con los wireframes de Unidad 1, un modelo de datos definido, diagramas de arquitectura y UML, repositorios compartidos con un proceso documentado de versionamiento y un README capaz de presentar ambas unidades y sus evidencias.

### 5.2 Criterios específicos de la rúbrica

La Unidad 2 evalúa **nueve criterios**. Cada uno se aborda con contenido sustantivo en este README y evidencia complementaria en las carpetas `docs/` y el informe final. **Evidencia presente** no equivale a la aprobación automática del docente.

| Criterio | Desarrollo incluido | Evidencia localizable |
|---|---|---|
| **U2-R01 — Maquetado fiel y semántico** | Componentes por pantalla, rutas, formularios, estados y responsive. | §6.4 y §10; `src/app/pages/`, `src/app/app.routes.ts`, capturas de Cliente, Administración y móvil. |
| **U2-R02 — Prototipado y UX** | Recorridos de Cliente, Personal y Administrador. | §6.1–§6.3; enlaces de Figma y capturas de las vistas. |
| **U2-R03 — README integra U1+U2** | Problema, requisitos, riesgos, planificación y documentación técnica de las dos unidades. | Capítulos 1–13; informe final en `docs/anexos/`. |
| **U2-R04 — Justificación Git/GitHub** | Separación de repositorios, historial, trazabilidad, recuperación y colaboración. | §9.1 y guía de Git/GitHub adjunta. |
| **U2-R05 — Workflow, ramas y PR** | Desarrollo en ramas, convención de commits, PR, revisiones y merges. | §9.2–§9.5; PR #1 a #4 en §9.7. |
| **U2-R06 — Configuración y seguridad** | Repositorios privados, permisos, `.gitignore` y exclusión de secretos. | §9.6; `.gitignore` de Angular revisado en la copia del proyecto. |
| **U2-R07 — Actividad real del repositorio** | Autores, historial y cuatro PR fusionados; acceso docente. | §9.7 y evidencias de GitHub. |
| **U2-R08 — Arquitectura + UML + DER** | Arquitectura de tres capas, casos de uso de los tres perfiles y general, DER actualizado. | §7–§8; `docs/diagramas/`. |
| **U2-R09 — Diccionario de datos** | 21 entidades, campos, claves, tipos, relaciones y correcciones aprobadas. | §8.2 y diccionario adjunto en `docs/anexos/`. |

**Alcance temporal:** el entregable de Unidad 2 documenta la base técnica, la interfaz y su operación académica. No presenta Laravel/MySQL ni los pagos como componentes integrados cuando las evidencias disponibles no lo confirman. La entrega inicialmente prevista era el 23 de octubre de 2026; conservar el comprobante de envío con su fecha efectiva.

### 5.3 Criterios generales

| Criterio | Cómo debe acreditarse |
|---|---|
| Cumplimiento de la actividad | Entregar todos los apartados de Unidad 2 y comprobar enlaces/archivos solicitados. |
| Calidad técnica | Coherencia entre alcance, wireframes, UML, DER, diccionario y código. |
| Creatividad y originalidad | Aplicación propia al caso Sienna con flujos de pickup y permisos; citar y autorizar recursos visuales. |
| Presentación y orden | README con títulos, tablas legibles, figuras rotuladas y rutas que funcionen. |
| Ortografía y redacción | Corrección editorial de nombres, etiquetas y terminología consistente. |
| Entrega y responsabilidad | Enlaces definitivos y comprobante de la plataforma académica. **Aún por verificar**. |

---

## 6. Prototipado, perfiles y maquetado Angular

### 6.1 Fuentes de diseño y versiones seleccionadas

- **Cliente — referencia final aprobada por el equipo:** [Figma del cliente](https://www.figma.com/design/GFbVn8tpvmo1YfpB0DiyC9/Sin-t%C3%ADtulo--Copia-?node-id=0-1). Se emplea para comparar estructura del catálogo, detalle, acceso, carrito y experiencia de pickup.
- **Personal y Administrador:** [Figma de operaciones y administración](https://www.figma.com/design/EOQtYpT5vCKTazwsHzTH8G/SIENNA-Personal-y-Admin?node-id=0-1). La revisión previa del archivo identificó 26 frames/variantes de escritorio y 103 interacciones configuradas; estas cantidades describen el prototipo, **no el número de rutas Angular ni servicios reales**.
- **Wireframes históricos:** §3.4 conserva las propuestas iniciales de Unidad 1. El maquetado actual y las reglas de pickup aprobadas prevalecen cuando una propuesta anterior muestra envíos a domicilio, promociones, reseñas u otras funciones fuera del MVP.

Los enlaces permiten al docente consultar el prototipo; la evidencia de implementación concreta se encuentra en el repositorio [SIENNA_FRONT](https://github.com/SIENNA-WEB/SIENNA_FRONT) y en las capturas de este capítulo.

### 6.2 Reglas y recorridos por perfil

| Perfil | Pantallas / módulos | Recorrido y resultado esperado | Límites |
|---|---|---|---|
| Cliente | Inicio/catálogo, categoría, búsqueda/filtros, detalle, acceso/registro, perfil/preferencias, favoritos, carrito, checkout, confirmación, historial de pedidos | Explorar → elegir talla/color → agregar al carrito → revalidar disponibilidad → pagar → mostrar folio → consultar estado del pedido | Pago y generación de pedido solo tras resultado validado; **sin envío a domicilio** |
| Personal de tienda | Login, pedidos pickup, detalle, preparación, listo para recoger, confirmación de entrega, inventario y perfil | Consultar pedido → preparar → marcar listo → verificar folio → entregar; consultar/ajustar inventario **solo con permiso** | No administrar roles, usuarios ni pagos |
| Administrador | Inicio, productos, edición, inventario, pedidos, usuarios/roles, consulta de pagos, perfil | Gestionar catálogo y existencias; consultar pedidos; administrar roles y usuarios; revisar estados de pago | Consultar pagos no implica procesar pagos manualmente |

#### Flujo principal del cliente

```mermaid
flowchart TD
  A[Catálogo y detalle] --> B[Elegir variante y cantidad]
  B --> C[Carrito]
  C --> D[Checkout pickup: una sucursal]
  D --> E{¿Stock y datos válidos?}
  E -- No --> Z[Corregir compra]
  E -- Sí --> F[Intento de compra y reserva temporal]
  F --> G[Pago en línea: integración futura]
  G --> H{¿Pago aprobado y verificado?}
  H -- No --> I[No confirmar pedido; informar/reconciliar resultado]
  H -- Sí --> J[Crear pedido + líneas + asociar pago]
  J --> K[Mostrar Id_pedido como folio]
  K --> L[Recibido → En preparación → Listo → Entregado]
```

### 6.3 Pantallas y controles observados en Personal/Admin

**Personal:** bandeja de pedidos por estado, detalle de pedido recibido, preparación, listo para recoger, confirmación de entrega, consulta y ajuste de inventario, acceso y perfil.  
**Administrador:** panel de inicio, productos/edición, inventario, usuarios/roles (consulta y edición), pagos en consulta, acceso y perfil.  
**Datos:** los nombres, folios, cantidades y montos que aparecen en Figma son **demostrativos**. El diseño no demuestra conexión con MySQL ni autenticación real.

### 6.4 Maquetado real en Angular y correspondencia con requisitos (U2-R01)

El frontend no se limita a archivos de Figma: la copia del proyecto compartida por el equipo incluye **componentes `.ts`, plantillas `.html`, estilos `.scss`, servicios y rutas declaradas**. El código fuente que respalda cada vista se encuentra en `src/app/pages/` y `src/app/app.routes.ts`.

| Perfil / pantalla | Rutas Angular verificadas en código | Comportamiento/evidencia |
|---|---|---|
| Cliente · catálogo | `/catalogo` | Tarjetas, categorías, filtros por talla/precio e información de productos demo. |
| Cliente · detalle | `/producto/:id` | Imágenes, talla, color, cantidad, disponibilidad y acción de agregar; captura de variante agotada. |
| Cliente · acceso y perfil | `/login`, `/registro`, `/perfil` | Formularios de demostración, información de perfil y preferencias. |
| Cliente · compra pickup | `/carrito`, `/checkout`, `/pedidos` | Cantidades/totales, continuidad del checkout y seguimiento ficticio por estados. |
| Personal | `/personal`, `/personal/:seccion`, `/personal/:seccion/:id` | Pedidos, preparación, actualización de estados e inventario de demostración. |
| Administración | `/administracion`, `/administracion/:seccion`, `/administracion/:seccion/:id`, `/administracion/:seccion/:id/:accion` | Panel, productos, inventario, pedidos, usuarios, roles y pagos de consulta. |

**Servicios de demostración:** `src/app/services/operacion-demo.service.ts` utiliza señales reactivas (`signal()`) para mostrar y actualizar arreglos locales de pedidos, productos y usuarios. `cambiarEstado`, `ajustarStock`, `guardarProducto`, `guardarVariante` y `guardarUsuario` actualizan el estado de la aplicación en memoria. Esto hace posible un recorrido académico de interfaz, pero **no sustituye validaciones del backend, permisos en servidor ni persistencia MySQL**.

**Responsividad:** el proyecto contiene reglas `@media` en el catálogo, detalle, carrito, checkout, Personal y Administración. Las imágenes de una ficha de producto y de pedidos operativos en ancho móvil son evidencia visual de una distribución adaptable. Una tabla extensa en la vista móvil de pedidos requiere comprobar que su desplazamiento horizontal sea usable; no se oculta ese detalle.

#### Evidencia visual de las pantallas desarrolladas

Las siguientes imágenes fueron facilitadas por el equipo y corresponden a vistas de su prototipo de interfaz. Son evidencias de maquetación y visualización, **no pruebas de pagos reales**.

**Figura 1. Catálogo y filtros — cliente.** Corresponde al listado de productos con selección de categorías, talla y precio.

![Catálogo Angular de SiennaWork](docs/evidencias/cliente-catalogo.png)

**Figura 2. Detalle de producto.** Se identifican galería, variante y controles de compra.

![Detalle de producto Angular](docs/evidencias/cliente-detalle.png)

**Figura 3. Carrito de compra.** Se muestra la composición de artículos, cantidades y total para pickup.

![Carrito Angular](docs/evidencias/cliente-carrito.png)

**Figura 4. Administración — productos.** Interfaz desarrollada para consulta y gestión demostrativa de catálogo.

![Productos del panel administrativo](docs/evidencias/admin-productos.png)

**Figura 5. Responsive — pedidos operativos.** Captura en ancho móvil del módulo de pedidos, con tarjetas por estado.

![Pedidos móviles del personal y la administración](docs/evidencias/operacion-pedidos-movil.png)

**Otras capturas incluidas:** [registro](docs/evidencias/cliente-registro.png), [perfil](docs/evidencias/cliente-perfil.png), [seguimiento pickup](docs/evidencias/cliente-pickup.png), [detalle móvil](docs/evidencias/cliente-detalle-movil.png), [estado agotado](docs/evidencias/cliente-agotado.png) y [panel administrativo de inicio](docs/evidencias/admin-inicio.png).

**Criterios de revisión adicionales:** semántica HTML, `label` accesibles, navegación por teclado, estados vacío/error/carga y pruebas en tamaños de pantalla representativos. Las capturas y el código prueban la existencia del maquetado; no significan que haya pasado una batería exhaustiva de accesibilidad o pruebas E2E.

## 7. Arquitectura de la solución y casos de uso UML

### 7.1 Capas y responsabilidades

La arquitectura propuesta separa tres niveles: **Angular** (interfaz, navegación, consumo de API y feedback), **Laravel** (reglas, autorización, transacciones y endpoints REST pendientes) y **MySQL** (persistencia relacional pendiente de integración). La pasarela de pagos continúa **sin proveedor seleccionado**. Ninguna llamada a servicios externos, endpoint o tabla de base de datos se considera operativa por aparecer en este diagrama.

```mermaid
flowchart LR
  subgraph CLIENTE[Dispositivos y perfiles]
    BROWSER[Cliente / Personal / Administrador]
  end
  subgraph FRONT[SIENNA_FRONT - Angular]
    UI[Maquetado Angular - Natalia y Mike]
    ROUTER[Rutas y navegación - implementadas]
    HTTP[Cliente HTTP / API]
  end
  subgraph BACK[SIENNA_BACK - Laravel]
    ROUTES[Rutas API - pendientes]
    AUTH[Autenticación y autorización - pendientes]
    SERVICES[Reglas: catálogo, inventario, checkout, pickup - pendientes]
    ORM[Modelos y migraciones - pendientes]
  end
  DB[(MySQL - integración pendiente)]
  PAY[[Pasarela de pago - proveedor sin seleccionar]]
  BROWSER --> UI
  UI --> ROUTER
  ROUTER --> HTTP
  HTTP -->|HTTPS / JSON, previsto| ROUTES
  ROUTES --> AUTH
  AUTH --> SERVICES
  SERVICES --> ORM
  ORM --> DB
  SERVICES -.->|Integración futura| PAY
```

[Descargar fuente Mermaid editable de la arquitectura](docs/diagramas/ARQUITECTURA_SiennaWork.mmd).

### 7.2 Responsabilidades y seguridad

| Capa | Responsabilidades | Lo que NO debe hacer |
|---|---|---|
| Angular | Renderizar páginas, gestionar interacciones, validar formularios para UX, llamar a API, mostrar resultados | Conectarse directo a MySQL, definir roles confiables o declarar pago exitoso por sí solo |
| Laravel | Verificar identidad, permisos, existencias, precios, reglas pickup, idempotencia y transacciones | Confiar en precios/totales suministrados por cliente; almacenar claves en repositorio |
| MySQL | Mantener usuarios, roles, productos, variantes, stock, reservas, pedidos, pagos y auditoría | Ejecutar lógica visual o almacenar datos completos de tarjetas |
| Pasarela (pendiente) | Procesamiento de pagos y confirmaciones verificables | Considerarse integrada antes de pruebas y contrato seleccionado |

### 7.3 Diagramas de casos de uso entregados

| Diagrama | Vista incluida | Revisión y observaciones |
|---|---|---|
| General | ![CU general](docs/diagramas/CU_general.png) | Tres actores: cliente, personal y administrador; delimita responsabilidades principales. |
| Cliente | ![CU cliente](docs/diagramas/CU_cliente.png) | Catálogo, carrito, checkout, preferencias y pedidos. Revisar significado/dirección de `«include»` y `«extend»` para pago y generación de pedido. |
| Personal | ![CU personal](docs/diagramas/CU_personal.png) | Preparación y entrega pickup; confirmar que el ajuste de inventario exige permiso específico. |
| Administrador | ![CU administrador](docs/diagramas/CU_administrador.png) | Productos, variantes, inventario, usuarios/roles, pedidos y pagos de consulta. Revisar relaciones UML de edición y consulta. |

**Criterios UML:** cada caso representa una meta del actor (no una pantalla ni un endpoint); las asociaciones unen actor y caso; `«include»` incorpora comportamiento obligatorio reutilizado; `«extend»` representa comportamiento condicionado y opcional. Las flechas deben apuntar según el tipo de relación. Los diagramas están **recibidos**, con observaciones pendientes antes de su aprobación final.

### 7.4 Trazabilidad funcional de los tres perfiles

| Perfil | Función / caso de uso | RF asociado | Entidad / artefacto principal |
|---|---|---|---|
| Cliente | Registro, acceso y preferencias | RF-01 a RF-04, RF-12 | Usuario, Roles, Preferencias |
| Cliente | Catálogo, filtros, detalle, favoritos | RF-05 a RF-16 | Producto, Categoría, Variantes, Favoritos, VistaReciente |
| Cliente | Carrito, checkout, pago, historial | RF-17 a RF-23 | Carrito, IntentoCompra, Reservas, Pago, Pedido, LineaPedido |
| Personal | Consulta y preparación pickup | RF-24 a RF-27 | Pedido, HistorialEstado, LineaPedido |
| Personal | Actualización autorizada de inventario | RF-28 | Inventario, Movimiento, Usuario |
| Administrador | Catálogo, usuarios, pedidos, consulta de pago | RF-29 a RF-33 | Producto, Variantes, Usuario, Roles, Pedido, Pago |

---

## 8. Modelo entidad-relación y diccionario de datos (v2.1)

### 8.1 DER y decisiones de modelado

![DER de SiennaWork: versión visual revisada](docs/diagramas/DER_SiennaWork_actualizado.png)

[Fuente Mermaid editable y verificable del DER](docs/diagramas/DER_SiennaWork_editable.mmd). Esta representación contiene el modelo lógico de **21 entidades**; las cardinalidades y nombres físicos deben cotejarse con las migraciones y restricciones reales cuando se implementen. La imagen es una representación visual académica, mientras el **diccionario de este capítulo es la fuente de campos, tipos y restricciones**.

Tres acuerdos ya aprobados:

1. **`Pedido.Id_pedido` es también el folio** empleado en confirmación y recolección. Un formato de visualización como `SIE-1042` puede derivarse de ese identificador sin almacenar un segundo folio.
2. **`Pedido.FechaPedido`**: `DATETIME`, no nulo, predeterminado `CURRENT_TIMESTAMP` (propuesta de diseño). Fecha de creación del pedido confirmado.
3. **`Producto.Activo`**: `BOOLEAN`, no nulo, predeterminado `TRUE`; determina si el artículo se publica/vende en el catálogo.

Las claves y tablas aquí enumeradas representan el **modelo diseñado, no una BD creada o migraciones verificadas**. Restricciones como `UNIQUE`, `CHECK`, índices, nombres de tablas y `DEFAULT` deberán expresarse de manera compatible con las migraciones de Laravel y MySQL, y validarse en pruebas.

### 8.2 Diccionario completo de las 21 entidades

Formato: `PK` clave primaria, `FK` clave foránea, `UNIQUE` valor único, `CHECK` restricción de integridad y `Nulo` posibilidad de aceptar `NULL`. Los campos conservan los nombres entregados en el diccionario de origen, que pueden normalizarse a `snake_case` al crear migraciones **sin cambiar su significado**. Si la tabla indica “-” no significa que esté probado que no existan índices o valores por defecto en una BD real.

### 8.2.1 Roles

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_rol` | `INT` | PK | No | Identificador único auto-incremental del rol. |
| `Nombre_rol` | `VARCHAR(50)` | - | No | Nombre único del rol (Cliente, Personal de la tienda, Administrador). |
| `Descripción` | `VARCHAR(255)` | - | No | Detalle o descripción de las funciones del rol. |
| `Permisos` | `TEXT` | - | No | Lista o configuración en texto de los accesos permitidos. |

### 8.2.2 Usuario

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `id_user` | `INT` | PK | No | Identificador único del usuario. |
| `Nombre` | `VARCHAR(35)` | - | No | Nombre o nombres del usuario. |
| `Apellido_paterno` | `VARCHAR(30)` | - | No | Primer apellido del usuario. |
| `Apellido_materno` | `VARCHAR(35)` | - | Sí | Segundo apellido del usuario. |
| `Email` | `VARCHAR(50)` | UNIQUE | No | Correo electrónico (utilizado para iniciar sesión o registro). |
| `Telefono` | `VARCHAR(10)` | - | Sí | Número de contacto telefónico. |
| `rol_id` | `INT` | FK | No | Referencia al rol asignado (Roles). |
| `Contraseña` | `VARCHAR(255)` | - | No | Hash seguro de la contraseña de acceso. |
| `Activo` | `BOOLEAN` | - | No | Indica si el usuario está habilitado en el sistema. |

### 8.2.3 Preferencias

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_ref` | `INT` | PK | No | Identificador único de la preferencia. |
| `Talla_preferida` | `CHAR(3)` | - | Sí | Talla de ropa favorita del usuario. (CH, M, G, XL, XLL) |
| `Color_preferido` | `VARCHAR(30)` | - | Sí | Color favorito para filtros del catálogo. |
| `Categoría_preferida` | `VARCHAR(50)` | - | Sí | Categoría que más frecuenta el usuario. |
| `usuario_id` | `INT` | FK, UNIQUE | No | Referencia al usuario dueño de la preferencia. (Usuario) |

### 8.2.4 Favoritos

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_favorito` | `INT` | PK | No | Identificador único de la fila de favorito. |
| `prod_id` | `INT` | FK | No | Referencia al producto marcado como favorito. |
| `usuario_id` | `INT` | FK | No | Referencia al usuario dueño del favorito. (Usuario) |
| `FechaGuardado` | `DATETIME` | - | No | Fecha y hora en que se agregó a favoritos. |

### 8.2.5 VistaReciente

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_vista` | `INT` | PK | No | Identificador único de la consulta. |
| `prod_id` | `INT` | FK | No | Referencia al producto visitado.(Producto) |
| `usuario_id` | `INT` | FK | No | Referencia al usuario dueño de esa última visita. (Usuario) |
| `FechaConsulta` | `DATETIME` | - | No | Fecha y hora exacta de la visita. |

### 8.2.6 Categoría

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_cat` | `INT` | PK | No | Identificador único de la categoría. |
| `Nombre_cat` | `VARCHAR(100)` | - | No | Nombre de la categoría (ej. Botas, Camisas). |

### 8.2.7 Etiquetas

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_tag` | `INT` | PK | No | Identificador único de la etiqueta. |
| `Nombre_tag` | `VARCHAR(50)` | - | No | Nombre del tag (ej. Invierno, Halloween, Fiesta). |

### 8.2.8 Producto

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_prod` | `INT` | PK | No | Identificador único del producto. |
| `cat_id` | `INT` | FK | No | Categoría a la que pertenece el producto (Categoría). |
| `Nombre` | `VARCHAR(150)` | - | No | Nombre comercial del producto. |
| `Descripcion` | `TEXT` | - | Sí | Descripción detallada del artículo. |
| `Marca` | `VARCHAR(50)` | - | No | Nombre de la marca comercial a la que pertenece el producto. |
| `Activo` | `BOOLEAN` | DEFAULT TRUE | No | Define si el producto está habilitado para mostrarse y venderse en el catálogo. Valor predeterminado: TRUE (1). |

### 8.2.9 Producto_Etiquetas

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `prod_id` | `INT` | PK, FK | No | Referencia al producto. |
| `tag_id` | `INT` | PK, FK | No | Referencia a la etiqueta. |

### 8.2.10 Variantes

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_variante` | `INT` | PK | No | Identificador único de la variante. |
| `Talla` | `CHAR(3)` | - | No | Talla de ropa correspondiente a la variante. (CH, M, G, XL, XLL) |
| `Color` | `VARCHAR(30)` | - | No | Color específico de la variante. |
| `Sexo` | `VARCHAR(20)` | - | Sí | Género asignado al artículo (Unisex, Mujer, Hombre). |
| `Precio` | `DECIMAL(10,2)` | CHECK (Precio>=0) | No | Precio de venta actual para esta variante. |
| `prod_id` | `INT` | FK | No | Referencia al producto principal. (Producto) |
| `SKU` | `VARCHAR(50)` | UNIQUE | No | Código de barra o identificador único de stock comercial. |

### 8.2.11 ImagenProducto

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_imagen` | `INT` | PK | No | Identificador único de la imagen. |
| `prod_id` | `INT` | FK | No | Referencia al producto general. (Producto) |
| `variante_id` | `INT` | FK | Sí | Referencia opcional si la imagen es de un color específico. (Variantes) |
| `Ruta` | `VARCHAR(255)` | - | No | Enlace o ubicación del archivo de imagen en el servidor. |

### 8.2.12 Inventario

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `variante_id` | `INT` | PK, FK | No | Referencia a la variante específica del producto e identificador del mismo en el inventario. (Variantes) |
| `Existencia` | `INT` | CHECK (Existencia>=0) | No | Cantidad total de unidades físicas registradas para una variante en la sucursal. |
| `Reservado` | `INT` | CHECK(Reservado >= 0 AND Reservado <= Existencia) | No | Cantidad de unidades temporalmente comprometidas para intentos de compra. |

### 8.2.13 Movimiento

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_movimiento` | `INT` | PK | No | Identificador único del movimiento. |
| `variante_id` | `INT` | FK | No | Variante afectada por el movimiento de inventario. (Variante) |
| `TipoMovimiento` | `VARCHAR(50)` | - | No | Entrada, salida o ajuste, según las reglas definidas. |
| `Cantidad` | `INT` | CHECK(Cantidad>0) | No | Número de unidades involucradas en el movimiento. |
| `Motivo` | `VARCHAR(255)` | - | No | Explicación o causa del ajuste. |
| `FechaMovimiento` | `DATETIME` | - | No | Fecha y hora del registro del movimiento. |
| `usuario_id` | `INT` | FK | No | Empleado responsable que registró la acción. (Usuario) |

### 8.2.14 Carrito

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_carrito` | `INT` | PK | No | Identificador único del carrito. |
| `usuario_id` | `INT` | FK, UNIQUE | No | Referencia al usuario dueño del carrito (Usuario). |

### 8.2.15 LineaCarrito

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `variante_id` | `INT` | PK, FK | No | Referencia a la variante del producto elegida. (Variantes) |
| `carrito_id` | `INT` | PK, FK | No | Referencia al carrito contenedor. (Carrito) |
| `Cantidad` | `INT` | CHECK(Cantidad>0) | No | Número de unidades que el cliente desea comprar de la variante. |

### 8.2.16 IntentoCompra

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_Intento` | `INT` | PK | No | Identificador único del intento de compra. |
| `usuario_id` | `INT` | FK | No | Cliente que inició el intento de compra. (Usuario) |
| `Estado` | `VARCHAR(50)` | - | No | Estatus del intento (Iniciado, Expirado, Realizado). |
| `Importe` | `DECIMAL(10,2)` | CHECK(Importe>=0) | No | Monto total calculado para esta intención. |
| `Vencimiento` | `DATETIME` | - | No | Fecha y hora máxima permitida para retener las reservas. |
| `Clave_idempotencia` | `VARCHAR(100)` | UNIQUE | No | Token de seguridad para evitar compras duplicadas. |

### 8.2.17 Reservas

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_reserva` | `INT` | PK | No | Identificador único de la reserva de apartado. |
| `variante_id` | `INT` | FK | No | Variante del producto que queda bloqueada. (Variantes) |
| `intento_id` | `INT` | FK | No | Referencia al intento de compra que lo originó. (IntentoCompra) |
| `Cantidad` | `INT` | CHECK(Cantidad>0) | No | Cantidad de piezas apartadas. |
| `Precio_Unitario` | `DECIMAL(10,2)` | - | No | Precio del artículo unitario al momento exacto de entrar en la reserva. |
| `Estado` | `VARCHAR(50)` | - | No | Estado actual de la reserva. (Liberada, Expirada, etc.) |
| `Vencimiento` | `DATETIME` | - | No | Fecha y hora en que vence la reserva temporal. |

### 8.2.18 Pedido

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_pedido` | `INT` | PK | No | Identificador único del pedido, utilizado también como folio visible al cliente y al personal (por ejemplo, SIE-1042). No existe un segundo campo de folio. |
| `usuario_id` | `INT` | FK | No | Referencia al cliente comprador. (Usuario) |
| `Total` | `DECIMAL(10,2)` | CHECK(Total>=0) | No | Monto monetario neto a pagar. |
| `Estado` | `VARCHAR(50)` | - | No | Estatus operativo (Recibido, En preparación, Listo para recoger, Entregado). |
| `intento_id` | `INT` | FK, UNIQUE | No | Referencia al intento de compra origen. (IntentoCompra) |
| `FechaPedido` | `DATETIME` | DEFAULT CURRENT_TIMESTAMP | No | Fecha y hora en que se registra el pedido confirmado; se asigna automáticamente al crear el registro. |

### 8.2.19 LineaPedido

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `variante_id` | `INT` | PK, FK | No | Variante física comprada. (Variantes) |
| `pedido_id` | `INT` | PK, FK | No | Referencia al pedido padre. (Pedido) |
| `Cantidad` | `INT` | CHECK(Cantidad>0) | No | Número de piezas adquiridas de forma definitiva. |
| `Precio_Unitario` | `DECIMAL(10,2)` | - | No | Precio del artículo unitario al momento exacto de la venta. |
| `Subtotal` | `DECIMAL(10,2)` | - | No | Resultado de la multiplicación de Cantidad por Precio_Unitario. |

### 8.2.20 HistorialEstado

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_historial` | `INT` | PK | No | Identificador único de este registro de cambio. |
| `usuario_id` | `INT` | FK | Si | Empleado que ejecutó o autorizó el cambio, cuando corresponda a una acción humana. (Usuario) |
| `pedido_id` | `INT` | FK | No | Referencia al pedido auditado. (Pedido) |
| `Estado` | `VARCHAR(50)` | - | No | Nombre del nuevo estado operativo del pedido (Recibido, En preparación, Listo para recoger, Entregado). |
| `OrigenCambio` | `VARCHAR(50)` | - | No | Indica si el cambio fue realizado por un empleado o automáticamente por el sistema (Empleado, Sistema). |
| `FechaRegistro` | `DATETIME` | - | No | Fecha y hora exacta del movimiento de estatus. |

### 8.2.21 Pago

| Campo | Tipo de dato | Clave o restricción | Nulo | Descripción |
|---|---|---|:---:|---|
| `Id_pago` | `INT` | PK | No | Identificador único del movimiento de pago. |
| `pedido_id` | `INT` | FK | Si | Referencia al pedido liquidado. (Pedido) |
| `ReferenciaProveedor` | `VARCHAR(100)` | - | No | ID de transacción de la pasarela de pagos si aplica. |
| `Importe` | `DECIMAL(10,2)` | - | No | Importe monetario asociado a la operación de pago. |
| `FechaMovimiento` | `DATETIME` | - | No | Fecha y hora en que se procesó la transacción financiera. |
| `Estado` | `VARCHAR(50)` | - | No | Nombre del estado del proceso del pago (Pendiente revisión, Realizado, En Proceso, etc). |
| `intento_id` | `INT` | FK | Si | Referencia al intento de pago/compra. (IntentoCompra) |


### 8.3 Reglas de integridad y decisiones por validar

- `Inventario.Existencia >= 0`, `Reservado >= 0` y `Reservado <= Existencia`; disponibilidad teórica = existencia menos reservado.
- `Variantes.Precio >= 0`; `SKU` es único según el diccionario. Cantidades de carrito, pedido, reserva y movimiento deben ser positivas.
- Un carrito de usuario puede contener distintas variantes, pero no líneas duplicadas para el mismo par `carrito_id + variante_id` (PK compuesta).
- `IntentoCompra.Clave_idempotencia` única evita confirmar dos veces el mismo intento de compra; el proveedor de pagos deberá soportar conciliación.
- El pago aprobado no se determina por una pantalla: Laravel debe verificar y registrar el resultado antes de crear el pedido correspondiente.
- Los estados operativos de `Pedido` son **Recibido → En preparación → Listo para recoger → Entregado**; `HistorialEstado` conserva cuándo y por quién se registró el cambio.
- Las imágenes pueden referenciar el producto general y opcionalmente una variante; el servicio deberá verificar que la variante pertenezca a ese producto.
- **Pendientes de conciliación:** la Unidad 1 menciona `EventoPago`, que **no está en el DER vigente de 21 entidades**; no incorporarlo por inferencia. Los campos de estado de categoría, índices adicionales y normalización de preferencias son propuestas de evolución, no decisiones aprobadas del nuevo DER.

[Diccionario en Word, v2.1 (anexo)](docs/anexos/Diccionario_de_Datos.docx).

---

## 9. Control de versiones y colaboración con Git y GitHub

### 9.1 Justificación específica para SiennaWork

Se eligieron **Git** como sistema distribuido de control de versiones y **GitHub** como plataforma de trabajo porque el proyecto tiene dos bases de código (Angular y Laravel) que evolucionan en paralelo. Git conserva diferencias por commit y facilita recuperar cambios; GitHub registra ramas, discusiones, revisiones de PR, autores y enlaces de evidencias. Esta trazabilidad reduce el riesgo de sobrescribir trabajo y permite mostrar ante la rúbrica **quién contribuyó y cómo se validó**.

Se mantienen dos repositorios: [SIENNA_FRONT](https://github.com/SIENNA-WEB/SIENNA_FRONT) y [SIENNA_BACK](https://github.com/SIENNA-WEB/SIENNA_BACK). Cada uno posee su propio `main`, historial, incidencias y solicitudes de integración. La documentación académica principal de las Unidades 1 y 2 está en **este** README; el backend explica su instalación, arquitectura y estado, con referencia cruzada aquí.

### 9.2 Flujo de trabajo (GitHub Flow adaptado)

1. **Preparación**. Confirmar actividad aprobada, responsable, pruebas y criterio de terminado. Revisar que la rama local parte del `main` actualizado del mismo repositorio.
2. **Rama de trabajo**. Crear rama aislada `feat/u2-XX-descripcion`, `fix/u2-XX-descripcion` o `docs/u2-XX-descripcion`. El plan admite `feature/` como variante en documentos históricos; usar una convención única acordada por el equipo para nuevos trabajos.
3. **Cambios pequeños**. Realizar commits atómicos con mensaje claro, por ejemplo `feat(front): maquetar catalogo inicial [U2-11]` o `docs: integrar casos de uso de Unidad 2 [U2-16]`.
4. **Verificación local**. Ejecutar instalación/compilación, revisar capturas de pantallas, coherencia con Figma y ausencia de credenciales. Registrar comandos y resultados reales.
5. **Publicación**. Enviar rama a `origin`, abrir PR hacia `main` y solicitar revisión a integrante distinto del autor.
6. **Revisión**. Verificar alcance, legibilidad, pruebas, permisos, documentación, riesgos y coherencia con el otro repositorio; corregir en la misma rama.
7. **Integración**. Integrar después de atender observaciones críticas mediante **Merge pull request**, método registrado en el historial de los PR #1–#4. No se presenta `Squash and merge` como método aplicado durante esta unidad.
8. **Seguimiento**. Comprobar el resultado en `main`, actualizar README/tablero y conservar enlace al PR. Para un bug posterior, usar una rama `fix/` en lugar de editar directamente la principal.

```mermaid
flowchart LR
  M[main actualizado] --> R[Rama feat/fix/docs]
  R --> C[Commits + verificación local]
  C --> PR[Pull Request hacia main]
  PR --> V{Revisión y pruebas aprobadas}
  V -- No --> R
  V -- Sí --> MM[Merge]
  MM --> E[Evidencia en tablero y README]
```

### 9.3 Comandos de referencia

```bash
git checkout main
git pull --ff-only origin main
git switch -c docs/u2-16-readme
# Editar archivos; revisar contenido y estado
git status
git diff --check
git add README.md docs/
git commit -m "docs: integrar documentacion de Unidad 2 [U2-16]"
git push -u origin docs/u2-16-readme
```

El PR debe abrirse **en GitHub**, con base `main` y rama `docs/u2-16-readme`. Los comandos son una guía, **no un registro de ejecuciones reales**. Si `git pull --ff-only` no puede avanzar por divergencia, estudiar el historial y coordinar la solución en lugar de forzar.

### 9.4 Plantilla mínima de PR

```markdown
## Resumen
Qué se cambió y por qué.

## Tarea y alcance
ID de actividad, RF/RNF y archivos afectados.

## Validación
Comandos realizados y resultado real; capturas/enlaces Figma si aplica.

## Evidencias
URL del commit, capturas y enlace a tarea.

## Riesgos / pendientes
Cambios en API, base de datos, permisos o decisiones abiertas.

## Revisor
Persona distinta de quien creó los cambios.
```

### 9.5 Resolución de conflictos y revisión cruzada

Un conflicto ocurre cuando Git no puede combinar automáticamente modificaciones compatibles en un mismo archivo. Comparar ambas versiones, conservar requisitos de cada módulo, ejecutar nuevamente verificaciones y registrar la decisión en el PR. No usar `git push --force` sobre `main` ni eliminar trabajo de otra persona para resolver el conflicto. Los cambios que afectan ambos repositorios deben enlazar sus PR y documentar el orden de integración. Para una modificación de esquema, actualizar DER, diccionario, migraciones y contrato API conjuntamente.

### 9.6 Configuración, acceso a GitHub y protección de secretos

- **Organización:** `SIENNA-WEB`; repositorios privados: [SIENNA_FRONT](https://github.com/SIENNA-WEB/SIENNA_FRONT) y [SIENNA_BACK](https://github.com/SIENNA-WEB/SIENNA_BACK). **El profesor fue agregado a la organización y, según confirmó el equipo, tiene acceso a ambos repositorios.** La captura de membresía se incluye como evidencia complementaria.
- **Configuración del frontend comprobada en el ZIP:** el archivo `.gitignore` excluye `node_modules/`, resultados de `dist/`, caché de Angular y archivos `.env` de configuración local; mantiene la excepción `!.env.example`.
- **Configuración del backend:** revisar el `.gitignore` real del repositorio Laravel antes de declarar que sus exclusiones están comprobadas. Nunca publicar `.env`, tokens de pago, claves privadas, contraseñas o datos personales reales.
- **Rama `main`:** los PR #1–#4 muestran integraciones a la rama principal. La existencia de aprobaciones fue confirmada por el equipo y debe poder consultarse en la pestaña **Reviews** de cada PR; **no se afirma que GitHub tenga una regla técnica de branch protection activada** sin revisar los ajustes del repositorio.
- **Buenas prácticas:** `git diff --check`, `git status`, revisión de cambios preparados y confirmación de que no se filtraron secretos. Si se expone un secreto, revocarlo y rotarlo; borrar el archivo de una versión nueva no invalida el historial previo.

### 9.7 Evidencias auténticas de commits, Pull Requests y colaboración (U2-R07)

En el repositorio [SIENNA_FRONT](https://github.com/SIENNA-WEB/SIENNA_FRONT) constan **cuatro Pull Requests integrados a `main`**. La autoría del código se atribuye según los registros visibles en GitHub y el equipo confirma que los PR cuentan con aprobaciones; las conversaciones de revisión y sus responsables pueden consultarse al abrir cada enlace.

| PR | Rama y aportación | Autor mostrado en el historial | Estado |
|---|---|---|---|
| [**#1 — Base Angular**](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/1) | `feat/u2-10-base-angular` · estructura inicial y catálogo base | `natsuwa27` / Natalia | Fusionado a `main` |
| [**#2 — Catálogo y detalle**](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/2) | `feat/u2-11-catalogo-detalle` · catálogo, filtros y variantes | `natsuwa27` / Natalia | Fusionado a `main` |
| [**#3 — Carrito y checkout**](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/3) | `feat/u2-14-carrito-checkout` · carrito, checkout y pedidos | `natsuwa27` / Natalia | Fusionado a `main` |
| [**#4 — Personal y Administrador**](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/4) | `feat/u2-15-personal-administrador` · módulos operativos y administrativos | `JuanMiguelHinojosGutierrez` / Mike | Fusionado a `main` |

**Commits adicionales visibles:** integración de la documentación de Unidad 1 por Mike; pantallas de acceso, registro y perfil; actualizaciones de README y documentación por Natalia. Consultar el [historial de commits del frontend](https://github.com/SIENNA-WEB/SIENNA_FRONT/commits/main/). La captura también evidencia [los commits de inicialización y README del backend](https://github.com/SIENNA-WEB/SIENNA_BACK/commits/main/); **no se presenta eso como implementación de una API completa**.

**Acceso académico:** el docente está incorporado a la organización `SIENNA-WEB` según evidencia proporcionada por el equipo; su acceso a ambos repositorios fue confirmado por los integrantes. Se incluye [captura de membresía](docs/evidencias/github-acceso-docente.png). Para comprobar las revisiones, abrir las pestañas **Conversation** y **Files changed / Reviews** de cada PR.

**Evidencia complementaria:** [captura del historial y PR del frontend](docs/evidencias/github-pr-frontend.png), [captura del historial del backend](docs/evidencias/github-backend.png) y [archivo de actividades de Natalia y Mike](docs/anexos/Actividades_Natalia_Mike.xlsx).

El historial muestra trabajo versionado, ramas e integración real. Se evita interpretar el botón *Verified* (firma de commit) como una aprobación de código: **la revisión se constata en la información propia de los PR**, no en esa etiqueta.

## 10. Instalación, calidad, pruebas y límites del prototipo

### 10.1 Puesta en marcha

**Frontend:** `npm ci`, `npm start`, abrir `http://localhost:4200`. Archivos relevantes: `package.json`, `src/app/app.routes.ts`, `src/app/pages/` y servicios en `src/app/services/`.

**Backend:** consultar [README técnico de SIENNA_BACK](https://github.com/SIENNA-WEB/SIENNA_BACK) para instalar Composer, crear `.env` a partir de `.env.example` y ejecutar `php artisan serve` (en un entorno local). No crear ni ejecutar migraciones en producción sin respaldo y revisión previa.

### 10.2 Matriz de comprobaciones y evidencias

| Verificación | Evidencia existente | Resultado / límite |
|---|---|---|
| Componentes y rutas Angular | `app.routes.ts` y módulos en `src/app/pages/` revisados en el ZIP | **Declarados en código** para los tres perfiles. |
| Maquetado del cliente | Capturas de catálogo, producto, carrito, registro, perfil y pedidos | **Pantallas visibles** con datos de demostración. |
| Maquetado operativo | Capturas de panel/gestión de productos y pedidos | **Pantallas visibles**; PR #4 integrado. |
| Responsive | SCSS `@media`, captura móvil de producto y pedidos | **Evidencia de adaptación visual**; falta prueba sistemática de teclado, overflow y diversos navegadores. |
| Carrito, pedido y ajustes | Servicios y capturas de interfaz | **Interacción demo local**, sin pagos ni persistencia en BD. |
| `npm run build` y pruebas automatizadas | Comando documentado para su reproducción | No se adjunta aquí un registro de ejecución reciente ni cobertura E2E. |
| Laravel/MySQL/API | Proyecto backend inicializado | Endpoints propios, migraciones MySQL e integración frontend pendientes de pruebas. |
| GitHub | Commits, PR #1–#4, miembros de la organización | **Evidencia de trabajo colaborativo**; aprobaciones confirmadas por el equipo y consultables en cada PR. |

### 10.3 Limitaciones responsables

SiennaWork **ya cuenta con maquetado funcional de demostración en Angular**, pero no constituye todavía una tienda de producción con autenticación persistente, cobros o inventario transaccional. La implementación de la API Laravel, el modelo físico MySQL, los pagos reales y las pruebas exhaustivas corresponden a etapas posteriores del MVP. El sistema seguirá la modalidad **pickup**, sin envío a domicilio.

---

## 11. Evidencias, anexos y trazabilidad de la entrega

| Material de apoyo | Ubicación / enlace |
|---|---|
| **Informe académico final de Unidad 2** | [Consultar informe en PDF](docs/anexos/SiennaWork_Informe_Final_U2.pdf) (portada, índice paginado, 15 criterios y anexos). |
| **Actividades desarrolladas** | [Hoja de actividades Natalia y Mike](docs/anexos/Actividades_Natalia_Mike.xlsx). |
| **Guía de trabajo Git/GitHub** | [Word — responsabilidades actuales y PR reales](docs/anexos/Guia_Git_GitHub_Actualizada.docx); contenido sustantivo en §9. |
| **Figma Cliente** | [Abrir diseño](https://www.figma.com/design/GFbVn8tpvmo1YfpB0DiyC9/Sin-t%C3%ADtulo--Copia-?node-id=0-1). |
| **Figma Personal/Administrador** | [Abrir diseño](https://www.figma.com/design/EOQtYpT5vCKTazwsHzTH8G/SIENNA-Personal-y-Admin?node-id=0-1). |
| **Frontend Angular** | [Repositorio y código fuente](https://github.com/SIENNA-WEB/SIENNA_FRONT); §6.4 y capturas en `docs/evidencias/`. |
| **Backend Laravel** | [Repositorio separado](https://github.com/SIENNA-WEB/SIENNA_BACK); README técnico con estado real. |
| **Arquitectura de capas** | [Fuente Mermaid](docs/diagramas/ARQUITECTURA_SiennaWork.mmd); §7. |
| **Casos de uso UML** | [General](docs/diagramas/CU_general.png), [Cliente](docs/diagramas/CU_cliente.png), [Personal](docs/diagramas/CU_personal.png) y [Administrador](docs/diagramas/CU_administrador.png). |
| **DER actualizado** | [Diagrama visual](docs/diagramas/DER_SiennaWork_actualizado.png) y [versión Mermaid de referencia](docs/diagramas/DER_SiennaWork_editable.mmd). |
| **Diccionario de datos de 21 entidades** | [Consultar diccionario actualizado](docs/anexos/Diccionario_de_Datos.docx) y §8.2. |
| **PR / revisiones** | [#1](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/1), [#2](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/2), [#3](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/3), [#4](https://github.com/SIENNA-WEB/SIENNA_FRONT/pull/4). |
| **Acceso del docente** | [Captura](docs/evidencias/github-acceso-docente.png), pertenencia a `SIENNA-WEB` y confirmación del equipo. |

Para que funcionen los enlaces relativos, los archivos de `docs/anexos/`, `docs/diagramas/` y `docs/evidencias/` deben existir en la rama `main` exactamente con los nombres indicados. Los archivos publicados a la fecha en `docs/anexos/` incluyen el PDF del informe final, las actividades, la guía Git/GitHub y el diccionario; las imágenes y fuentes de diagramas/evidencias deben subirse también para evitar errores 404. Por tratarse de repositorios privados, el docente debe abrir los enlaces con su cuenta autorizada.

### 11.1 Evolución documental

| Etapa | Evidencia / decisión |
|---|---|
| Unidad 1 | Análisis, objetivos, RF/RNF, arquitectura inicial, tareas y wireframes conservados en capítulos 1–4. |
| Unidad 2 — modelo v2.1 | `Id_pedido` se utiliza como folio; se añaden `Pedido.FechaPedido` y `Producto.Activo` en diccionario y DER. |
| Unidad 2 — casos UML | Diagramas para Cliente, Personal, Administrador y visión general, con revisión técnica de sus relaciones. |
| Unidad 2 — frontend | Rutas, componentes, servicios demo, responsive y capturas de tres perfiles, respaldados con commits y PR. |
| Entrega documental del 26/10/2026 | Informe, README principal y README backend actualizados, con referencias cruzadas. |

---

## 12. Continuidad del proyecto y verificaciones futuras

La **documentación de Unidad 2 incluye** maquetado, prototipos, modelo de datos y evidencias de colaboración. Para el desarrollo posterior del MVP, el equipo deberá:

1. Implementar contratos HTTP, autorización y persistencia efectiva con Laravel y MySQL a partir del diseño aprobado; crear migraciones y pruebas correspondientes.
2. Seleccionar y verificar la integración de una pasarela de pago, sin guardar datos de tarjeta; garantizar que un pedido pagado avance correctamente al flujo pickup.
3. Completar pruebas E2E, accesibilidad, navegación por teclado y revisión de tablas en anchos móviles reducidos, especialmente en la vista de pedidos.
4. Mantener consistentes código, DER, diccionario y README cuando se modifiquen reglas de negocio; continuar con PR revisados por otro integrante.
5. Conservar el comprobante de entrega académica con la fecha real y cualquier observación del profesor.

Estos son **pasos posteriores de desarrollo o comprobación**, no indicios de que falte la documentación base de U2.

---

## 13. Conclusión de Unidad 2

La Unidad 2 permitió llevar la propuesta SiennaWork desde el planteamiento y los wireframes de la primera unidad hasta una **implementación demostrativa en Angular** que ofrece navegación por pantallas de Cliente, Personal de tienda y Administrador. El catálogo, las variantes, el carrito, los formularios, el seguimiento pickup y los paneles operativos muestran de forma tangible cómo se organizará la experiencia de compra y administración. Las capturas incorporadas y la adaptación responsive permiten presentar los resultados tanto en escritorio como en pantallas de menor tamaño.

El trabajo coordinado de **Natalia Anile Díaz Alvarado y Juan Miguel Hinojos Gutiérrez** quedó registrado mediante ramas, commits y cuatro Pull Requests integrados en GitHub. Paralelamente, los prototipos Figma, los cuatro diagramas de casos de uso, el DER y el diccionario de 21 entidades establecen una referencia coherente para el desarrollo posterior. La separación entre los repositorios Angular y Laravel facilita mantener responsabilidades técnicas diferenciadas.

Estos resultados satisfacen el **propósito documental y demostrativo** de la entrega de Unidad 2: presentar la interfaz, su estructura de navegación, el proceso de colaboración y el diseño técnico que apoyará el MVP. El estado del prototipo se explica con precisión: las interacciones actuales utilizan datos de demostración, mientras que los pagos reales, la API y la base de datos persistente serán objeto de etapas siguientes. Esta delimitación permite defender el avance ante el docente sin confundir una interfaz ya maquetada con una plataforma de comercio electrónico puesta en producción.

---

## 14. Construcción del MVP y UI/UX

Unidad 3 continúa el alcance de pickup en una sola sucursal y conserva las exclusiones originales: no se documentan envíos a domicilio, operación multisucursal ni recomendaciones con aprendizaje automático. El frontend ofrece recorridos navegables y datos de demostración; su presencia visual no demuestra persistencia ni autorización del servidor.

| Área | Estado documentado | Evidencia / pendiente |
|---|---|---|
| Catálogo y detalle | Pantallas Angular con categorías, variantes, filtros y disponibilidad demo | Revisar en escritorio y móvil; comparar con Figma sin declarar fidelidad total sin evidencia lado a lado |
| Carrito y Style Studio | Flujos de demostración, selección y revalidación local | Checkout comercial y existencias autoritativas requieren backend |
| Cliente, personal y admin | Rutas y paneles para los tres perfiles | Las pantallas operativas demo no equivalen a roles autenticados por Laravel |
| Responsive y accesibilidad | SCSS responsive reportado en las entregas previas | Pendiente validar teclado, lector de pantalla, contraste, zoom y navegadores |

El objetivo de diseño es mantener consistencia visual, claridad de navegación, selección explícita de talla/color cuando corresponda y mensajes que no expongan información interna de inventario. La dirección y horario de pickup citados en el prototipo son datos académicos de demostración; deben confirmarse antes de publicarse como datos comerciales.

## 15. Arquitectura y patrones de diseño

La aplicación separa presentación, estado/reglas de interfaz y transporte HTTP. La operación sensible debe permanecer en Laravel; el frontend no es una frontera de seguridad.

```mermaid
flowchart LR
  UI[Componentes y rutas Angular] --> S[Servicios y Signals]
  S --> DEMO[Servicios/datos de demostración]
  UI --> GUARD[Guardas de navegación]
  GUARD --> API[IntegrationApi]
  API -. HTTP preparado .-> L[Laravel]
  L --> DB[(MySQL / migraciones)]
  L -. pago pendiente .-> PAY[Proveedor por confirmar]
```

Patrones que se justifican con el código existente:

| Patrón / concepto | Uso | Límite de la afirmación |
|---|---|---|
| Facade | `IntegrationApi` concentra solicitudes y normaliza respuestas/errores para la capa Angular | No es un interceptor global ni reemplaza validación del servidor |
| Observer/reactividad | Signals y valores `computed` propagan cambios de estado de servicios a vistas | Es reactividad de Angular, no una implementación manual de Observer GoF |
| Servicio compartido por DI | Servicios con `providedIn: 'root'` comparten reglas/estado en el inyector raíz | No es singleton estático ni almacenamiento durable entre pestañas |

No se atribuyen Repository, Factory, MVC personalizado u otros patrones al backend sin localizar y probar sus implementaciones concretas.

## 16. API, persistencia e integración de pagos

El código disponible en `SIENNA_BACK/routes/api.php` contiene las siguientes rutas. Esto describe rutas definidas, no certifica que un servidor esté desplegado ni que todas las respuestas se hayan probado en integración:

| Grupo | Rutas presentes en el archivo | Acceso |
|---|---|---|
| Salud | `GET /api/health`, `GET /api/v1/health` | Público |
| Autenticación | `POST /api/v1/auth/register`, `POST /api/v1/auth/login` | Público; límite `throttle:5,1`; tests reportados en backend |
| Sesión actual | `GET /api/v1/auth/me`, `POST /api/v1/auth/logout`, `GET /api/v1/user` | `auth:sanctum`; `/me` también requiere usuario activo |
| Catálogo | `GET /api/v1/categories`, `GET /api/v1/products`, `GET /api/v1/products/{id}`, `GET /api/v1/variants/{id}/availability` | Público |
| Favoritos y carrito | Rutas GET/POST/DELETE de favoritos y GET/POST/PATCH/DELETE de `/api/v1/cart` | `auth:sanctum`, usuario activo y rol `customer`; lógica implementada y cubierta por tests de Sprint 1 |
| Compras/pedidos | Prepare, checkout, status e historial en `/api/v1/orders*` y `/api/v1/my/orders*` | Rutas declaradas; `OrderController` y `CheckoutController` responden 501 |
| Sesiones/MFA/recuperación | `/api/v1/auth/sessions*`, `/mfa/*`, `/otp/*`, `/forgot-password`, `/reset-password` | Rutas declaradas; controladores responden 501 |
| Personal/administración | `/api/v1/staff/orders*`, `/api/v1/admin/products*`, `/api/v1/admin/inventory/*` | Rutas con middleware employee/admin; controladores responden 501 |
| Shopify | `POST /api/webhooks/shopify/orders` | Ruta declarada; controlador responde 501, no habilitar sin verificar firma |

El backend contiene migraciones de dominio para catálogo, usuarios, inventario, carrito, intentos de compra, reservas, pedidos, historial y pagos, además de migraciones base de Laravel/Sanctum. La ejecución segura y consistente de todas las migraciones debe comprobarse en una base aislada. Las rutas implementadas con comportamiento probado en Sprint 1 incluyen autenticación, catálogo, favoritos, inventario disponible y carrito. Las rutas que enlazan a controladores Sprint 2 declarados pero aún placeholder responden HTTP 501; la existencia de una ruta no es evidencia de una función terminada.

**No se consideran implementados/integrados todavía:** MFA/TOTP, recuperación por correo/SMS/llamada/pregunta secreta, listado/revocación de sesiones por API, flujo completo de pedidos pickup, Shopify/webhooks ni pago real. Esas rutas ya están declaradas pero devuelven 501 en sus controladores. El servidor debe recalcular importe y stock, validar propiedad/rol, persistir de manera transaccional e idempotente y confirmar el pago por un mecanismo verificable; una redirección del navegador no confirma una compra.

## 17. Seguridad y control de acceso

| Control | Estado / límite |
|---|---|
| Guardas Angular y pantalla 403 | Pruebas de rutas/roles simulados reportadas para V5.1; son UX, no sustituyen autorización Laravel |
| Sanctum y middleware | Rutas de API usan `auth:sanctum`, `active` y middleware `role` en grupos protegidos |
| Validación de negocio | Debe repetirse en el servidor para importes, stock, propiedad de pedidos y transiciones |
| MFA y recuperación | Interfaz/adaptador preparados; rutas backend declaradas pero responden 501, flujos reales/proveedores pendientes |
| Secretos y transporte | Mantener credenciales en variables locales/entorno, no en README; producción requiere HTTPS |
| Pagos | No almacenar datos de tarjeta; secretos del proveedor solo en servidor y nunca en Angular |

La protección de rutas tiene que probar invitado, rol permitido, rol denegado, usuario inactivo y acceso a recursos ajenos. Registrar errores sin tokens, contraseñas, códigos MFA, datos personales o contenido sensible de solicitudes.

## 18. Git, Scrum y riesgos por sprint

El handoff identifica la rama `feat/u3-catalogo-issue-6`, el commit frontend `e1d45f6` y la PR #14. El push de V5.1 está reportado, pero no se confirmó merge, aprobación ni ejecución de CI. No se asignan commits ni ceremonias a quien solo apoyó la documentación.

| Bloque de trabajo orientativo (fechas por confirmar) | Riesgo | Probabilidad / impacto | Mitigación y evidencia requerida |
|---|---|---|---|
| Catálogo y alcance | Contratos/datos e imágenes incompletos | Alta / Alta | Acordar contrato, fixtures y aceptación con issue enlazado |
| Operación y personalización | Stock divergente o alcance creciente | Media / Alta | Reglas de variantes, pruebas de borde y revisión de cambios |
| Integración y cierre | API, MFA, pago o HTTPS no validados | Alta / Alta | Confirmar contrato con backend, probar E2E y registrar bloqueos |

DoD propuesto: aceptación definida, cambio revisado, pruebas y build ejecutados, evidencia asociada, README actualizado y PR revisada por otra persona. Para declarar una historia integrada, agregar prueba con servidor/base de datos reales. Fechas de sprint, reuniones, aprobaciones y retrospectivas se completan únicamente con evidencia del equipo.

## 19. Plan de pruebas y resultados

**Ejecución de esta actualización:** el 04/12/2026 se ejecutó `npm.cmd test -- --watch=false` desde `SIENNA_FRONT`: **8 archivos y 72 pruebas aprobadas**. También se ejecutó `npm.cmd run build -- --configuration production`: compilación correcta, bundle inicial de 355.44 kB (transferencia estimada 91.67 kB). Angular emitió advertencias de presupuesto en 7 hojas SCSS por superar el aviso de 4 kB; no se reportó error de compilación. Estos resultados representan la copia local actual. El handoff aporta un resultado anterior de V5.1 de **17 archivos y 137 pruebas**, pero esa cifra no coincide con esta copia; se conserva como evidencia reportada, no se presenta como revalidada ni se combina con el resultado actual. Para backend, el reporte [`SIENNA_BACK/docs/testing-sprint-1.xml`](../SIENNA_BACK/docs/testing-sprint-1.xml) registra **72 tests, 335 aserciones, 0 errores/fallos** en Sprint 1; no se reejecutó para esta actualización. La configuración requiere MySQL `sienna_testing`, que debe confirmarse aislada antes de reproducir.

La cobertura reportada en el handoff (66.25% líneas) corresponde a V4.6 y no se debe atribuir a V5.1 ni a la copia actual. Una suite aprobada no equivale a cobertura completa, pruebas E2E ni validación de producción.

### 19.1 Escenarios propuestos (no ejecutados)

Los siguientes casos son **escenarios académicos de prueba** diseñados para orientar la validación. Sus resultados son esperados, no observados; no representan una ejecución real.

| ID | Precondición y pasos | Resultado esperado | Estado |
|---|---|---|---|
| API-01 Registro válido | En base aislada, enviar nombre, correo y contraseña válidos a `/api/v1/auth/register` | HTTP de creación, usuario persistido y rol inicial conforme al contrato; nunca exponer hash | Cubierto por test backend en reporte Sprint 1; integración E2E pendiente |
| API-02 Acceso denegado | Enviar contraseña incorrecta a `/api/v1/auth/login` | 401 controlado, sin token y sin revelar si el correo existe | Cubierto por test backend en reporte Sprint 1 |
| API-03 Rol | Autenticarse como `customer` e intentar una ruta protegida para admin | 403; sin cambios de datos | Middleware cubierto por tests backend en ruta aislada; controladores admin reales aún 501 |
| API-04 Stock insuficiente | Agregar una variante con disponibilidad cero o superar stock en el carrito | Rechazo claro; no permitir existencia negativa | Cubierto por tests backend de carrito/inventario; checkout completo pendiente |
| API-05 Compra duplicada | Repetir dos veces la confirmación de un mismo intento de compra | Una sola operación confirmada mediante idempotencia; resultado consistente | Propuesto; checkout/pago aún por integrar |
| API-06 Sesión concurrente | Iniciar sesión desde dos dispositivos y cerrar solo una sesión | La sesión seleccionada deja de funcionar y la otra se conserva | Cubierto para tokens Sanctum por test backend en reporte Sprint 1; listado/revocación API aún responde 501 |
| UI-01 Variante incompleta | Intentar agregar producto multicolor sin elegir talla/color requerido | La UI bloquea el envío y explica qué selección falta | Propuesto como prueba manual; validar versión actual |
| E2E-01 Compra pickup | Catálogo conectado, stock disponible y entorno de pago de prueba | Compra confirmada por servidor, folio, estado inicial y stock consistente | No ejecutado; dependencias externas pendientes |
| SEC-01 Acceso a pedido ajeno | Cliente A solicita consulta/modificación de pedido de cliente B | 403/404 controlado y sin filtrar información de B | Propuesto; verificar política y endpoint real |

Antes de ejecutar pruebas Laravel, confirmar explícitamente que `sienna_testing` es una base aislada; respaldar datos que no deban perderse. Registrar fecha, entorno, persona ejecutora, comando, resultado y evidencia solo después de correr cada caso.

## 20. Defectos, auditoría y seguimiento

| ID | Hallazgo / escenario de reproducción | Severidad sugerida | Estado documentado |
|---|---|---|---|
| BUG-01 | Navegación de retorno inconsistente en seguridad/pedidos | Media | Handoff reporta corrección en V4.4; comprobación manual pendiente |
| BUG-02 | Botón de retorno de pedidos no respetaba el origen | Media | Handoff reporta ajuste V4.6 y cuatro pruebas |
| BUG-03 | Variante de color único requería selección innecesaria | Baja | Handoff reporta selección automática en V4.5 |
| BUG-04 | Dirección pickup divergente entre vistas | Media | Handoff reporta centralización; validar valor antes de producción |
| BUG-05 | Acceso directo a paneles sin guarda | Alta | Handoff reporta guardas V5.1; autorización backend aún necesaria |
| DEBT-01 | Handoff reporta SCSS sobre advertencia de 4 kB, bajo límite de 10 kB | Baja | Optimizar sin aumentar presupuestos sin justificación |
| DEBT-02 | Auditoría reportada con hallazgos transitivos en dependencias de desarrollo | Alta sugerida | Corresponde a auditoría previa; volver a ejecutar antes de cerrar |

No se declara cerrada una vulnerabilidad por una auditoría de dependencias ni se interpreta un test de guarda frontend como autorización de backend. Vincular cada defecto con issue, evidencia reproducible, versión afectada, responsable y resolución.

## 21. CI/CD, despliegue y logging

### Conexión de demo con Laravel

En Vercel configura `SIENNA_API_URL` con el origen HTTPS público del backend, sin ruta ni credenciales. El build genera `sienna-runtime-config.js` y la aplicación usa ese origen para llamadas API e imágenes; si la variable está vacía, conserva las rutas locales. Para un túnel HTTPS temporal, actualiza la variable en Vercel y vuelve a desplegar cuando cambie la URL. En Laravel configura `FRONTEND_URL` con el origen Vercel exacto y `APP_URL` con el origen HTTPS del túnel, luego refresca la caché de configuración.

Esta configuración es para demos: un túnel temporal cambia al reiniciarse y su URL pública no debe tratarse como una URL estable de producción.

El handoff menciona un workflow `frontend-quality.yml`, pero ese archivo no aparece en la copia local examinada. Por ello, su existencia en la rama remota y sus ejecuciones deben confirmarse antes de reportar CI aprobado. Los comandos locales y casos automatizados no acreditan despliegue.

Para una entrega desplegada se requiere registrar URL HTTPS, commit publicado, fecha, variables configuradas sin valores secretos, fallback SPA, CORS limitado a orígenes permitidos, conexión privada a base de datos y smoke tests de salud/login/catálogo. Para Laravel: `APP_DEBUG=false`, permisos mínimos, respaldo y plan de reversión. No se documenta entorno de producción activo al corte.

Logging debe permitir rastrear errores mediante identificadores de correlación y registrar eventos relevantes (autenticación fallida, cambios de inventario y transición de pedido) sin guardar contraseñas, tokens, códigos MFA, datos de tarjeta o datos personales innecesarios. Configuración de alertas/retención debe confirmarse con el entorno real.

## 22. Manual de usuario y evidencias
docs/anexos/Manual_SIENNA_Work_Oficial.pdf
### Cliente (demo)
1. Abrir la categoría, filtrar productos y consultar el detalle.
2. Elegir talla y color cuando apliquen y agregar el artículo a la bolsa.
3. Revisar cantidades y totales; utilizar únicamente datos ficticios en el checkout demo.
4. Consultar el folio y los pedidos de demostración. No usar datos de pago ni información personal reales.

### Style Studio (demo)
Seleccionar colección, estilo, ocasión, preferencias y presupuesto; revisar las combinaciones y su disponibilidad antes de guardar o añadirlas. El recomendador utiliza reglas deterministas, no inteligencia artificial ni disponibilidad transaccional del servidor.

### Personal y administración (demo)
Usar las rutas demo solo en desarrollo. Revisar pedidos/inventario y cambios de catálogo ficticios; no confundirlos con operaciones persistentes. Para flujos conectados se requieren cuentas QA entregadas por canal seguro; nunca poner credenciales en este README.

### Evidencias por recopilar
Comparativas Figma/implementación de escritorio y móvil; prueba de teclado; tests y build de la revisión final; salida de `php artisan route:list`; estado de migraciones en base aislada; integración API; PR/Reviews/Actions; HTTPS y logs sanitizados. No adjuntar capturas inventadas ni datos sensibles.

## 23. Trazabilidad y conclusión de Unidad 3

| Criterio específico de la rúbrica U3 | Ubicación principal |
|---|---|
| Alcance/MVP y fidelidad UI/UX | §§1.4, 6, 14 |
| Implementación frontend/backend e integración/BD | §§2, 15, 16, README de SIENNA_BACK |
| Git, políticas de PR y patrones | §§9, 15, 18 |
| Autenticación, multisesiones, recuperación y rutas seguras | §§16–17; distinguir código, pruebas y pendientes |
| Seguridad, documentación técnica y metodología/riesgos | §§17–18, 21–22 |
| Plan de pruebas, integración, E2E, defectos y CI/CD | §§19–21 |

La rúbrica incluye además criterios generales de cumplimiento, calidad, creatividad, presentación, redacción y responsabilidad; no se asigna calificación ni se presume aceptación docente. Los casos de §§19.1 son datos de planificación, no resultados. Para el cierre final deben reemplazarse estados pendientes solo con evidencias auténticas del equipo.

**Conclusión.** Se conserva íntegro el material de Unidades 1 y 2 y se añade una lectura de Unidad 3 que diferencia interfaz demo, rutas y migraciones presentes en el código, pruebas registradas y validaciones aún pendientes. El frontend local aprobó 72 pruebas durante esta actualización. En backend, `main` incluye features de catálogo, favoritos, carrito/media, un contrato de rutas ampliado y un reporte Sprint 1 de 72 tests/335 aserciones; varias rutas Sprint 2 están declaradas pero sus controladores responden 501. La integración E2E, MFA, recuperación, pedidos/pagos y despliegue requieren evidencia e implementación adicional. Esta distinción permite presentar avances verificables sin inflar resultados.
