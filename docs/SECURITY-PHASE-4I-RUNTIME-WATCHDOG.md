# Fase 4I — Watchdog del runtime Python

**Rama:** `security/phase-4i-runtime-watchdog`  
**Base funcional:** `42484bc8fe9b9362a33fdbf516e105fff0e26bbb` (`feature/google-auth-progress`)  
**Alcance:** añadir un watchdog controlado por la página principal en `js/python-runtime.js`, conservando el iframe aislado y el canal privado. Esta rama no se ha integrado ni desplegado.

## Cambios implementados

- `executionTimeout`: límite configurable de ejecución activa, inicialmente 120.000 ms.
- El contador comienza cuando la página principal envía el código al iframe. Por tanto, incluye la carga de paquetes Python y la ejecución del programa, pero no la inicialización de Pyodide previa al mensaje `ready` (que conserva su timeout separado de 120 segundos).
- Cuando llega una solicitud `input()`, se pausa el presupuesto de ejecución.
- Cuando la respuesta es aceptada por el iframe, se reanuda el presupuesto restante.
- `inputWaitTimeout`: límite independiente de espera inactiva de `input()`, inicialmente 300.000 ms (5 minutos). Evita que una solicitud abandonada mantenga el iframe abierto indefinidamente.
- Si el watchdog vence, la página principal informa el motivo y ejecuta el mecanismo existente `finish()`, que cierra el MessagePort y elimina el iframe.
- Los temporizadores se limpian al finalizar la ejecución. La confirmación de `input()` conserva su timeout existente de 15 segundos.
- El timeout de inicialización, el límite de código (64 KiB), el límite de salida (50.000 caracteres), el rechazo de concurrencia y el sandbox no se modifican.

## Límites y consideraciones

- El watchdog es una protección de disponibilidad del lado cliente; no es un límite de CPU del sistema operativo ni una cuota de memoria.
- Los temporizadores del navegador pueden retrasarse cuando una pestaña está suspendida o el dispositivo está bajo carga.
- La inicialización de Pyodide mantiene su propio plazo de 120 segundos. El presupuesto de ejecución empieza al despachar el código, no durante la descarga/inicialización.
- La espera de `input()` tiene un máximo independiente de cinco minutos. La confirmación de una respuesta enviada conserva el plazo de 15 segundos.
- Los valores son configurables y deben ajustarse tras probar ejercicios representativos y dispositivos modestos.

## Laboratorio de integración

- `experiments/runtime-watchdog-integration.html`
- `experiments/runtime-watchdog-integration.js`

El laboratorio carga el runtime real de esta rama y ofrece cuatro escenarios:
1. Bucle CPU infinito: debe finalizar por watchdog.
2. `input()` con respuesta automática tras cinco segundos y presupuesto de ejecución de tres segundos: debe completar, demostrando que la espera no consume ese presupuesto.
3. `input()` sin respuesta: debe finalizar por el timeout independiente de espera.
4. Programa corto: debe completar normalmente.

También incluye detención manual.

### Laboratorio ampliado de integración (nuevo)

- `experiments/runtime-watchdog-integration-full.html`
- `experiments/runtime-watchdog-integration-full.js`
- [Abrir laboratorio ampliado](https://raw.githack.com/ProyectoxDi/PythonV1/77504f9e3922337ae20247b8fbe1d801e215d497/experiments/runtime-watchdog-integration-full.html)

Este laboratorio carga las bibliotecas Blockly autoalojadas del repositorio, los registros reales de bloques personalizados y `js/python-runtime.js`. Incluye siete escenarios que deben ejecutarse individualmente:

1. Generación de Python desde Blockly y ejecución en Pyodide.
2. Importación de NumPy mediante `loadPackagesFromImports`.
3. `input()` con formulario manual y confirmación del runtime.
4. Detención manual durante un bucle infinito.
5. Límite de salida de 50.000 caracteres.
6. Rechazo de una segunda ejecución concurrente y detención de la primera.
7. Ejecución normal.

El laboratorio ampliado está creado, pero **sus siete escenarios todavía no han sido ejecutados por el usuario**. La prueba de Blockly construye un bloque `text_print` conectado a un bloque `text`, genera Python con el generador del proyecto y envía el resultado al runtime real.

### Verificación estática de integración

Se compararon los SHA de los archivos entre `feature/google-auth-progress` y esta rama:

- `js/editor.js`: idéntico.
- `js/google-auth.js`: idéntico.
- `js/drive-sync.js`: idéntico.
- `index.html`: idéntico.
- `js/python-runtime.js`: distinto, por la implementación del watchdog.

Por tanto, la rama no introduce cambios en el código del editor, autenticación, sincronización Drive ni en el orden de carga de la aplicación. Esto es evidencia estática, no una prueba de funcionamiento en vivo de Google Auth/Drive.

### Resultados de navegador aportados por el usuario

Los cuatro escenarios se ejecutaron y devolvieron `SCENARIO_PASS`:

| Escenario | Evidencia observada | Resultado |
|---|---|---|
| CPU watchdog | El bucle infinito terminó con `success:false`, `stopped:true`, `timedOut:true`; el entorno fue reiniciado. | Aprobado |
| `input()` pausa el presupuesto | La respuesta automática llegó tras cinco segundos, fue aceptada y el programa imprimió `Respuesta recibida: respuesta-prueba`; terminó con `success:true`. | Aprobado |
| `input()` abandonado | La solicitud sin respuesta expiró por inactividad; resultado `timedOut:true` y entorno reiniciado. | Aprobado |
| Ejecución normal | Se imprimió `WATCHDOG_NORMAL_OK` y terminó con `success:true`. | Aprobado |

Estos resultados validan los cuatro comportamientos concretos del laboratorio en el navegador utilizado. No prueban un límite real de memoria, el comportamiento en todos los navegadores/dispositivos ni la ausencia absoluta de fallos o fugas.

## Integración ampliada — primera ejecución y corrección pendiente de revalidación

El usuario ejecutó los siete escenarios del laboratorio ampliado:

| Escenario | Resultado aportado |
|---|---|
| Blockly → Python → Pyodide | PASS |
| Importar NumPy | PASS |
| `input()` manual | PASS |
| Detención manual | PASS |
| Límite de salida | FAIL |
| Bloqueo de concurrencia | PASS |
| Ejecución normal | PASS |

El fallo del límite de salida mostró que el programa terminaba correctamente y que la prueba no detectaba el aviso de truncamiento. La revisión del código encontró un caso límite: si el contador ya había alcanzado exactamente los 50.000 caracteres, las llamadas posteriores retornaban antes de emitir el aviso. Se corrigió `sendBoundedOutput()` para notificar tanto al truncar un bloque como al alcanzar el límite exacto, y para emitir el aviso si llegan bloques posteriores.

También se amplió la prueba para registrar longitud capturada, presencia del aviso y si el código posterior al bucle llegó a ejecutarse. La corrección está en esta rama aislada y **requiere repetir la prueba de límite de salida en navegador**. No se considera aprobada todavía.

Commits de corrección:
- Runtime: `c7ea76374efb7d02d696e658afc6b8eae29c6c37`
- Diagnóstico de laboratorio: `81fb4b81e7c87446a04737eca5e1ea8c0b7abf92`

## Estado

**Implementación inicial y cuatro escenarios del laboratorio básico aprobados por el usuario.** La validación ampliada de Blockly, paquetes Python, `input()` manual, detención manual, límite de salida y concurrencia está pendiente de ejecución. Google Auth y Drive no cambiaron en esta rama; su operación en vivo todavía no se ha revalidado. No se ha modificado `feature/google-auth-progress`, `main` ni producción. No se ha habilitado ningún servicio de pago ni Firebase Storage.

## Corrección del laboratorio de límite de salida

La repetición inicial no llegó a probar el límite del runtime: el código de prueba contenía los caracteres literales `\\n` en lugar de saltos de línea, por lo que Python devolvió `SyntaxError`. Además, el detector del marcador final podía confundir el texto del traceback con una salida real. Se corrigió el laboratorio para enviar saltos de línea reales en el código Python y detectar `OUTPUT_LOOP_FINISHED` exclusivamente en mensajes de tipo `stdout`.

La prueba debe repetirse. El resultado anterior es **inválido para evaluar el límite de salida** y no se considera un fallo del límite en sí mismo ni una aprobación.

Commit de corrección del laboratorio: `971e1598c1bddd9c2626d10d22688189d06adea9`.


## Revalidación del límite de salida — aprobada por evidencia del usuario

El usuario repitió el escenario de límite de salida tras la corrección. Resultado observado:

- `warningSeen=true`: se detectó el aviso de límite.
- `loopFinishedSeen=false`: no se ejecutó el marcador posterior al bucle.
- `capturedChars=50316`, inferior al umbral de diagnóstico de 52.000 caracteres del laboratorio.
- El resultado del motor fue `success=true` porque el límite trunca/notifica la salida, pero no detiene por sí mismo el programa Python.
- `SCENARIO_PASS: Límite de salida`.

La prueba confirma el límite de salida en este escenario. No implica que el motor detenga bucles infinitos que no produzcan salida; esa protección corresponde al watchdog de ejecución. Tampoco convierte el máximo de salida en una cuota de memoria del proceso.

Con esta revalidación, los siete escenarios de integración aportados por el usuario están aprobados: Blockly→Python→Pyodide, NumPy, input() manual, detención manual, límite de salida, concurrencia y ejecución normal. Las pruebas de Google Auth/Drive y navegación/reinicio siguen pendientes para completar la integración global.


## Cierre de fase 4I — confirmación posterior

El usuario confirmó que todas las validaciones de la fase 4I están completadas. También confirmó la regresión de autenticación/Drive y navegación, y las validaciones del editor incluidas en el ciclo posterior.

Esta confirmación cierra la matriz manual de fase 4I dentro de los escenarios probados. Se mantienen los límites técnicos ya descritos: el watchdog no es una cuota de CPU del sistema operativo ni un límite físico de memoria, y no constituye una prueba exhaustiva de todos los navegadores/dispositivos.
