# PythonV1 — CSP Enforcement (Fase 4E)

## Estado

**Estado: Enforcement preparado en una rama aislada; pendiente de validación funcional del Preview.**

Rama: `security/phase-4e-csp-enforcement-proposal`

Commit anterior de la rama: `2198d226b4dd533b1721328258dfecb81ebbf355`.

Cambio aplicado en esta fase: se reemplazó únicamente el nombre de la cabecera
`Content-Security-Policy-Report-Only` por `Content-Security-Policy` en
`_headers`. Se conservaron las mismas directivas y las cabeceras adicionales.
No se modificó código de aplicación, Firebase, OAuth, el runtime Python ni el
sandbox del iframe.

No se modificaron `main`, `feature/google-auth-progress`, ni configuración de
la rama de producción. El cambio está destinado exclusivamente al Preview de
esta rama.

## Decisión de embedding

El responsable del proyecto confirmó que PythonV1 **no necesita integrarse
mediante iframe en plataformas externas**. Por ello se conserva:

- `frame-ancestors 'none'` en CSP.
- `X-Frame-Options: DENY`.

Esto bloquea la incrustación externa y reduce el riesgo de clickjacking. No
impide que la propia aplicación cargue su iframe interno de ejecución Python;
`frame-ancestors` regula quién puede incrustar la página, no los frames que
la página incorpora.

## Política aplicada en Preview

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

Cabeceras adicionales:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`

No se añadieron `'unsafe-inline'`, `'unsafe-eval'` ni nuevos orígenes. Se
mantienen `'wasm-unsafe-eval'` y `blob:` por las necesidades observadas de
WebAssembly, Pyodide y workers Blob. El iframe Python conserva
`sandbox="allow-scripts"` sin `allow-same-origin`.

## Evidencia previa

En un Preview anterior, el usuario verificó HTTP 200, la cabecera CSP
Report-Only y las cabeceras de endurecimiento. Tras ejecutar los siete flujos
funcionales, el monitor del documento principal informó cero violaciones.

Esa evidencia es favorable, pero no demuestra ausencia total de violaciones:
el monitor se instaló después de la carga inicial y no garantiza capturar
eventos de documentos iframe independientes, ventanas emergentes u otros
contextos. Tampoco es una prueba de penetración.

## Validación obligatoria del Preview con Enforcement

Primero confirmar en DevTools/Network que la respuesta principal contiene
`Content-Security-Policy` y que no depende únicamente de
`Content-Security-Policy-Report-Only`. Revisar Console desde antes de una
recarga completa.

Ejecutar y registrar:

1. Carga inicial y navegación por la academia.
2. Blockly: carga, toolbox, bloques e interacciones.
3. Ejecución de código Python mediante Pyodide.
4. `input()`, entrada del usuario y consola.
5. Carga y uso de paquetes Python.
6. Inicio de sesión Google con cuenta de prueba, sin compartir credenciales.
7. Sincronización y recuperación del progreso en Drive con datos de prueba.
8. Recarga completa y navegación de retorno.
9. Errores y recuperación: revisar Console y Network, sin usar datos reales.

Revisar también los frames y contextos implicados. Si una función legítima se
bloquea, registrar la directiva y el recurso exacto; corregir solo el permiso
mínimo necesario. No añadir comodines amplios ni directivas inseguras como
solución rápida.

## Criterios de aceptación

- La respuesta Preview aplica CSP en modo Enforcement.
- Los nueve escenarios anteriores completan correctamente.
- No hay bloqueos CSP legítimos sin resolver en los flujos probados.
- Google Auth y Drive funcionan con una cuenta de prueba.
- El iframe de ejecución conserva su aislamiento.
- El sitio no puede ser incrustado desde un origen externo.
- Se documentan URL Preview, commit, cabeceras observadas y resultados de
  navegador.

## Límites y decisión

Esta fase todavía **no está aprobada**: el cambio de cabecera se ha preparado,
pero requiere validación en el Preview generado por Cloudflare y pruebas del
navegador del usuario.

Un resultado satisfactorio valida la política para los escenarios probados;
no equivale a una certificación de seguridad, pentest completo ni garantía
contra todos los ataques.

No se autoriza merge, cambio de rama de producción ni despliegue de producción
como parte de esta fase.
