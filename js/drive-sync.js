/* ==========================================================
   PYTHONV1 - GOOGLE DRIVE PROGRESS SYNC
   Solo crea/lee/actualiza el archivo de progreso de esta app.
   No ofrece importación manual de archivos externos.
   ========================================================== */
window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.DRIVE_SYNC = (function () {
  "use strict";

  const API = "https://www.googleapis.com/drive/v3";
  const UPLOAD = "https://www.googleapis.com/upload/drive/v3";
  const FOLDER_NAME = "PythonAppDataFolder";
  const FILE_NAME = "PythonApp_Progreso.json";
  const MIME_FOLDER = "application/vnd.google-apps.folder";
  const MIME_JSON = "application/json";

  let token = null;
  let sessionVersion = 0;
  let folderId = null;
  let fileId = null;
  let connected = false;
  let syncTimer = null;
  let syncing = false;
  let pendingSync = false;
  let lastLocalUpdatedAt = null;
  let lastRemoteModifiedTime = null;
  let status = "disconnected";
  let statusMessage = "Inicia sesión con Google para sincronizar tu avance.";

  function setStatus(nextStatus, message) {
    status = nextStatus;
    statusMessage = message || "";
    document.dispatchEvent(new CustomEvent("pythonapp:sync-status", {
      detail: { status, message: statusMessage }
    }));
  }

  function isConnected() {
    return connected && Boolean(token && folderId && fileId);
  }

  function assertSession(expectedSession) {
    if (expectedSession !== sessionVersion || !token) {
      throw new Error("La sesión de Google cambió. Se canceló la operación anterior.");
    }
  }

  async function request(url, options, expectedSession = sessionVersion) {
    assertSession(expectedSession);
    const requestToken = token;
    const response = await fetch(url, Object.assign({}, options || {}, {
      headers: Object.assign({
        Authorization: "Bearer " + requestToken
      }, options && options.headers ? options.headers : {})
    }));

    // Una respuesta tardía nunca debe continuar una operación de otra cuenta.
    if (expectedSession !== sessionVersion || requestToken !== token) {
      throw new Error("La sesión de Google cambió durante la petición.");
    }

    if (!response.ok) {
      let detail = "";
      try {
        const body = await response.json();
        detail = body.error && body.error.message ? body.error.message : "";
      } catch (_) {}
      if (response.status === 401 &&
          expectedSession === sessionVersion &&
          requestToken === token) {
        connected = false;
        setStatus("reauthorize", "La autorización de Drive venció. Vuelve a conectar tu cuenta.");
      }
      throw new Error(detail || ("Google Drive respondió con HTTP " + response.status));
    }
    return response;
  }

  async function listFiles(query, session = sessionVersion) {
    const url = API + "/files?q=" + encodeURIComponent(query) +
      "&spaces=drive&pageSize=20&fields=files(id,name,mimeType,modifiedTime,webViewLink)";
    const response = await request(url, undefined, session);
    const data = await response.json();
    assertSession(session);
    return Array.isArray(data.files) ? data.files : [];
  }

  async function createFolder(session = sessionVersion) {
    const response = await request(API + "/files?fields=id,name", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: FOLDER_NAME, mimeType: MIME_FOLDER })
    }, session);
    const result = await response.json();
    assertSession(session);
    return result;
  }

  async function createProgressFile(session = sessionVersion) {
    const response = await request(API + "/files?fields=id,name,modifiedTime,webViewLink", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: FILE_NAME,
        mimeType: MIME_JSON,
        parents: [folderId],
        description: "Progreso académico de PythonV1. Archivo de datos administrado automáticamente."
      })
    }, session);
    const result = await response.json();
    assertSession(session);
    return result;
  }

  async function uploadContent(content, create, session = sessionVersion) {
    const url = UPLOAD + "/files/" + encodeURIComponent(fileId) + "?uploadType=media";
    const response = await request(url, {
      method: "PATCH",
      headers: { "Content-Type": MIME_JSON },
      body: content
    }, session);
    const result = await response.json();
    assertSession(session);
    return result;
  }

  async function downloadContent(session = sessionVersion) {
    const metadata = await getFileMetadata(session);
    assertSession(session);
    const size = Number(metadata.size || 0);
    if (size > 2 * 1024 * 1024) {
      throw new Error("El archivo de progreso supera el límite de 2 MB y no se descargará.");
    }
    const response = await request(API + "/files/" + encodeURIComponent(fileId) + "?alt=media", undefined, session);
    const content = await response.text();
    assertSession(session);
    return content;
  }

  async function getFileMetadata(session = sessionVersion) {
    const response = await request(API + "/files/" + encodeURIComponent(fileId) +
      "?fields=id,name,modifiedTime,webViewLink,mimeType,size", undefined, session);
    const metadata = await response.json();
    assertSession(session);
    return metadata;
  }

  async function ensureDriveStructure(session = sessionVersion) {
    assertSession(session);
    const folders = await listFiles(
      "name = '" + FOLDER_NAME + "' and mimeType = '" + MIME_FOLDER + "' and trashed = false",
      session
    );
    assertSession(session);
    const folder = folders.find(item => item.mimeType === MIME_FOLDER) || await createFolder(session);
    assertSession(session);
    folderId = folder.id;

    const files = await listFiles(
      "name = '" + FILE_NAME + "' and '" + folderId + "' in parents and trashed = false",
      session
    );
    assertSession(session);
    const file = files.find(item => item.mimeType === MIME_JSON) || await createProgressFile(session);
    assertSession(session);
    fileId = file.id;
    lastRemoteModifiedTime = file.modifiedTime || null;
  }

  function getLocalProgress() {
    const progress = window.ACADEMIA.PROGRESS;
    if (!progress || typeof progress.exportCurrentStudent !== "function") {
      throw new Error("El módulo de progreso no está disponible.");
    }
    return progress.exportCurrentStudent();
  }

  function importRemoteProgress(raw) {
    if (typeof raw !== "string" || raw.length > 2 * 1024 * 1024) {
      throw new Error("El archivo remoto supera el tamaño permitido.");
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (_) {
      throw new Error("El archivo de progreso de Drive no contiene JSON válido.");
    }

    const progress = window.ACADEMIA.PROGRESS;
    if (!progress || typeof progress.validateStudentPayload !== "function" ||
        typeof progress.importCurrentStudent !== "function") {
      throw new Error("No está disponible el validador de progreso.");
    }

    progress.validateStudentPayload(parsed);
    return parsed;
  }

  function applyRemoteProgress(payload) {
    const progress = window.ACADEMIA.PROGRESS;
    if (!progress || typeof progress.importCurrentStudent !== "function" ||
        progress.importCurrentStudent(payload) !== true) {
      throw new Error("El progreso remoto se recibió, pero no pudo guardarse en este dispositivo.");
    }
  }

  async function connect(accessToken) {
    const session = ++sessionVersion;
    token = accessToken;
    connected = false;
    folderId = null;
    fileId = null;
    syncing = false;
    pendingSync = false;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = null;
    setStatus("connecting", "Conectando con Google Drive...");

    try {
      await ensureDriveStructure(session);
      assertSession(session);
      const progress = window.ACADEMIA.PROGRESS;

      // Antes de cambiar al espacio autenticado, asociamos el avance
      // anónimo de este navegador al UID de Google sin eliminar la copia local.
      if (progress && typeof progress.adoptLocalProgressForAuthenticatedStudent === "function") {
        if (progress.adoptLocalProgressForAuthenticatedStudent() !== true) {
          throw new Error("No se pudo vincular el progreso local con la cuenta Google.");
        }
      }

      assertSession(session);
      const rawRemote = await downloadContent(session);
      assertSession(session);
      let remote = null;

      if (rawRemote && rawRemote.trim()) {
        remote = importRemoteProgress(rawRemote);
      }

      if (remote) {
        // Combina intentos locales y remotos para evitar que iniciar sesión
        // en otro dispositivo borre avances hechos sin conexión o antes del login.
        if (!progress || typeof progress.mergeCurrentStudent !== "function" ||
            progress.mergeCurrentStudent(remote) !== true) {
          throw new Error("No se pudo combinar el progreso local con el de Google Drive.");
        }
      }

      const mergedLocal = getLocalProgress();
      // La copia combinada pasa a ser la versión canónica de esta cuenta.
      await uploadContent(JSON.stringify(mergedLocal), false, session);
      assertSession(session);

      const metadata = await getFileMetadata(session);
      assertSession(session);
      lastRemoteModifiedTime = metadata.modifiedTime || lastRemoteModifiedTime;
      lastLocalUpdatedAt = window.ACADEMIA.PROGRESS.exportCurrentStudent().student.updatedAt;
      connected = true;
      setStatus("synced", "Tu avance está sincronizado con Google Drive.");
      return true;
    } catch (error) {
      if (session === sessionVersion) {
        connected = false;
        setStatus("error", error.message || "No fue posible sincronizar el progreso.");
      }
      throw error;
    }
  }

  function scheduleSync() {
    if (!isConnected()) return;

    // Si ya existe una petición en curso, registramos que hay trabajo
    // pendiente. No descartamos silenciosamente la nueva modificación.
    if (syncing) {
      pendingSync = true;
      return;
    }

    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncTimer = null;
      syncNow().catch(error => {
        console.warn("No se pudo sincronizar el progreso con Drive.", error);
      });
    }, 3000);
  }

  async function syncNow() {
    if (!isConnected()) return false;
    if (syncing) {
      pendingSync = true;
      return false;
    }

    const session = sessionVersion;
    syncing = true;
    pendingSync = false;
    setStatus("saving", "Guardando tu avance en Google Drive...");

    let conflictDetected = false;
    let uploadedUpdatedAt = null;

    try {
      // Se conserva la versión exacta enviada. No debemos marcar como
      // sincronizados cambios locales que ocurran durante la petición.
      const local = getLocalProgress();
      const localSnapshotUpdatedAt = local.student.updatedAt;
      const metadata = await getFileMetadata(session);
      assertSession(session);
      const remoteChanged = Boolean(
        lastRemoteModifiedTime &&
        metadata.modifiedTime &&
        metadata.modifiedTime !== lastRemoteModifiedTime
      );
      const localChanged = Boolean(
        lastLocalUpdatedAt &&
        localSnapshotUpdatedAt !== lastLocalUpdatedAt
      );

      if (remoteChanged && localChanged) {
        conflictDetected = true;
        setStatus("conflict", "Hay cambios recientes desde otro dispositivo. Se conservó la copia local para evitar sobrescribir datos.");
        return false;
      }

      if (remoteChanged && !localChanged) {
        const remoteRaw = await downloadContent(session);
        assertSession(session);
        const remote = importRemoteProgress(remoteRaw);
        const progress = window.ACADEMIA.PROGRESS;
        if (!progress || typeof progress.mergeCurrentStudent !== "function" ||
            progress.mergeCurrentStudent(remote) !== true) {
          throw new Error("No se pudo combinar el progreso actualizado de Google Drive.");
        }
      } else if (localChanged) {
        await uploadContent(JSON.stringify(local), false, session);
        assertSession(session);
        uploadedUpdatedAt = localSnapshotUpdatedAt;
      }

      const refreshed = await getFileMetadata(session);
      assertSession(session);
      lastRemoteModifiedTime = refreshed.modifiedTime || lastRemoteModifiedTime;

      const currentLocalUpdatedAt = window.ACADEMIA.PROGRESS
        .exportCurrentStudent().student.updatedAt;

      // Si se subió una instantánea, el punto de sincronización es esa
      // instantánea, no una versión local posterior que aún no se subió.
      lastLocalUpdatedAt = uploadedUpdatedAt || currentLocalUpdatedAt;

      if (uploadedUpdatedAt && currentLocalUpdatedAt !== uploadedUpdatedAt) {
        pendingSync = true;
      }

      setStatus("synced", pendingSync
        ? "Se guardó una versión. Hay cambios nuevos pendientes de sincronización."
        : "Tu avance está sincronizado con Google Drive.");
      return !pendingSync;
    } catch (error) {
      if (session === sessionVersion) {
        setStatus("error", error.message || "No fue posible guardar el progreso.");
      }
      throw error;
    } finally {
      if (session === sessionVersion) syncing = false;

      // Reintenta solo cuando hay una modificación nueva real. Un conflicto
      // remoto requiere intervención y no debe producir un bucle de reintentos.
      if (pendingSync && !conflictDetected && isConnected()) {
        pendingSync = false;
        scheduleSync();
      }
    }
  }

  function disconnect() {
    sessionVersion++;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = null;
    token = null;
    folderId = null;
    fileId = null;
    connected = false;
    syncing = false;
    pendingSync = false;
    lastLocalUpdatedAt = null;
    lastRemoteModifiedTime = null;
    setStatus("disconnected", "Inicia sesión con Google para sincronizar tu avance.");
  }

  function getStatus() {
    return { status, message: statusMessage, connected };
  }

  window.addEventListener("offline", function () {
    if (isConnected()) {
      setStatus("offline", "Sin conexión. Tu avance permanece guardado localmente.");
    }
  });

  window.addEventListener("online", function () {
    if (isConnected()) {
      setStatus("saving", "Conexión recuperada. Sincronizando tu avance...");
      scheduleSync();
    }
  });

  return {
    connect,
    disconnect,
    scheduleSync,
    syncNow,
    isConnected,
    getStatus
  };
})();
