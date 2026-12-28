# Fase 4I — Regresión posterior a la validación del editor

## Estado de partida

El usuario confirmó en Preview que el editor quedó correcto: categorías y grupos visibles, bloques disponibles, arrastre, generación de Python, márgenes y alineación. La incidencia visual de Blockly se considera cerrada en el alcance probado.

La integración ampliada del runtime tiene siete escenarios aprobados por resultados aportados por el usuario:
1. Blockly → Python → Pyodide.
2. Importación de NumPy.
3. input() manual.
4. Detención manual.
5. Límite de salida.
6. Rechazo de concurrencia.
7. Ejecución normal.

## Revisión estática de autenticación, Drive y navegación

Archivos revisados en la rama `security/phase-4i-runtime-watchdog`:
- `index.html`
- `js/google-auth.js`
- `js/drive-sync.js`
- `js/progress.js`
- `js/app.js`
- `js/main.js`

Hallazgos estáticos:
- Firebase Authentication usa persistencia LOCAL para mantener la sesión de identidad.
- El token OAuth de Google Drive se conserva en variables privadas del módulo, en memoria; no se escribe en localStorage ni sessionStorage.
- El alcance solicitado es `drive.file`.
- Drive administra el archivo `PythonApp_Progreso.json` dentro de `PythonAppDataFolder`; no se incorpora Firebase Storage.
- Las operaciones Drive comprueban el identificador de sesión antes y después de las peticiones para impedir que respuestas tardías de una sesión anterior se apliquen a otra.
- El progreso local se escribe antes de programar la sincronización remota.
- El archivo remoto se valida como JSON y mediante el validador de progreso antes de importarlo.
- La sincronización detecta cambios simultáneos local/remoto y evita sobrescribir silenciosamente cuando identifica conflicto.
- La navegación dispone de una rutina para disponer la sesión del editor al abandonar o cambiar de reto.
- La persistencia de identidad Firebase no implica persistencia del token Drive. Tras recargar, puede ser necesario volver a autorizar Drive; esto es coherente con mantener el token OAuth solo en memoria.

Estos puntos son revisión de código, no prueba de operación en vivo ni certificación de Google OAuth/Drive.

## Pruebas manuales requeridas en Preview

Usar exclusivamente una cuenta de prueba y datos académicos ficticios. No compartir tokens, códigos OAuth ni datos personales.

| ID | Prueba | Resultado esperado |
|---|---|---|
| AUTH-01 | Abrir la aplicación sin iniciar sesión | La academia carga y permite trabajar en modo local. |
| AUTH-02 | Completar inicio de sesión Google | Se obtiene identidad y autorización Drive; el estado indica conexión. |
| DRIVE-01 | Primera conexión sin archivo previo | Se crea o localiza la carpeta y el archivo de progreso de la aplicación. |
| DRIVE-02 | Registrar un intento ficticio y esperar la sincronización | El estado pasa a sincronizado y el archivo remoto se actualiza. |
| DRIVE-03 | Recargar la página | La sesión Firebase puede restaurarse; Drive solicita nueva autorización si el token en memoria ya no existe. |
| DRIVE-04 | Volver a autorizar Drive | Se recupera el progreso remoto sin perder el progreso local. |
| AUTH-03 | Cerrar sesión | Drive se desconecta, el token deja de estar disponible y el progreso local permanece. |
| NAV-01 | Abrir un reto, volver al catálogo y abrir otro | No quedan overlays, entradas pendientes ni mensajes de una sesión anterior. |
| NAV-02 | Cambiar rápidamente entre retos durante la inicialización | El workspace anterior se dispone y no sustituye el nuevo. |
| NAV-03 | Volver al inicio desde un reto | El editor se dispone y la navegación permanece operativa. |

## Criterios de aceptación

- Todos los casos deben finalizar sin errores inesperados en consola.
- No se debe observar pérdida de progreso local o remoto.
- El cierre de sesión debe invalidar la sesión Drive activa.
- Una respuesta tardía de una sesión anterior no debe modificar el estado de la sesión nueva.
- La recarga no debe exponer ni persistir el token OAuth Drive.
- La navegación no debe dejar instancias Blockly/runtime activas.

## Límites y salvaguardas

- No usar estudiantes reales ni credenciales compartidas.
- No probar borrado de archivos o datos de Drive.
- No cambiar reglas de Firestore.
- No habilitar Firebase Storage, Blaze, facturación ni servicios de pago.
- No modificar `main`, la rama funcional ni producción.
- No declarar aprobada la integración Google Auth/Drive hasta recibir los resultados del Preview.
