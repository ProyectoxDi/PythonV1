# Fase 4H — Auditoría de CPU, memoria y abuso de recursos

**Rama:** `security/phase-4g-4h-audit`  
**Base:** `42484bc8fe9b9362a33fdbf516e105fff0e26bbb` (`feature/google-auth-progress`)  
**Alcance:** revisión estática de `js/python-runtime.js` y del flujo de ejecución del editor.

## Controles existentes observados

- Código fuente limitado a 65.536 caracteres (64 KiB).
- Salida limitada a 50.000 caracteres por ejecución.
- La aplicación rechaza ejecuciones concurrentes.
- Inicialización con timeout de 120 segundos.
- La confirmación de respuesta de `input()` tiene timeout de 15 segundos.
- El runtime vive en un iframe con `sandbox="allow-scripts"`, sin `allow-same-origin`.
- `stop()` finaliza la ejecución mediante `activeRun.finish()`; el cierre elimina el iframe y cierra el MessagePort. Este mecanismo ofrece una vía de terminación externa al código Python.

## Hallazgo principal

**El límite de salida no es un límite de tiempo de CPU.** Cuando se alcanzan 50.000 caracteres, el código deja de enviar salida adicional, pero la ejecución continúa. Un bucle infinito sin salida puede seguir ejecutándose indefinidamente hasta que el usuario detenga el programa o el entorno sea terminado por otra vía.

No se encontró un watchdog de duración máxima para la ejecución Python. El timeout de 120 segundos corresponde a la inicialización, no al tiempo de ejecución.

Tampoco se observa un límite explícito de memoria del intérprete/iframe. El navegador puede imponer límites propios, pero no deben considerarse un control de seguridad garantizado por la aplicación.

## Riesgo

- **Alto para disponibilidad local:** programa infinito o intensivo puede consumir CPU y degradar la experiencia del estudiante hasta que se active la terminación.
- **Medio/alto para memoria:** asignaciones crecientes pueden agotar recursos del navegador; no hay cuota de memoria configurable en este diseño.
- **Mitigación existente, no garantía:** el botón Detener termina el iframe, pero aún debe probarse con bucles CPU-bound, grandes asignaciones y escenarios de respuesta lenta.

## Próximas pruebas controladas

1. Bucle infinito sin salida: comprobar que la interfaz principal permanece utilizable y que Detener elimina el iframe.
2. Bucle infinito con salida: comprobar que el límite de salida no oculta la necesidad de detener.
3. Carga intensiva de memoria, con incrementos acotados y entorno de prueba desechable.
4. Verificar que tras detener/recrear el runtime no quedan mensajes tardíos ni bloqueos de concurrencia.
5. Medir tiempos de respuesta del botón Detener en navegadores compatibles.

## Recomendación técnica

Añadir, tras pruebas, un watchdog de duración de ejecución controlado desde la página principal (fuera del iframe), que invoque el mismo mecanismo de terminación del iframe al superar un umbral razonable. Definir límites conservadores y comunicarlos al estudiante. No afirmar que existe una cuota real de memoria si el navegador no la ofrece.

## Resultados del laboratorio aportados por el usuario

El usuario ejecutó las tres pruebas en navegador y compartió estos resultados:

1. **Bucle infinito sin salida:** `Pyodide listo` seguido de `WATCHDOG_OK`; el iframe fue eliminado por el watchdog externo después de 5 segundos.
2. **Salida continua:** se observó salida repetida y luego `WATCHDOG_OK`; el watchdog eliminó el iframe después de 5 segundos.
3. **Asignación de 32 MiB:** Python informó `Asignados 32 MiB; prueba completada` y devolvió el control en 2,14 segundos.

### Interpretación de evidencia

- Las pruebas 1 y 2 demuestran que el temporizador del documento principal sigue actuando y puede eliminar el iframe mientras el runtime está ocupado ejecutando Python.
- La prueba 3 demuestra que una asignación puntual de 32 MiB pudo completarse en ese entorno. No mide memoria máxima ni demuestra tolerancia a asignaciones crecientes.
- El resultado visible no cuantifica la fluidez de toda la interfaz ni la latencia exacta del watchdog.
- En la siguiente iteración del laboratorio se añadieron pruebas para detención manual y asignación progresiva acotada de memoria. Esos dos escenarios aún requieren ejecución en navegador. La recreación posterior del runtime y la ausencia de mensajes tardíos también siguen pendientes.

## Resultados adicionales del laboratorio aportados por el usuario

El usuario ejecutó las pruebas 4 y 5 en navegador:

4. **Detención manual:** después de iniciar un bucle infinito, el laboratorio mostró `MANUAL_STOP_REQUIRED`; al pulsar «Detener ahora», mostró `STOP_OK`. Esto confirma que el documento principal pudo terminar el iframe bajo petición manual mientras Python no devolvía el control.
5. **Memoria progresiva:** se asignaron cuatro bloques de 16 MiB (64 MiB en total), se informó `MEMORY_PROGRESS_OK`, se eliminaron las referencias Python (`MEMORY_RELEASE_REQUESTED`) y el intérprete devolvió el control en 1,91 segundos (`TEST_COMPLETADO`). Esto demuestra que esa carga acotada pudo completarse en ese navegador; no mide el pico real de memoria ni confirma que el recolector o el navegador devolvieran inmediatamente la memoria al sistema operativo.

Ambos escenarios concretos quedan aprobados con esos límites. La prueba 6, descrita a continuación, completó el ciclo detener/recrear y la ventana de observación de mensajes tardíos.

## Estado

**Validación del laboratorio favorable para los seis escenarios ejecutados.** Se aprueban: CPU infinito con watchdog, salida continua con watchdog, asignación de 32 MiB, detención manual, asignación progresiva de 64 MiB y ciclo detener/recrear con observación de mensajes tardíos. El runtime funcional no se ha modificado. Esta aprobación cubre únicamente los escenarios y el navegador probados; no acredita un límite de memoria real ni ausencia absoluta de fugas o mensajes tardíos.


## Laboratorio controlado preparado

Se añadió y amplió `experiments/resource-abuse-watchdog-lab.html` en esta rama. El laboratorio es independiente de la aplicación y ofrece seis pruebas: bucle infinito sin salida con watchdog externo de 5 segundos; salida continua con límite y watchdog; asignación acotada de 32 MiB; bucle infinito para probar detención manual (sin watchdog automático); y asignación progresiva de cuatro bloques de 16 MiB (64 MiB en total), con timeout externo de 15 segundos; y ciclo automático de terminación del primer iframe, creación de un segundo entorno y observación adicional de 1,5 segundos para mensajes tardíos. El timeout de inicialización permanece separado (120 segundos).

**Resultados de ejecución en navegador aportados por el usuario:** la prueba 6 mostró `Pyodide listo. Prueba: recreate-fresh`, `Asignados 32 MiB; prueba completada`, `LATE_MESSAGE_OBSERVATION: 0 mensajes tardíos recibidos de entornos anteriores` y `RECREATE_CYCLE_OK`. Esto confirma que, en esa ejecución, el entorno recién creado ejecutó Python y completó la ventana de observación sin que el controlador recibiera mensajes tardíos de entornos anteriores. El contador solo registra mensajes que lleguen al controlador después de que el primer entorno haya dejado de ser el activo; cerrar el MessagePort y eliminar el iframe forma parte de la terminación. Un resultado cero es evidencia observacional, no una demostración matemática de ausencia de toda comunicación tardía. La prueba progresiva reserva como máximo 64 MiB en bloques explícitos y libera las referencias Python al finalizar; esto no garantiza que el runtime o el navegador devuelvan inmediatamente la memoria al sistema operativo. No es un benchmark ni una medición de memoria física. El laboratorio está validado para los seis escenarios descritos, pero no debe conectarse directamente al runtime productivo sin una implementación y validación separadas. La rama funcional y producción no se modificaron.
