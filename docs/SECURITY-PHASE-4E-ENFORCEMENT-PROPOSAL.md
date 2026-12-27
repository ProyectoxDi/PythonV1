# PythonV1 — Propuesta de endurecimiento CSP (Fase 4E)

## Estado y alcance

**Estado: propuesta técnica; no activar todavía.**

Esta rama se creó desde `security/phase-4d-xss-hardening` en el commit
`2a5ef5da8c72a0cc27016dec39a97a204799ae72`.

La rama es independiente. Este cambio documental no modifica `_headers`, el código de la aplicación, la rama funcional, `main`, ni ningún despliegue de producción.

## Evidencia disponible

En el Preview Cloudflare `https://6fb76d62.cursos2027.pages.dev`:

- HTTP 200.
- Se observó `Content-Security-Policy-Report-Only` con la política candidata.
- Se observaron `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: DENY` y
  `Referrer-Policy: strict-origin-when-cross-origin`.
- El usuario ejecutó pruebas de navegación, Blockly, Pyodide, `input()`,
  paquetes Python, autenticación Google y sincronización Drive.
- El monitor instalado en el documento principal informó
  `totalViolations: 0`.

Esta evidencia es favorable, pero no demuestra ausencia total de violaciones:
el listener se instaló después de la carga inicial y no garantiza capturar
eventos de documentos iframe independientes, ventanas emergentes u otros
contextos. Tampoco es una prueba de penetración ni certifica la ausencia de XSS.

## Política candidata actualmente observada

La cabecera Report-Only observada en el Preview es:

```text
default-src 'self';
base-uri 'self';
object-src 'none';
frame-ancestors 'none';
form-action 'self';
script-src 'self' 'wasm-unsafe-eval' blob: https://www.gstatic.com https://cdn.jsdelivr.net https://apis.google.com;
style-src 'self';
img-src 'self' data: blob:;
font-src 'self' data:;
connect-src 'self' https://www.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://*.googleapis.com https://*.gstatic.com https://*.firebaseapp.com https://*.firebaseio.com https://cdn.jsdelivr.net;
frame-src 'self' blob: https://accounts.google.com https://*.firebaseapp.com;
worker-src 'self' blob:;
manifest-src 'self'
```

Se conserva el principio de mínimo privilegio:
- No añadir `'unsafe-inline'` ni `'unsafe-eval'` por conveniencia.
- Mantener `object-src 'none'` y `base-uri 'self'`.
- Mantener el iframe Python sin `allow-same-origin`.
- No ampliar dominios hasta observar una dependencia legítima que lo requiera.

## Evaluación de orígenes y directivas

### Scripts

El HTML carga Firebase compat desde `www.gstatic.com`; el código también
utiliza Pyodide desde `cdn.jsdelivr.net` y el SDK/API de Google mediante
`apis.google.com` según los flujos correspondientes. Estos orígenes ya están
incluidos.

No se añade automáticamente `https://accounts.google.com` a `script-src`:
la revisión del HTML no muestra una carga directa de
`https://accounts.google.com/gsi/client`, y el flujo probado usa
`firebase.auth.GoogleAuthProvider().signInWithPopup()`. El origen
`accounts.google.com` permanece en `frame-src`. Si DevTools/Network muestra
una carga de script de ese origen dentro del documento protegido, se deberá
evaluar y documentar antes de añadirlo.

### Conexiones

`connect-src` contempla Google Drive API, Firebase Auth/Token, dominios
Google APIs/Gstatic y CDN Pyodide. La lista de recursos de una sesión no es
exhaustiva. Antes de Enforcement se deben revisar Network durante la carga
completa, ejecución con paquetes y sincronización.

### Frames y aislamiento

`frame-src` permite los frames necesarios observados para Google/Firebase y
Blob. No añadir `allow-same-origin` al iframe de ejecución.

`frame-ancestors 'none'` impide que el sitio sea embebido por cualquier
origen. `X-Frame-Options: DENY` refuerza la misma decisión. Antes de adoptar
estas cabeceras se debe confirmar expresamente que PythonV1 no necesita
integrarse como iframe en otro portal, LMS o sitio institucional. Si se
necesita embedding legítimo, diseñar una lista explícita de orígenes y retirar
la política incompatible; no usar `DENY` por defecto sin esa decisión.

### Estilos

Se conserva `style-src 'self'` sin `'unsafe-inline'`. La prueba Report-Only
no registró violaciones durante las acciones realizadas. Antes de Enforcement,
revisar errores CSP de estilos en carga inicial y en interacciones Blockly.
Si aparecen, preferir clases CSS, hojas de estilo externas o nonces/hashes
aplicables; no habilitar inline globalmente sin análisis.

### WASM, Blob y workers

Se conservan `'wasm-unsafe-eval'` y `blob:` para la arquitectura Pyodide/
WebAssembly y la creación de Worker/recursos Blob. No se amplía a
`'unsafe-eval'`.

## Plan de transición propuesto

1. Mantener la política actual en Report-Only mientras se obtiene evidencia
   adicional de carga inicial, Network y contexto iframe.
2. Confirmar el requisito de embedding (si existe) antes de mantener
   `frame-ancestors 'none'` y `X-Frame-Options: DENY`.
3. Preparar un cambio separado en `_headers` de esta rama de propuesta:
   reemplazar únicamente el nombre de la cabecera
   `Content-Security-Policy-Report-Only` por
   `Content-Security-Policy`, conservando inicialmente las mismas directivas.
4. Desplegar exclusivamente el Preview de esta rama; no cambiar la rama de
   producción ni los dominios.
5. Probar navegación, Blockly, Python, `input()`, paquetes, Google Auth,
   Drive, recarga, navegación de retorno y los casos de error. Revisar Console
   y Network desde antes de la recarga. Verificar también los documentos
   iframe/contextos que participen.
6. Si una función falla, revertir el Preview a Report-Only y corregir la
   directiva mínima necesaria. No añadir comodines amplios ni
   `'unsafe-inline'`/`'unsafe-eval'` como solución rápida.
7. Documentar la evidencia y solicitar revisión antes de cualquier integración
   o cambio en producción.

## Criterios de aceptación para Enforcement

- No quedan violaciones CSP legítimas sin resolver en los flujos probados.
- No se bloquean scripts, estilos, conexiones, frames, workers o recursos WASM
  requeridos.
- Google Auth y Drive funcionan con una cuenta de prueba.
- El sandbox de Python conserva su aislamiento actual.
- La política anti-embedding está confirmada como requisito del producto.
- El Preview funciona después de recarga completa y en las rutas funcionales
  relevantes.
- El resultado se documenta con commit, cabeceras observadas y pruebas del
  navegador.

## Decisión actual

**No activar Enforcement todavía.** El resultado de cero violaciones justifica
preparar la siguiente prueba aislada, no promover directamente la política a
producción. Esta propuesta no autoriza merge, cambio de rama de producción ni
despliegue de producción.
