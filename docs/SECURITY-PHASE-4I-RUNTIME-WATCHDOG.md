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

### Resultados de navegador aportados por el usuario

Los cuatro escenarios se ejecutaron y devolvieron `SCENARIO_PASS`:

| Escenario | Evidencia observada | Resultado |
|---|---|---|
| CPU watchdog | El bucle infinito terminó con `success:false`, `stopped:true`, `timedOut:true`; el entorno fue reiniciado. | Aprobado |
| `input()` pausa el presupuesto | La respuesta automática llegó tras cinco segundos, fue aceptada y el programa imprimió `Respuesta recibida: respuesta-prueba`; terminó con `success:true`. | Aprobado |
| `input()` abandonado | La solicitud sin respuesta expiró por inactividad; resultado `timedOut:true` y entorno reiniciado. | Aprobado |
| Ejecución normal | Se imprimió `WATCHDOG_NORMAL_OK` y terminó con `success:true`. | Aprobado |

Estos resultados validan los cuatro comportamientos concretos del laboratorio en el navegador utilizado. No prueban un límite real de memoria, el comportamiento en todos los navegadores/dispositivos ni la ausencia absoluta de fallos o fugas.

## Estado

**Implementación inicial y cuatro escenarios de laboratorio aprobados por el usuario.** La integración completa con Blockly, paquetes Python, `input()` manual, detención manual, límite de salida, concurrencia, Google Auth y Drive todavía está pendiente. No se ha modificado `feature/google-auth-progress`, `main` ni producción. No se ha habilitado ningún servicio de pago ni Firebase Storage.
