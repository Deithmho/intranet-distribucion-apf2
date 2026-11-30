# Guion de sustentación de ocho minutos

El texto de cada apartado corresponde a las notas del orador de su diapositiva. Los tiempos son orientativos.

## 1. Intranet de distribución

0:00 a 0:30

Buenos días, profesor. Soy Mathias Sebastian Herrera Gutierrez y presento mi proyecto final de Desarrollo Web Integrado: una intranet para controlar el inventario en un caso académico de distribución de Backus. La aplicación permite conocer cuánto producto queda en cada almacén y qué movimiento explica ese saldo. En esta exposición presentaré el problema, las secciones del sistema, su funcionamiento interno y las pruebas que respaldan el resultado.

## 2. Problema y objetivo

0:30 a 1:10

El problema planteado aparece cuando la salida de un almacén y la recepción en otro se registran por separado. Las cantidades pueden dejar de coincidir y resulta difícil saber quién realizó el movimiento. Por eso, el objetivo es centralizar las entradas, los traslados y la consulta del inventario. La solución debe conservar tres datos relacionados: el saldo de origen, el saldo de destino y el historial de la operación. Para ello, organicé el trabajo en análisis, construcción, pruebas y documentación.

## 3. Alcance y responsabilidades

1:10 a 1:50

Esta versión comprende inventario y administración de accesos. El administrador prepara los catálogos, crea usuarios y asigna permisos. El almacenero registra entradas y traslados. El auditor consulta las existencias, los movimientos y los reportes. Esta separación permite que cada persona actúe según su responsabilidad. La propuesta inicial también incluía clientes, pedidos, facturación, rutas y flota. Esos módulos quedan fuera de la versión que estoy presentando. La validación corresponde a un entorno local con datos de demostración.

## 4. Secciones de la aplicación

1:50 a 2:30

El diseño organiza el portal en seis secciones. Existencias muestra las cantidades disponibles. Operaciones permite registrar entradas y traslados. Movimientos conserva el historial. Catálogos reúne productos, categorías, almacenes y sedes. Administración gestiona usuarios, roles y permisos. Finalmente, Reportes presenta el informe y permite descargarlo en Excel. Además, hay una pantalla de acceso y una guía de ayuda. El menú se adapta a los permisos de la cuenta y cambia de distribución en un teléfono. Las capturas de esta presentación corresponden a la aplicación ejecutada.

## 5. Catálogos y consulta de existencias

2:30 a 3:10

Primero se preparan los datos básicos. Una sede agrupa almacenes, y una categoría agrupa productos. Cada producto tiene código, unidad de medida y stock mínimo. Con esas relaciones, el sistema puede identificar qué producto está en qué almacén. La pantalla Existencias muestra el saldo de cada combinación y permite buscar por producto o ubicación. También ofrece el filtro Solo por reponer. Ese filtro identifica las posiciones cuyo saldo es menor o igual al mínimo configurado.

## 6. Entrada y traslado de productos

3:10 a 3:55

Una entrada aumenta el inventario del almacén elegido. En la demostración se registraron veinticuatro cajas del producto ENV cero uno en Recepción Ate. Después se trasladaron cuatro cajas a Despacho Sur. El formulario solicita producto, origen, destino, cantidad y motivo. Antes de guardar, el sistema comprueba que los almacenes sean distintos y que el origen tenga saldo suficiente. Cuando acepta la operación, descuenta cuatro cajas del origen, suma cuatro al destino y registra el movimiento. Estos cambios forman una sola transacción: si ocurre un error, la base de datos revierte el conjunto para evitar una actualización incompleta.

## 7. Historial y resultados del reporte

3:55 a 4:35

El resultado del traslado es de veinte cajas en Recepción Ate y cuatro en Despacho Sur. La suma sigue siendo veinticuatro, por lo que la operación conserva la cantidad total. El mínimo configurado es cinco. Por eso, recepción figura como disponible y despacho aparece con la alerta Reponer. El historial conserva la entrada y el traslado con fecha, cantidad, ubicaciones y responsable. La tabla del portal, el informe imprimible y el archivo Excel muestran los mismos saldos porque utilizan la misma consulta.

## 8. Arquitectura de la solución

4:35 a 5:20

La aplicación separa la presentación, las reglas del negocio y el acceso a los datos. La interfaz utiliza Jakarta Faces, también conocido como JSF, y componentes de BootsFaces. El controlador recibe la solicitud. El servicio comprueba las reglas, como la disponibilidad de stock. El repositorio consulta y actualiza PostgreSQL. Spring Boot integra estos componentes sobre Java veintiuno. Esta organización aplica el patrón modelo, vista y controlador. En términos prácticos, puedo modificar una consulta sin rehacer la pantalla y probar las reglas del traslado sin depender de una interacción manual con el navegador.

## 9. Persistencia y conservación del historial

5:20 a 6:00

La base de datos relaciona productos, almacenes, existencias y movimientos. Una restricción impide duplicar la posición del mismo producto en el mismo almacén. Para crear y actualizar el esquema utilizo Flyway, que ejecuta tres migraciones versionadas. Esto hace que la instalación siga una secuencia conocida y que la aplicación valide la estructura al iniciar. Otra mejora es el borrado lógico: archivar un producto o almacén cambia su estado a inactivo, conservando su referencia histórica. Además, una prueba de restauración recuperó un producto, dos existencias y dos movimientos.

## 10. Seguridad y mejoras del backend

6:00 a 6:45

La seguridad comienza con el inicio de sesión y continúa en cada solicitud al servidor. El token JWT acredita la sesión y los permisos determinan qué acciones puede ejecutar la cuenta. El refresh token permite renovar el acceso sin volver a introducir las credenciales mientras la renovación siga siendo válida. Al renovarlo, el sistema sustituye el token anterior y controla su reutilización. También configuré Swagger con autenticación Bearer para probar las rutas protegidas de la API. Ocultar un botón facilita la interfaz, pero la autorización efectiva siempre la verifica el servidor.

## 11. Pruebas y evidencia de funcionamiento

6:45 a 7:25

La verificación combina pruebas automáticas y un recorrido real por el portal. Se aprobaron veintidós pruebas de integración y dos pruebas unitarias del reporte Excel. Las pruebas incluyen saldo insuficiente, reversión de operaciones, solicitudes simultáneas, permisos y renovación de sesión. También comprobé que una solicitud al informe sin autenticación recibiera el código cuatrocientos uno y que un auditor que intentara registrar una entrada recibiera cuatrocientos tres. Es decir, el sistema distingue entre no tener una sesión válida y no tener permiso para una acción.

## 12. Despliegue y conclusiones

7:25 a 8:00

Para cerrar, la aplicación se ejecuta en un entorno académico local. Maven genera el archivo de despliegue, Flyway prepara el esquema y PostgreSQL conserva los datos. La entrega incluye código fuente, informe, manual, presentación y evidencias. El resultado principal es un circuito de inventario trazable: cada traslado conserva el total, actualiza ambos almacenes y deja un responsable en el historial. El siguiente paso sería validar el sistema con operadores reales y preparar un alojamiento empresarial. En esta entrega, la conclusión se limita al alcance que implementé y comprobé: inventario, accesos y reportes. Muchas gracias.
