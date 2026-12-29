# Fase 4I — Protocolo de validación Google Auth, Drive y ciclo de vida

**Rama objetivo:** `security/phase-4i-runtime-watchdog`  
**Alcance:** validación manual de integración sobre un preview de esta rama.  
**Restricciones:** no usar producción, datos reales de estudiantes ni compartir tokens, códigos OAuth o archivos privados.

## Estado inicial y revisión estática

Se revisaron `js/firebase-config.js`, `js/google-auth.js`, `js/drive-sync.js`, `js/progress.js`, `js/home.js`, `js/academy.js`, `js/app.js`, `js/main.js` e `index.html`.

Observaciones verificables en código:

- Firebase Auth usa persistencia `LOCAL`; el estado de usuario se restaura mediante `onAuthStateChanged`.
- El token de acceso de Drive se mantiene en una variable privada del módulo `google-auth.js` y se pasa a `drive-sync.js`; no se escribe explícitamente en Web Storage.
- El progreso local se almacena bajo `academia-python.progress.v1`; la identidad local usa `academia-python.local-student-id`.
- El archivo Drive esperado es `PythonApp_Progreso.json`, dentro de `PythonAppDataFolder`; se utiliza el scope `drive.file`.
- El archivo exportado elimina código fuente y errores de intentos antes de sincronizar. El importador valida el esquema y reconstruye los datos con una lista blanca.
- `sessionVersion` invalida operaciones Drive cuando cambia la sesión; las respuestas tardías de una cuenta anterior deben rechazarse.
- La implementación fija una expiración local aproximada del token en 50 minutos, pero no implementa renovación silenciosa del token de Drive. Una respuesta HTTP 401 cambia Drive a estado `reauthorize`. Debe probarse el comportamiento al vencer y no debe afirmarse que hay refresh automático.
- El acceso a Google Auth/Drive en esta rama todavía no está validado en navegador. Esta revisión estática no acredita la configuración de OAuth en consola ni la autorización del dominio de preview.

## Preparación segura

1. Utilizar exclusivamente un preview de Cloudflare Pages asociado a esta rama. No utilizar `cursos2027.pages.dev` de producción ni el dominio GitHub Pages.
2. Confirmar que el dominio de preview está autorizado en Firebase Authentication y Google Auth Platform. Si no está autorizado, detener la prueba y no cambiar configuración de producción como atajo.
3. Usar una cuenta Google de prueba, sin datos personales ni información de estudiantes.
4. En DevTools, no copiar ni compartir valores de tokens, cabeceras Authorization, códigos OAuth, cookies o contenido privado de Drive.
5. Anotar únicamente estados, nombres de pruebas, resultados HTTP y mensajes saneados.

## Matriz de pruebas manuales

### A. Inicio de sesión y autorización Drive

1. Abrir el preview en una ventana privada nueva.
2. Confirmar estado inicial: sin cuenta conectada; práctica local disponible.
3. Pulsar **Continuar con Google** y completar el popup con la cuenta de prueba.
4. Confirmar estado de cuenta autenticada y estado de sincronización correcto.
5. Confirmar en Google Drive que existe una carpeta `PythonAppDataFolder` y dentro un archivo `PythonApp_Progreso.json`. No compartir enlace ni contenido del archivo.
6. Confirmar que no se imprimen tokens en consola.

**PASS:** popup finaliza, Firebase reconoce la cuenta, Drive se conecta y el archivo de progreso aparece.  
**FAIL:** popup bloqueado, error de dominio/scope, estado autenticado sin Drive autorizado, error de permisos o archivo no creado.

### B. Guardado y recuperación con datos sintéticos

1. Sincronizar una cuenta de prueba sin datos académicos reales.
2. Abrir un reto de prueba y generar un intento sintético identificable por hora, sin incluir datos personales.
3. Esperar el estado de sincronización.
4. Recargar el preview y confirmar que el estado local permanece.
5. Abrir el preview en otro perfil de navegador o ventana privada, iniciar sesión con la misma cuenta de prueba y comprobar la recuperación desde Drive.
6. Confirmar que los intentos se combinan sin duplicarse y que el progreso remoto no desaparece.

**PASS:** progreso sintético conservado localmente y recuperado desde Drive; no se pierden registros ni se duplican intentos.  
**FAIL:** archivo vacío inesperado, JSON inválido, progreso desaparecido, duplicación o error de sincronización.

### C. Cierre de sesión y aislamiento entre cuentas

1. Cerrar sesión desde la interfaz.
2. Confirmar que la interfaz vuelve al estado no autenticado y Drive queda desconectado.
3. Comprobar en DevTools > Application > Local Storage y Session Storage que no existen claves o valores con tokens OAuth, `access_token` o cabeceras Bearer. Revisar solo nombres y patrones; no copiar valores.
4. Iniciar sesión con una segunda cuenta de prueba, si está disponible.
5. Confirmar que la segunda cuenta no recibe el progreso privado de la primera, salvo el progreso local anónimo que la aplicación vincule deliberadamente en ese navegador.

**PASS:** cierre de sesión invalida las operaciones Drive anteriores; la segunda cuenta queda separada.  
**FAIL:** una petición anterior continúa escribiendo con la sesión cerrada, o se mezcla progreso entre cuentas.

### D. Sesión vencida, errores y red

1. En DevTools > Network, activar Offline y provocar una modificación sintética del progreso.
2. Confirmar que el progreso queda guardado localmente y que la interfaz informa el estado sin conexión.
3. Volver Online y confirmar que se intenta sincronizar.
4. Para el caso de autorización vencida, no manipular ni compartir tokens. Si el token expira naturalmente o Drive devuelve 401, confirmar el estado `reauthorize` y que no se afirma una sincronización exitosa.
5. Pulsar de nuevo **Conectar Google Drive** y comprobar si se recupera el acceso.

**PASS:** offline no elimina progreso local; 401 no se presenta como sincronizado; una nueva autorización recupera Drive.  
**FAIL:** pérdida de progreso local, éxito falso o reintentos infinitos.

### E. Cambio de sesión durante una operación

1. Con cuenta de prueba conectada, iniciar una sincronización.
2. Cerrar sesión inmediatamente o cambiar de cuenta mientras la operación está en curso.
3. Confirmar que la operación anterior se cancela/rechaza y no modifica el archivo de la nueva cuenta.
4. No forzar ni interceptar credenciales.

**PASS:** la invalidación de sesión impide que respuestas tardías sigan operando con la cuenta anterior.  
**FAIL:** una operación de la sesión anterior continúa tras el cambio de identidad.

### F. Navegación y reinicio del runtime

1. Navegar entre Inicio, Temas, Retos y Editor.
2. Volver a Inicio y entrar de nuevo al Editor.
3. Ejecutar un programa corto y confirmar que el watchdog no altera la sesión de Google.
4. Detener manualmente una ejecución y confirmar que Drive sigue conectado.
5. Recargar la página y confirmar que Firebase restaura la identidad, pero que el permiso Drive puede requerir reconexión porque el token no se persiste.
6. Confirmar que no se pierde el progreso local y que la sincronización se recupera después de reconectar.

**PASS:** navegación y destrucción del editor no cierran sesión Firebase ni dañan el progreso; el runtime vuelve a inicializarse.  
**FAIL:** listeners duplicados visibles, UI congelada, pérdida de progreso o desconexión inesperada de Firebase.

## Evidencia que debe registrarse

Para cada caso informar solo:

- Identificador de prueba (A1, A2, B1, etc.).
- PASS / FAIL.
- Mensaje de estado saneado.
- Si aplica, código HTTP (sin cabeceras ni cuerpo privado).
- Si el archivo existe y si la marca temporal cambió (sin compartir su contenido).

No adjuntar HAR, capturas de cabeceras, tokens, cookies, códigos OAuth, correos personales ni JSON de progreso.

## Criterio de cierre

No se declara completa la integración hasta tener resultados del navegador para A–F. Un fallo se corrige primero en esta rama y se repite el caso afectado y la regresión relevante. No hacer merge, despliegue ni cambios en producción como parte de este protocolo.

## Limitaciones conocidas

- La expiración del token se estima localmente; no es una lectura de expiración entregada por Google.
- No existe refresh automático del token de Drive en el código revisado.
- El archivo de progreso de Drive no es una calificación oficial ni un registro inviolable.
- El plan Firebase debe permanecer en Spark. No utilizar Firebase Storage ni habilitar Blaze/facturación.


## Resultado final de validación manual — confirmado por el usuario

El usuario confirmó posteriormente que todas las validaciones de la fase 4I quedaron completadas, incluyendo el ciclo de autenticación Google, autorización de Drive, sincronización/recuperación del progreso y navegación/regresión del editor.

Esta anotación registra la confirmación global del usuario; no atribuye resultados individuales a subpruebas A1–F6 que no se hayan documentado por separado en este archivo. Se mantienen las limitaciones conocidas: el token de Drive no se renueva silenciosamente y puede requerir autorización nuevamente tras recargar o expirar.
