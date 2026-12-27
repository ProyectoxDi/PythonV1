# PythonV1 — Fase 4D: auditoría XSS e inyección HTML

## Alcance
Revisión estática de la rama `feature/google-auth-progress` y endurecimiento aislado en `security/phase-4d-xss-hardening`. No se modificó `main`, no se desplegó y no se utilizaron cuentas ni datos de estudiantes.

## Hallazgos verificados
- `js/academy.js`: los campos dinámicos del catálogo, temas, niveles y tarjetas de retos insertados en plantillas HTML pasan por `escapeHTML`.
- `js/editor.js`: enunciado y texto de salida usan `textContent`; instrucciones y pistas pasan por `escapeHTML`.
- Los bloques añadidos a la caja de herramientas y los placeholders de consola revisados son plantillas estáticas.
- `js/editor.js`: la clase CSS de cada línea de consola se construía concatenando el tipo recibido. Aunque `className` no interpreta el valor como HTML, se endureció con una lista permitida de ocho tipos visuales y fallback a `stdout`.
- `js/python-runtime.js`: el receptor del canal comprueba `executionId`; el canal se establece únicamente si el mensaje procede de `window.parent`, tiene el tipo esperado, el mismo `executionId` y transfiere exactamente un puerto. El origen no se valida porque el iframe deliberadamente tiene origen opaco y el padre usa `postMessage` con target `*`; la comprobación de `event.source`, el nonce/ID de ejecución y el puerto transferido son los controles relevantes en este diseño.

## Endurecimiento aplicado
En `js/editor.js`, `appendConsoleMessage` ahora limita el tipo de clase a:
`stdout`, `stderr`, `error`, `system`, `success`, `warning`, `prompt`, `input`.
El contenido del mensaje sigue insertándose exclusivamente con `textContent`.

## Laboratorio manual
`experiments/xss-output-sink-audit.html` prueba en el navegador:
- cadenas con etiquetas HTML y atributos de evento;
- que la consola simulada las represente como texto;
- que el escape HTML impida crear nodos `img`, `svg` o `script`;
- que un tipo de salida desconocido no se convierta en clase arbitraria.

URL de ejecución: https://raw.githack.com/ProyectoxDi/PythonV1/986cfbcdc2699501cfb6dfd04d51647d397880d4/experiments/xss-output-sink-audit.html

## Estado y límites
- Revisión estática: completada para los principales sinks de renderizado identificados.
- Endurecimiento: aplicado solo en la rama experimental.
- Prueba del navegador: pendiente de ejecución por el usuario; no se afirma que el laboratorio haya sido ejecutado aquí.
- No es una prueba de penetración completa ni una certificación de ausencia de XSS.
- No se han auditado exhaustivamente dependencias de terceros, CSP/headers del hosting, ni todos los posibles vectores de inyección indirecta a través de futuras modificaciones del banco de retos.
