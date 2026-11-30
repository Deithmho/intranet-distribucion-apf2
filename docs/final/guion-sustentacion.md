# Guion de sustentación de ocho minutos

## 1. 0:00–0:35

Presentar el proyecto final del curso. La pregunta que guía la demostración es cómo saber qué queda en cada almacén y qué operación explica la diferencia. Introducir el caso académico Backus y el alcance individual de inventario. Anunciar que la comprobación terminará con dos saldos, un historial y un reporte que deben coincidir.

## 2. 0:35–1:30

Explicar por qué una sola cifra no basta. Si recepción descuenta cajas pero despacho aún no las registra, las dos cifras dejan de cuadrar. Distinguir el rol de quien opera y el de quien verifica. La solución individual continúa la base de los avances anteriores. El alcance demostrado comprende inventario, seguridad y reportes; la propuesta inicial también contemplaba rutas y pedidos. La referencia empresarial procede del caso académico y de fuentes públicas de Backus.

## 3. 1:30–2:30

Leer el diagrama de izquierda a derecha. El círculo inicia la solicitud, el almacenero selecciona ubicaciones y la compuerta decide si el movimiento satisface las reglas. Si se rechaza, se informa al usuario. Si se acepta, se actualizan los dos saldos y se guarda la historia. Mencionar que la EDT separó las tareas del documento de requisitos, el desarrollo del servicio y las pruebas. El Gantt del informe distribuye ese trabajo por semanas y los commits dan fechas observables.

## 4. 2:30–3:35

Seguir una solicitud desde el navegador. Facelets y jQuery recogen datos, el controlador valida el DTO y el servicio comprueba las reglas. El repositorio bloquea la fila del producto para que dos traslados no consuman el mismo saldo al mismo tiempo. PostgreSQL confirma o revierte el conjunto. El reporte reutiliza la consulta del servicio. Explicar que el MVC organiza responsabilidades y que el DAO permite cambiar la consulta sin modificar el formulario.

## 5. 3:35–5:05

Mostrar Operaciones y señalar los cinco campos. La entrada inicial registró 24 cajas de ENV-01 en Recepción Ate. Para el traslado se seleccionaron el mismo producto, el origen Recepción Ate y el destino Despacho Sur, con cuatro cajas y el motivo Reposición de despacho. Si se usa el portal durante la exposición, abrir los movimientos existentes para preservar el escenario. En el historial debe aparecer la entrada seguida por el traslado. Explicar qué pasaría con una cantidad insuficiente y por qué el usuario debe verificar la confirmación antes de intentar de nuevo.

## 6. 5:05–6:05

Comparar ambas filas en Existencias. En recepción quedan veinte, que superan el mínimo de cinco. En despacho quedan cuatro, lo que activa Reponer. Confirmar que el total sigue siendo veinticuatro y que el traslado no creó ni perdió unidades. En Reportes, la tabla imprimible y el archivo Excel reproducen esas mismas dos filas porque comparten la consulta de inventario. Explicar cómo el auditor puede usar Solo por reponer para concentrarse en la ubicación que requiere atención.

## 7. 6:05–7:15

Distinguir la evidencia automática de la prueba de navegador. En CI corrieron veintidós pruebas de integración y dos pruebas unitarias del archivo Excel, todas aprobadas. Mencionar el caso de rollback y el de concurrencia. En el navegador, la cuenta de auditor consultó el inventario; al enviar una entrada con esa cuenta, el servidor devolvió 403. Una solicitud anónima al informe recibió 401. Relacionarlo con las mejoras del APF2: archivo lógico, renovación de sesión, Swagger con Bearer y migraciones verificadas. Fuente: ejecución pública 46507833555.

## 8. 7:15–8:00

Cerrar mostrando la URL local y la rama final del repositorio personal. La instalación se verifica con un arranque, una operación, su reporte y una restauración en una base temporal. La copia recuperó un producto, dos saldos y dos movimientos. El resultado demostrado corresponde al entorno académico. La validación con operadores reales y los controles de alojamiento quedan para un piloto empresarial. Terminar antes de los ocho minutos.
