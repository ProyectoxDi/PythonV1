# Preparación de integración previa a main

**Estado:** preparación activa; no autorizada para merge ni despliegue.  
**Rama:** `integration/pre-main-validation`  
**Punto de partida:** `6c85a62d66635e87e0fe0ad82a16bd768632c19d` (`design/interface-refresh`).  
**Base histórica común con main:** `f58061a70f9bc25469110b4ee31e61514aa127b2`.

## Objetivo

Preparar una convergencia verificable entre la línea de seguridad/runtime 4I y el rediseño validado, sin alterar `main`, las ramas de origen ni producción.

## Topología comprobada

- `main` permanece en el commit base común indicado arriba.
- `security/phase-4i-runtime-watchdog` está 93 commits por delante de `main`, sin commits por detrás.
- `design/interface-refresh` está 119 commits por delante de `main`, sin commits por detrás.
- El rediseño añade 26 commits sobre la rama 4I.
- La rama de preparación se creó desde el HEAD validado de diseño y contiene ambas líneas de trabajo.
- Ya existía `integration/pythonv1-design`, un commit detrás de `design/interface-refresh`; se conserva intacta y no se reutiliza para evitar cambiar el propósito de una rama previa.

La comparación de 4I con main muestra cambios sustanciales en 26 archivos, incluyendo runtime Python, editor, inicio, autenticación, Drive, progreso e index.html. Por ello, el conjunto no debe tratarse como una actualización visual de nueve archivos ni integrarse directamente a main sin una revisión completa.

## Comprobación automatizada incorporada

Workflow: `.github/workflows/quality.yml`  
Script: `scripts/ci/check-static.mjs`

El workflow tiene permisos de solo lectura (`contents: read`) y no contiene pasos de despliegue. Ejecuta:

1. `node --check` sobre los archivos JavaScript de `js/` y `experiments/`, excluyendo dependencias vendorizadas.
2. Verificación de existencia de las referencias locales `src` y `href` de `index.html`.

Primer intento: falló por un defecto del propio verificador (expresión regular de exclusión de URLs externas). Se corrigió el verificador.  
Reejecución: PASS en el commit `2149c4522990088754cdc0c40b98836257856333`.  
Reejecución tras simplificar el filtro de URLs: PASS en `2d0059913fda53242fc0bf6cf8a4ca165521fd1a`.

Estos controles son estáticos. No sustituyen pruebas de navegador, seguridad, runtime, Blockly, OAuth, Drive ni validación visual.

## Estado de documentación

- El cierre V1–V11 y la corrección del icono de nivel quedaron documentados en `DESIGN-INTERFACE-REFRESH.md`.
- Se añadió una anotación de cierre global de 4I basada en la confirmación del usuario a los documentos de runtime y Auth/Drive. No se inventan resultados individuales de subpruebas no registrados.

## Bloqueos antes de una PR hacia main

### 1. Revisión de diferencias y arquitectura

- Revisar especialmente `js/python-runtime.js`, `index.html`, `js/home.js`, `js/editor.js`, `js/progress.js`, `js/drive-sync.js` y `js/google-auth.js`.
- Verificar que el conjunto final conserva el aislamiento del iframe, MessageChannel, límites del runtime y ciclo de vida del editor.
- Confirmar la compatibilidad de autenticación Firebase y scope Drive `drive.file`.
- No habilitar Firebase Storage ni cambiar Firestore Rules sin una necesidad justificada.

### 2. Seguridad de Cloudflare Pages

En el árbol versionado no se encontró `_headers`, `_redirects` ni configuración `wrangler`. Esto no demuestra que falten cabeceras en el dashboard de Cloudflare; significa que la configuración no es reproducible desde el repositorio.

Antes de cualquier despliegue, comprobar en el proyecto Pages:
- CSP efectiva y sus directivas.
- `X-Content-Type-Options`, `X-Frame-Options` y `Referrer-Policy`.
- Si existen, HSTS y demás cabeceras adicionales, sin añadirlas por suposición.
- Que `frame-ancestors 'none'` y `X-Frame-Options: DENY` se conservan.
- Que no se introduce una política permisiva para scripts, workers, blobs o conexiones.
- Que la configuración del preview y producción no se confunde.

No se añade un archivo de cabeceras inventando valores que no han sido extraídos del entorno real.

### 3. Validación integrada en Preview

Una vez completada la revisión estática y comprobada la configuración de Cloudflare, generar un Preview exclusivo de esta rama y repetir:
- Bienvenida, tema, catálogo, temas, niveles y desafíos.
- Blockly: categorías, bloques, arrastre, generación Python y disposición.
- Pyodide: ejecución normal, `input()`, timeout, detención, concurrencia y límite de salida.
- Google Auth, autorización Drive, guardado, recuperación y cambio de sesión.
- Navegación, reinicio del editor y ausencia de respuestas tardías.
- Responsive en móvil y escritorio.
- Cabeceras y consola del navegador.

Usar únicamente datos sintéticos y cuenta de prueba. No compartir tokens, cookies, archivos privados ni datos reales de estudiantes.

## Criterio para avanzar

La rama podrá considerarse lista para una propuesta de PR hacia main cuando:
1. La revisión estática y de diferencias esté cerrada.
2. El workflow esté en verde en el HEAD actual.
3. La configuración de Cloudflare esté comprobada y documentada.
4. El Preview integrado supere la regresión funcional y de seguridad.
5. El riesgo de despliegue automático hacia producción esté controlado.

Hasta entonces, mantener la PR #1 como Draft, no cambiar su base, no fusionar, no desplegar producción y no modificar `main`.

## Restricciones permanentes

- Firebase Spark exclusivamente; no habilitar Blaze, billing ni tarjeta.
- No usar Firebase Storage.
- No debilitar el sandbox ni la CSP.
- No usar datos reales de estudiantes.
- No desplegar producción durante esta fase.


## Auditoría diferencial inicial — 29-12-2026

**Estado:** revisión estática parcial; no constituye aprobación de integración.

### Arquitectura y runtime

- `js/python-runtime.js` cambia de comunicación directa mediante `window.parent.postMessage` a un `MessageChannel` privado transferido al iframe.
- El iframe conserva `sandbox="allow-scripts"`, sin `allow-same-origin`. El iframe acepta el canal solo desde `window.parent`, con tipo de conexión, `executionId` coincidente y exactamente un puerto transferido.
- La página principal controla la vida del canal y cierra el puerto y elimina el iframe al finalizar.
- Límites observados en la rama integrada: inicialización 120 s, ejecución 120 s, espera de `input()` 300 s y confirmación de respuesta 15 s. El presupuesto de ejecución se pausa durante la espera de entrada. La inicialización conserva su temporizador separado.
- Estos hallazgos son de revisión de código. No sustituyen la regresión manual del Preview integrado.

### Autenticación, Drive y progreso

- `js/google-auth.js` y `js/drive-sync.js` son archivos nuevos respecto de `main`; la autenticación usa Firebase Auth y solicita el scope `drive.file`.
- El token OAuth de Drive se mantiene en variables privadas de módulo y se pasa al sincronizador; el código revisado no lo escribe explícitamente en `localStorage` ni `sessionStorage`.
- El progreso académico local sí utiliza `localStorage`. La persistencia local de Firebase Auth es `LOCAL`; no debe confundirse con persistir el token OAuth de Drive.
- Drive comprueba la versión de sesión antes y después de peticiones y rechaza respuestas tardías de una sesión anterior. Un HTTP 401 cambia el estado a `reauthorize`; no se observa renovación silenciosa del token.
- El archivo remoto se valida con límites de tamaño, cantidad y forma de registros; la importación reconstruye los datos con lista blanca. El progreso exportado excluye código de intentos y mensajes de error.
- La revisión estática no verifica la configuración OAuth externa ni reemplaza las pruebas de navegador ya aportadas por el usuario en la fase 4I.

### CSP y cabeceras — bloqueo pendiente

- La rama `security/phase-4e-csp-enforcement-proposal` contiene un archivo `_headers` con CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` y `X-Frame-Options: DENY`.
- El archivo `_headers` no está presente en `security/phase-4i-runtime-watchdog` ni en `integration/pre-main-validation`.
- Por tanto, la política versionada de la fase 4E no forma parte del árbol de integración actual. Esto no permite concluir si Cloudflare tiene reglas de cabeceras configuradas en el Dashboard.
- No copiar ni inventar una política hasta verificar el Preview real, las reglas del proyecto Pages y las dependencias/orígenes que debe permitir la aplicación.
- HSTS, Permissions Policy, COOP, COEP y CORP no se dan por configurados.

### CI y alcance real

- El workflow `Static quality checks` está en verde para `91d6866e08dc735f4efdda57f79265c7c4e08284`: [run 52554992961](https://github.com/ProyectoxDi/PythonV1/actions/runs/52554992961).
- El workflow ejecuta `node --check` en JavaScript y comprueba referencias locales de `index.html`. No ejecuta pruebas unitarias, navegador, integración OAuth/Drive, análisis de CSP ni pruebas de seguridad.
- Comparación actual: `integration/pre-main-validation` está 127 commits por delante y 0 por detrás de `main`. El conjunto incluye cambios funcionales y de seguridad, no solo interfaz.

### Decisión provisional

La revisión estática inicial no ha identificado una ruptura evidente del aislamiento del runtime ni del manejo de sesión Drive en los fragmentos revisados. Sin embargo, la ausencia de `_headers` en la rama integrada constituye un bloqueo de verificación de CSP. La auditoría del conjunto de 127 commits y la validación del Preview integrado siguen pendientes. No se autoriza PR hacia `main`, merge ni despliegue.


## Configuración Cloudflare Pages aportada por el propietario — 29-12-2026

**Fuente:** texto de la pantalla Build / Variables and secrets / Bindings / Runtime / General compartido por el propietario. No se recibió exportación de API ni acceso directo al Dashboard.

- Proyecto Pages: `cursos2027`.
- Repositorio conectado: `ProyectoxDi/PythonV1`.
- Rama de producción configurada: `feature/google-auth-progress`.
- Despliegues automáticos: habilitados.
- Build command, output directory y root directory: vacíos en la pantalla compartida.
- Build cache: deshabilitado.
- Build watch paths: `*`.
- Deploy hooks: ninguno definido.
- No se mostraron variables/secrets ni bindings configurados.
- Los Preview deployments son públicos por defecto; no se indicó una política de Cloudflare Access.

### Implicaciones

- La rama de producción declarada no es `main` sino `feature/google-auth-progress`. Con la configuración aportada, un push/merge únicamente a `main` no debería ser tratado como despliegue de producción por Pages mientras no cambie esa selección. La conducta efectiva debe confirmarse en el registro de despliegues de Pages.
- Los despliegues automáticos están habilitados y el watch path `*` incluye cambios en el repositorio. No empujar cambios a `feature/google-auth-progress` sin autorización expresa.
- La URL Preview compartida (`https://35f703c7.cursos2027.pages.dev/`) no identifica por sí sola la rama ni el commit que publicó el artefacto. Debe confirmarse en Pages > Deployments > detalle del deployment.
- La captura/texto de Build settings no expone cabeceras HTTP ni reglas de seguridad. El archivo `_headers` continúa ausente en la rama de integración. No se ha verificado CSP ni otras cabeceras en la URL indicada.
- Los Preview son públicos por defecto. No introducir datos reales ni secretos en la validación. La opción Cloudflare Access puede restringirlos, pero no se activa en esta auditoría sin autorización/configuración validada.

### Evidencia aún necesaria

1. En el detalle del deployment Preview, confirmar branch y commit SHA publicados.
2. En DevTools > Network > documento principal > Response Headers, aportar valores de `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Strict-Transport-Security` (si aparece). Ocultar cookies y cualquier valor sensible.
3. Verificar también headers de un recurso JavaScript servido por la misma Preview si se sospecha configuración por ruta.

La URL Preview no pudo abrirse desde el entorno de auditoría por un fallo de resolución DNS; no se declara inspección HTTP ni visual. La verificación de cabeceras queda pendiente de evidencia del navegador del propietario.


## Actualización de cabeceras y verificación del Preview — 29-12-2026

### Identidad del deployment confirmada

El propietario compartió los detalles de Cloudflare Pages del deployment `16179720-7f88-4b17-aa43-9e1a715e08e4`:

- URL: `https://16179720.cursos2027.pages.dev`.
- Alias: `integration-pre-main-validat.cursos2027.pages.dev`.
- Rama: `integration/pre-main-validation`.
- Commit publicado: `71a8e920d7bd396374bd64cde6355ce48c629f24`.
- Estado: `Success`.

El SHA coincide con el HEAD de integración conocido al momento de esa publicación. El deployment de ese SHA no incluía todavía el archivo `_headers` que se añadió después.

### Evidencia HTTP aportada por el propietario

En la respuesta del documento principal del Preview se observaron:

- `Referrer-Policy: strict-origin-when-cross-origin`.
- `X-Content-Type-Options: nosniff`.
- No se mostraron `Content-Security-Policy`, `X-Frame-Options` ni `Strict-Transport-Security`.

La conclusión se limita a los headers compartidos para esa respuesta y ese deployment; no demuestra la configuración global del dashboard ni de otros recursos/rutas.

### Acción en la rama de integración

Se restauró en `integration/pre-main-validation` el archivo `_headers` procedente de `security/phase-4e-csp-enforcement-proposal`, sin ampliar directivas ni inventar orígenes:

- CSP con `default-src 'self'`, `base-uri 'self'`, `object-src 'none'`, `frame-ancestors 'none'` y `form-action 'self'`.
- Permisos explícitos para los orígenes ya utilizados por Pyodide, Firebase y Google Auth/Drive.
- `worker-src 'self' blob:` y `script-src` con `'wasm-unsafe-eval'` para compatibilidad con Pyodide.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `X-Frame-Options: DENY`.

Commit de incorporación de `_headers`: `2bcb72c3b81d56f88bc9094c7604ec255100f933`.

La política es la misma que se sometió a las nueve validaciones de CSP de la fase 4E, pero esas pruebas previas no equivalen a una validación de este nuevo deployment con el runtime 4I y el rediseño integrados. Es obligatorio repetir la comprobación HTTP y las pruebas funcionales en el nuevo Preview generado por este commit.

### Estado actualizado

- El deployment `16179720` queda identificado como Preview de integración del commit `71a8e92`; no es el deployment posterior con `_headers`.
- El nuevo commit de cabeceras debe generar un Preview posterior. Su SHA y headers efectivos quedan pendientes de comprobar.
- No se ha añadido HSTS ni otras cabeceras no verificadas.
- No se modificaron `main`, `feature/google-auth-progress`, las ramas de origen, la configuración de producción ni Firebase.
- No se autoriza todavía una PR hacia `main`, merge ni despliegue de producción.



## Corrección de compatibilidad CSP para Blockly — 31-12-2026

### Hallazgo y alcance

En la revisión del editor se confirmó que la corrección previa de dimensiones del workspace sigue presente en `css/editor.css`: `#blockly-workspace` conserva `display:block`, `width/height:100%` y `flex:none`. La inicialización de Blockly, el toolbox y el redimensionamiento mediante `Blockly.svgResize()` y `ResizeObserver` también siguen en `js/editor.js`.

La CSP incorporada en la integración mantenía `style-src 'self'` sin una excepción específica para atributos de estilo. Blockly posiciona elementos dinámicos de su toolbox/flyout mediante atributos `style`; por ello, la política podía impedir que el flyout mostrara los bloques aunque las categorías estuvieran visibles. Esta es la causa técnica más probable del síntoma, pero requiere confirmación funcional en el Preview.

### Cambio aplicado

En `_headers` se añadió únicamente:

```text
style-src-attr 'unsafe-inline'
```

Se conserva `style-src 'self'` para hojas y elementos de estilo. No se añadió `'unsafe-inline'` a `script-src`, ni se amplió `script-src`, `connect-src`, `frame-src` o `worker-src`. Tampoco se modificó el sandbox del iframe ni el runtime Python.

Commit: `d8dca042005b8e9640dbe612c1cc62612f1a92a1`.

### Validación pendiente en Preview

1. Confirmar que el deployment corresponde a `integration/pre-main-validation` y contiene el commit anterior o uno posterior.
2. En Network > documento principal > Response Headers, comprobar que la CSP efectiva contiene tanto `style-src 'self'` como `style-src-attr 'unsafe-inline'`.
3. Abrir el editor y seleccionar varias categorías (Variables, Matemáticas, Decisiones y Repeticiones); comprobar que aparecen los bloques en el flyout y que pueden arrastrarse al workspace.
4. Revisar Console: no debe haber violaciones CSP relacionadas con `style-src-attr` al abrir categorías. No deben aparecer nuevas violaciones de scripts.
5. Repetir generación y ejecución Python, incluido `input()`, para descartar regresiones colaterales.

El cambio es una corrección de compatibilidad acotada; no se declara resuelta la incidencia hasta que el propietario confirme las pruebas del Preview. El CI tampoco se considera aprobado para este nuevo HEAD hasta que exista un run exitoso asociado al commit.

No se modificaron `main`, `feature/google-auth-progress`, las ramas originales, configuración de producción ni Firebase. No se realizó merge ni despliegue de producción.


## Ajuste de dimensiones del editor Blockly — 31-12-2026

A partir de la captura del Preview `88c4951`, se identificó que el panel de trabajo ocupaba demasiado alto y empujaba la consola fuera de la vista. Se consolidó una regla final en `css/editor.css`:

- Escritorio: panel Blockly y panel Python de 460 px.
- Tablet: paneles apilados de 440 px.
- Móvil: paneles de 400 px.
- Consola: salida con máximo de 260 px en escritorio y 220 px en móvil.
- El contenedor Blockly conserva dimensiones flexibles reales dentro del panel, y el toolbox/flyout puede desplazarse verticalmente.
- No se cambió `js/editor.js`, el runtime, el sandbox ni la política CSP.

Commit de CSS: `65b9355bb4b7c853166e59677260c3afc8f7968f`.

**Validación pendiente en Preview:** confirmar que el toolbox vuelve a mostrar sus categorías en columna, que cada categoría despliega bloques, que se pueden arrastrar, que se genera Python y que la consola queda visible. Esta modificación corrige la distribución vertical; por sí sola no demuestra la causa del toolbox vacío. Si persiste, se requiere la consola del navegador y la respuesta CSP efectiva para diagnosticar el fallo sin ampliar permisos a ciegas.


## Corrección adicional del editor — 31-12-2026

La validación del usuario confirmó que el panel Blockly seguía creciendo verticalmente y que la categoría Inicio no mostraba bloques. La auditoría diferencial identificó un conflicto de cascada: `css/design-refresh.css` se carga después de `css/editor.css` y redefinía la altura del panel Python (`height:auto`, y alturas específicas en breakpoints), anulando parte del ajuste anterior.

Correcciones aplicadas:

- Se movieron las reglas decisivas de distribución al final de `css/design-refresh.css`, que es la última hoja cargada.
- La columna Blockly ahora tiene altura total controlada: 520 px en escritorio, 500 px en tablet y 460 px en móvil; la barra de acciones queda dentro de esa altura y el panel de bloques ocupa el espacio restante.
- El panel Python se alinea con la columna Blockly (520 px escritorio, 440 px tablet, 400 px móvil).
- El contenedor Blockly usa flex-basis cero, `min-height:0` y recorte interno para impedir que el SVG expanda la página.
- La consola limita el área de salida.
- En `js/editor.js`, la posición del toolbox se fija con `BlocklyLibrary.TOOLBOX_AT_LEFT` de Blockly 10.4.3, con fallback a `"start"`, en vez de depender únicamente de la cadena.

Commits:
- `7d52783f1d263d26ff3e2b678640d9c94f84f88f` — posición izquierda explícita del toolbox.
- `19d310b607b5127de211a64737aef3c26beafa0e` — reglas finales de layout tras la hoja de rediseño.

No se cambió el runtime, sandbox, CSP ni el modelo de seguridad. La corrección debe validarse en el nuevo Preview: toolbox vertical, categoría Inicio con bloque `print`, apertura de categorías, arrastre, generación Python y consola visible. La auditoría estática explica el conflicto de cascada, pero no sustituye la prueba del navegador.


## Corrección de carga de bloques en toolbox — 31-12-2026

La altura del editor quedó validada por el usuario, pero la categoría Inicio continuaba sin mostrar bloques. La auditoría detectó que `buildToolbox()` construía el documento XML con `document.createElement("xml")` y múltiples inserciones mediante `innerHTML +=`. Ese mecanismo utiliza el parser HTML del navegador para construir una estructura que Blockly espera como XML de toolbox.

Se cambió la construcción para acumular el marcado de las categorías y convertirlo mediante `Blockly.utils.xml.textToDom("<xml>…</xml>")`, validando antes que el parser XML de Blockly esté disponible. Se conservan los tipos de bloques, categorías y filtros por tema; no se altera el runtime, CSP, sandbox ni las dimensiones ya validadas.

Commit: `fc69cb0f6d12ed198683b689b62b7497e5a5c747`.

La hipótesis del parser es una causa técnica plausible basada en la implementación encontrada; falta confirmación visual en Preview. Validar Inicio (bloque `text_print` con sombra `text`), el resto de categorías, arrastre y generación Python.


## Corrección de posición del toolbox Blockly — 31-12-2026

La revisión de la API de Blockly confirmó que `toolboxPosition` en las opciones de inyección utiliza los valores de cadena `"start"` y `"end"`. `TOOLBOX_AT_LEFT` es una constante de posición usada por métricas, no el valor que debe pasarse a esta opción. El uso de esa constante numérica podía provocar que el toolbox no se orientara como se esperaba.

Se reemplazó por `toolboxPosition: "start"` manteniendo `horizontalLayout: false`, que coloca las categorías en el lateral izquierdo. No se modificaron las dimensiones ya validadas, la construcción XML del toolbox, CSP ni runtime.

Commit: `29d5e8464dd9247abf51e8edf23d7e16649a1bc0`.

Validación pendiente en Preview: confirmar que Inicio/Datos y las demás categorías aparecen verticalmente y abren sus bloques. Si la orientación se corrige pero los flyouts siguen vacíos, el siguiente paso será capturar los errores de consola y revisar el DOM/estilos efectivos, sin más cambios especulativos.
