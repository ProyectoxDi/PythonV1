# PythonV1 — Fase 4E: auditoría de CSP y cabeceras HTTP

## Estado
En curso. No se ha desplegado ni modificado ningún hosting. La auditoría se limita a la rama `security/phase-4d-xss-hardening`.

## Revisión estática
- `index.html` no contiene una CSP mediante `meta`.
- No se encontró `_headers`, `wrangler.toml` ni `_redirects` en la raíz de esta rama.
- Dependencias observadas: Firebase SDK en `www.gstatic.com`; Google Drive API en `www.googleapis.com`; Pyodide en `cdn.jsdelivr.net`; Blockly local.
- El runtime usa Blob URLs para el Worker y un iframe sandboxed. No añadir `allow-same-origin` ni relajar el sandbox.
- `js/editor.js` contiene varios sinks `innerHTML`; deben seguir siendo alimentados solo por plantillas estáticas o valores escapados. No introducir `unsafe-eval`/inline allowances en CSP por conveniencia sin evidencia.

## Limitación de inspección remota
No fue posible resolver los dominios de hosting desde el entorno de auditoría. Por tanto, no se afirma que las cabeceras actuales estén presentes o ausentes en las respuestas HTTP reales.

## Captura de evidencia en cada hosting
Abrir DevTools > Console en la pestaña de la aplicación real y ejecutar el siguiente bloque. Repetir en:
- https://cursos2027.pages.dev/
- https://proyectoxdi.github.io/PythonV1/

```js
(async () => {
  const wanted = [
    "content-security-policy",
    "content-security-policy-report-only",
    "strict-transport-security",
    "x-content-type-options",
    "x-frame-options",
    "referrer-policy",
    "permissions-policy",
    "cross-origin-opener-policy",
    "cross-origin-embedder-policy",
    "cross-origin-resource-policy"
  ];
  const response = await fetch(location.href, { method: "GET", cache: "no-store", credentials: "same-origin" });
  const headers = {};
  for (const name of wanted) headers[name] = response.headers.get(name);
  const resources = performance.getEntriesByType("resource").map(entry => {
    try {
      const url = new URL(entry.name);
      return { origin: url.origin, initiatorType: entry.initiatorType };
    } catch { return { origin: "unparseable", initiatorType: entry.initiatorType }; }
  });
  const uniqueResources = [...new Map(resources.map(item => [item.origin + "|" + item.initiatorType, item])).values()];
  const result = {
    page: location.href,
    status: response.status,
    finalURL: response.url,
    headers,
    resourceOrigins: uniqueResources,
    note: "La lista de recursos refleja recursos observados desde que la página cargó; no es una lista exhaustiva de todos los recursos posibles."
  };
  console.log("PYTHONV1_PHASE_4E_AUDIT", JSON.stringify(result, null, 2));
  return result;
})();
```

Nota: ejecutar GET vuelve a solicitar la página; no modifica datos ni inicia sesión. No copiar tokens, cookies ni cabeceras de autorización. Compartir solo el objeto `PYTHONV1_PHASE_4E_AUDIT`.

## Observación de violaciones CSP
Si ya existe CSP, abrir DevTools antes de recargar y ejecutar:
```js
window.__p4eCsp = [];
window.addEventListener("securitypolicyviolation", event => {
  const item = {
    effectiveDirective: event.effectiveDirective,
    violatedDirective: event.violatedDirective,
    blockedURI: event.blockedURI,
    disposition: event.disposition,
    sourceFile: event.sourceFile,
    lineNumber: event.lineNumber
  };
  window.__p4eCsp.push(item);
  console.warn("PYTHONV1_CSP_VIOLATION", item);
});
```
Con el listener instalado, probar navegación, editor, ejecución Python y sincronización solo con cuenta de prueba; consultar `window.__p4eCsp`. El listener no sobrevive a una recarga, por lo que no captura las violaciones ocurridas durante la carga inicial. Para esas violaciones, revisar DevTools → Console y Network después de recargar, o configurar un endpoint de informes controlado en una fase posterior. No publicar valores sensibles.

## Política de cambios
No aplicar una CSP de enforcement hasta conocer los orígenes legítimos y las necesidades reales de scripts, estilos, workers, frames, WASM y conexiones. `Content-Security-Policy-Report-Only` se entrega mediante cabecera HTTP, no mediante `meta`. La política de informe no debe confundirse con protección activa.


## Evidencia de hosting aportada por el usuario

Ambos sitios respondieron HTTP 200. En Cloudflare Pages se observaron `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`; no se observaron CSP, CSP Report-Only ni HSTS. En GitHub Pages se observó HSTS (`max-age=31556952`); no se observaron CSP, CSP Report-Only, `X-Content-Type-Options` ni `Referrer-Policy`. La captura de recursos observó el dominio propio y `www.gstatic.com`; no es exhaustiva. Estas conclusiones se limitan a las respuestas y momento de captura compartidos.

## Candidato Cloudflare Pages (solo Report-Only)

Se añadió `/_headers` en esta rama de seguridad, no en `main` ni en la rama funcional. La política CSP está en modo `Content-Security-Policy-Report-Only`: no bloquea recursos; permite observar posibles incompatibilidades en la consola. Incluye orígenes identificados estáticamente para Firebase, Google APIs y Pyodide, además de `blob:` y `wasm-unsafe-eval` requeridos por el diseño runtime. Se omite deliberadamente `unsafe-inline` para que la prueba revele scripts/estilos inline que requieran tratamiento; el bootstrap inline de `srcdoc` y los estilos dinámicos de Blockly pueden generar avisos esperados. No se configura endpoint de reportes; la evidencia inicial se recogerá desde DevTools.

El archivo también propone `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`. Antes de adoptar X-Frame-Options DENY hay que confirmar que la aplicación no necesita ser embebida legítimamente. No se añade HSTS en este candidato hasta validar la política del dominio y subdominios.

**No desplegar este candidato en producción todavía.** Primero hay que probarlo en un Preview de Cloudflare Pages asociado a esta rama, si está habilitado, y revisar la consola durante carga inicial, autenticación Google, editor Blockly, ejecución Pyodide, input() y sincronización Drive con una cuenta de prueba. Si no hay Preview aislado, mantener el archivo como propuesta y no cambiar producción.

GitHub Pages no permite establecer estas cabeceras HTTP mediante un archivo `_headers`. No se añadirá una CSP mediante `meta` como sustituto: tiene limitaciones y no ofrece CSP Report-Only ni directivas como `frame-ancestors`. La configuración HSTS observada en GitHub Pages se conserva como evidencia del hosting, sin asumir control sobre ella.
