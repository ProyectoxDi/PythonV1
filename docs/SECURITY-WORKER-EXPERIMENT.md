# Nota de seguridad — experimento Pyodide Worker

Estado: experimental; no apto para integrar ni desplegar.

## Hallazgo de arquitectura

El runtime actual ejecuta Pyodide dentro de un iframe con:

- `sandbox="allow-scripts"`
- ausencia de `allow-same-origin`, por lo que el documento tiene origen opaco
- canal privado `MessageChannel` con la página anfitriona

El prototipo `python-worker-controller.experimental.mjs` crea el Worker desde el contexto de la página principal. Un Worker hereda el origen de su creador: no hereda automáticamente el aislamiento de origen opaco del iframe actual. Además, el entorno Worker dispone de APIs como `fetch`. Pyodide expone interoperabilidad JavaScript, por lo que el código ejecutado no debe considerarse confinado al mismo nivel que el iframe actual.

Esto podría ampliar la superficie de ataque hacia recursos del mismo origen. El controlador se marca explícitamente como no apto para código de estudiantes y no debe conectarse a `index.html`.

## Arquitectura que debe investigarse

Mantener el iframe sandboxed como frontera de seguridad y evaluar un Worker creado desde dentro de ese iframe. Antes de adoptarlo hay que verificar en navegadores reales:

1. Si el navegador permite crear el Worker desde el iframe de origen opaco.
2. Si el Worker hereda efectivamente el origen opaco y no puede leer recursos autenticados del origen anfitrión.
3. Si la carga de Pyodide desde CDN funciona con el Worker de módulo y las políticas CORS/CSP.
4. Si JSPI está disponible en ese Worker.
5. Si `input()` funciona mediante un puente de mensajes con la página anfitriona.
6. Si eliminar el iframe termina también el Worker y toda ejecución bloqueada.

Si el navegador no permite mantener esa frontera, no se debe debilitar el sandbox para hacer funcionar el Worker. Se debe conservar el runtime iframe actual y evaluar una estrategia alternativa.

## Controles y límites

- Mantener 64 KB como máximo de código y 50.000 caracteres de salida.
- El límite de salida no detiene CPU ni memoria.
- El timeout del controlador experimental no constituye una protección hasta validar terminación y recuperación en navegador.
- No exponer tokens OAuth ni credenciales al Worker.
- No confiar en resultados generados por el cliente como calificaciones oficiales.

## Criterio de aceptación

No integrar ni desplegar hasta demostrar con pruebas reproducibles que el Worker queda dentro de la frontera de aislamiento del iframe y que se conservan Blockly, Python, paquetes, `input()`, detención y reinicio.


## Prueba de capacidad añadida

Se añadió `experiments/opaque-iframe-worker-test.html`, una página de laboratorio independiente que:

- crea un iframe con `sandbox="allow-scripts"` y sin `allow-same-origin`;
- informa el origen observado por el iframe;
- intenta crear un Worker desde un Blob dentro del iframe;
- informa el origen observado por el Worker y la disponibilidad de algunas APIs;
- permite eliminar el iframe desde el documento anfitrión.

La prueba no carga Pyodide, no ejecuta código de estudiantes, no usa credenciales y no accede a Google, Firebase ni Drive. Debe servirse desde un entorno de prueba y abrirse manualmente en los navegadores objetivo. Un resultado satisfactorio solo valida la creación básica del Worker; no demuestra todavía que Pyodide, JSPI, paquetes, `input()`, terminación de bucles ni la política CSP funcionen correctamente.

**Estado:** el archivo se ha añadido al repositorio, pero no se ha ejecutado en un navegador real. Por tanto, no existe todavía evidencia de compatibilidad.


## Investigación de compatibilidad entre navegadores (26-12-2026)

La hipótesis de que un Worker Blob dentro del iframe opaco funcionará de forma uniforme no es segura. Se encontró un reporte técnico reciente de MapLibre con una matriz reproducible en iframe `sandbox="allow-scripts"`: el Worker clásico desde Blob funcionó en Chrome, Firefox y Safari en sus versiones probadas; el Worker de módulo desde Blob falló en Chrome, pero funcionó en Firefox y Safari; un Worker de módulo autocontenido desde Data URL funcionó en los tres navegadores probados. El reporte también advierte que CSP puede bloquear `data:` mediante `worker-src`.

Este reporte es evidencia externa útil, pero no sustituye nuestras propias pruebas ni garantiza que Pyodide funcione. Por eso se amplió el laboratorio para comparar tres variantes en el navegador real:

1. Worker clásico desde Blob.
2. Worker de módulo desde Blob.
3. Worker de módulo desde Data URL autocontenido.

El laboratorio registra `self.origin`, `location.origin`, `isSecureContext` y los resultados de cada Worker. No incluye importaciones externas ni código del estudiante.

### Consecuencias para la arquitectura

- No usar Worker de módulo desde Blob como única estrategia.
- No adoptar Data URL como solución hasta comprobar las políticas CSP reales y compatibilidad de carga de Pyodide.
- La variante clásica desde Blob merece ser evaluada primero, pero todavía falta verificar importación/carga de Pyodide y JSPI en ese contexto.
- Un Worker que informa origen `null` no constituye por sí solo una auditoría completa de aislamiento. También debe verificarse que no puede leer recursos autenticados del host; esas pruebas se harán con endpoints de laboratorio sin datos ni credenciales.
- No se debe agregar `allow-same-origin` para resolver incompatibilidades.

### Estado de ejecución

El laboratorio se ha ampliado y guardado en el repositorio. No se ha ejecutado desde esta sesión en Chrome, Firefox o Safari. Los resultados del reporte externo no se presentan como resultados propios de PythonV1.
