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
