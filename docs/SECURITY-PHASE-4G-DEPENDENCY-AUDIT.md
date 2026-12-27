# Fase 4G — Auditoría de dependencias y cadena de suministro

**Rama:** `security/phase-4g-4h-audit`  
**Base:** `42484bc8fe9b9362a33fdbf516e105fff0e26bbb` (`feature/google-auth-progress`)  
**Alcance:** revisión estática de los archivos de carga y dependencias visibles. No es un análisis de CVE exhaustivo ni una verificación criptográfica de artefactos.

## Hallazgos

1. **Blockly está autoalojado** en `vendor/blockly/`. `index.html` comenta versión 10.4.3, pero no se encontró `package.json`, lockfile ni archivo LICENSE en la carpeta inspeccionada. La versión exacta y la licencia del artefacto distribuido quedan pendientes de confirmación mediante el origen oficial o metadatos del bundle.
2. **Firebase compat se carga desde CDN** con versión explícita `10.14.1` (`firebase-app-compat.js` y `firebase-auth-compat.js`). La versión está fijada, pero las etiquetas script no muestran `integrity`/SRI.
3. **Pyodide se carga desde CDN** con ruta versionada `https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`. La versión está fijada en el código. La carga dinámica de `pyodide.js` tampoco usa SRI.
4. **No se encontró manifiesto ni lockfile** (`package.json`, npm/yarn/pnpm lockfiles) en las rutas de raíz comprobadas. Por tanto, no hay inventario reproducible de dependencias declarado en el repositorio.
5. El runtime invoca `loadPackagesFromImports(code)`. Los paquetes importados pueden provocar cargas desde el repositorio de paquetes de Pyodide. El comportamiento está sujeto al índice de paquetes de esa versión; no se verificó aquí el inventario completo ni la integridad de cada paquete.

## Riesgo y prioridad

- **Medio:** dependencia de CDN para Firebase y Pyodide, sin SRI visible. La fijación de versión reduce el riesgo de cambios flotantes, pero no autentica criptográficamente el contenido recibido.
- **Medio:** falta de manifiesto/lockfile y de evidencia local de licencia/procedencia de Blockly.
- **Pendiente:** escaneo de vulnerabilidades por versión, revisión de licencias de Pyodide y paquetes distribuidos, y comprobación de hashes contra artefactos oficiales.

## Recomendaciones

- Registrar versiones exactas, origen oficial, licencia y SHA-256 de los artefactos autoalojados.
- Añadir un inventario de dependencias y un procedimiento reproducible de actualización.
- Evaluar SRI para los scripts CDN cuando sea compatible con la distribución y el mecanismo de carga; no introducir hashes inventados.
- Mantener versiones fijadas y actualizar solo mediante cambios revisados.
- No activar servicios de pago ni introducir dependencias que requieran Firebase Blaze.

## Estado

**No aprobada todavía.** Es una revisión estática parcial. No se modificó código de ejecución ni se realizó escaneo automatizado de CVE/licencias.
