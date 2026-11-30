# Ciclo de prueba del reporte Excel

El contrato del exportador se especificó en ReporteInventarioTest antes de completar ReporteInventario. La comprobación diferencial se reprodujo el 30/11/2026 con la misma prueba y las mismas dependencias.

1. Al retirar únicamente la clase ReporteInventario de una copia temporal de las clases compiladas, la prueba no compila porque no se resuelve el exportador.
2. Con la implementación presente, la misma prueba compila y Maven ejecuta dos casos. El primero vuelve a abrir el XLSX y contrasta un código, una cantidad numérica y el estado de reposición. El segundo verifica los encabezados cuando no hay filas.
3. GitHub Actions ejecutó ambos casos junto con las 22 pruebas de integración. La ejecución de referencia está enlazada en pruebas-ci.json.

Reproducción del estado verde desde la raíz: ./mvnw -Dtest=ReporteInventarioTest test.
