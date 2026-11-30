# Entrega final de Desarrollo Web Integrado

La versión 1.0.0 desarrolla el circuito de inventario del caso académico Backus. El informe, el manual y la presentación se encuentran en entrega/. La presentación incluye doce diapositivas con un guion completo en las notas del orador. La lectura está prevista para aproximadamente ocho minutos, incluidas pausas breves. El mismo texto está disponible en guion-sustentacion.md.

## Flujos comprobados

- El administrador mantiene maestros y asigna permisos. Sedes y categorías preceden a almacenes y productos.
- El almacenero registra una entrada o un traslado. POST /api/v1/inventario/traslados comprueba las ubicaciones y la disponibilidad. Los dos saldos y el historial se escriben dentro de una transacción.
- El auditor consulta GET /api/v1/inventario y GET /api/v1/inventario/movimientos. El reporte legible desde /informe.xhtml y el XLSX requieren INVENTARIO_VER.
- La página de acceso es /portal.xhtml. La ayuda pública se sirve en /ayuda. El cliente conserva los tokens en memoria y renueva el acceso mediante /api/v1/auth/refresh.

## Evidencias y anexos

| Material | Contenido |
| --- | --- |
| evidencias/recorrido.json | Verificación con navegador, permisos y saldos. |
| evidencias/pruebas-ci.json | Casos individuales, resultado y enlace a la ejecución pública. |
| evidencias/tdd-exportacion.md | Reproducción del contrato del libro Excel. |
| evidencias/restauracion.txt | Recuentos tras restaurar una copia privada en una base temporal. |
| evidencias/Existencias-demostracion.xlsx | Reporte exportado desde la interfaz. |
| evidencias/diseno/ | Capturas de acceso, ayuda, existencias, operaciones, movimientos, los cuatro catálogos, usuarios, roles, reportes y vista móvil. |
| figuras/ | BPMN, Gantt, prototipo, arquitectura, clases, actores y modelos de datos. |
| diccionario-fisico.csv | Columnas del esquema instalado, tipos, longitudes, nulabilidad y claves. |
| javadoc/index.html | Referencia Java de los componentes de vista, reporte, inventario y acceso a saldos. |

El informe documenta el diseño de todas las secciones implementadas en las páginas 12 a 20. El alcance de esta versión es inventario y administración de accesos; los módulos comerciales y de transporte de la propuesta inicial se mantienen fuera de esta implementación.

El software se instala siguiendo el README de la raíz. Los documentos históricos de otras ramas conservan sus propios procedimientos y puertos.

