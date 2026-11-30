# Intranet de distribución para el caso Backus

Proyecto final de Desarrollo Web Integrado. Mathias Sebastian Herrera Gutierrez, U23263869, sección 60618. Caso académico con datos de demostración. La entrega integra el portal de inventario con el backend del avance individual. La procedencia del avance grupal se detalla en ORIGEN.md.

## Despliegue local

Requiere JDK 21, Python 3 y PostgreSQL 17 con sus utilidades de servidor. Ejecutar como usuario normal en macOS o Linux, desde la raíz del proyecto. Conexión a Internet para la primera compilación.

```sh
python3 scripts/desplegar-local.py
```

Si las utilidades de PostgreSQL no están en PATH, define PG_BIN con la carpeta que contiene pg_ctl. El script prepara un clúster privado en .runtime/postgres, compila el WAR con Maven Wrapper e inicia Tomcat en http://127.0.0.1:8084/portal.xhtml. La base escucha en el puerto local 55434. Para el primer acceso, consulta ADMIN_EMAIL y ADMIN_PASSWORD en el archivo privado .env generado en esa instalación. La cuenta inicial es administradora. Reutiliza la misma carpeta y el mismo .env para conservar los datos. Un nuevo navegador empieza en la pantalla de acceso.

Para preparar datos desde cero abre Catálogos y crea, en orden, una sede, dos almacenes, una categoría y un producto. En Operaciones registra primero una entrada en el origen y luego un traslado al segundo almacén. Revisa Existencias, Movimientos y Reportes. Administración permite gestionar usuarios y roles. Accede al contrato REST en /swagger-ui/index.html.

```sh
python3 scripts/respaldar-local.py --verificar
python3 scripts/desplegar-local.py --stop
```

La comprobación de respaldo restaura una copia privada en una base temporal y contrasta cuatro recuentos. Ejecútala sin escrituras concurrentes. El comando de parada conserva los datos y las credenciales.

## Construcción y pruebas

```sh
./mvnw -B -ntp verify
./mvnw -Dtest=ReporteInventarioTest test
```

El primer comando necesita Docker operativo para las pruebas de integración con PostgreSQL Testcontainers. El segundo ejecuta las pruebas del Excel sin Docker. El archivo ejecutable se genera en target/intranet-distribucion-1.0.0.war. El despliegue local usa Maven Wrapper sin ejecutar Testcontainers. La integración continua ejecuta verify en GitHub Actions.

## Componentes

- src/main/webapp contiene las vistas Facelets, el informe JSF y la ayuda JSP.
- src/main/resources/static/ui contiene navegación, formularios, filtros y llamadas AJAX con jQuery.
- El paquete web expone la sesión, la tabla de saldos y la exportación con Apache POI. Los permisos se comprueban en el servidor.
- controller, service, repository, dto y model implementan REST, reglas de negocio, DAO y persistencia.
- META-INF/persistence.xml declara la unidad intranet. Flyway aplica V1, V2 y V3 y Hibernate valida el esquema.
- docs/final contiene la documentación y evidencias del proyecto final. Los materiales APF2 y APF3 son antecedentes.

La versión de evaluación opera en la máquina local. Para habilitar un entorno multiusuario externo se requiere configurar TLS, alojamiento, copias programadas y gestión de credenciales.
