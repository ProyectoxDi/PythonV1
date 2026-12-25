/* ==========================================================
   PYTHONV1 - AUTENTICACIÓN GOOGLE / FIREBASE
   El token OAuth de Drive vive solo en memoria.
   ========================================================== */
window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.AUTH = (function () {
  "use strict";

  const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
  let auth = null;
  let currentUser = null;
  let activeUid = null;
  let accessToken = null;
  let tokenExpiresAt = 0;
  let initialized = false;
  let persistenceReady = Promise.resolve();
  let signInInProgress = false;
  const listeners = new Set();

  function notify() {
    listeners.forEach(callback => {
      try { callback(getState()); }
      catch (error) { console.warn("Error al actualizar el estado de acceso.", error); }
    });
  }

  function getState() {
    return {
      initialized,
      authenticated: Boolean(currentUser),
      email: currentUser && currentUser.email ? currentUser.email : null,
      displayName: currentUser && currentUser.displayName ? currentUser.displayName : null,
      driveAuthorized: Boolean(accessToken && Date.now() < tokenExpiresAt)
    };
  }

  function initialize() {
    if (initialized) return true;

    if (!window.firebase || !window.ACADEMIA.FIREBASE_CONFIG) {
      console.error("Firebase no está disponible. Comprueba los SDK y la configuración.");
      return false;
    }

    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(window.ACADEMIA.FIREBASE_CONFIG);
      }

      auth = firebase.auth();
      persistenceReady = auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

      auth.onAuthStateChanged(user => {
        const nextUid = user && user.uid ? user.uid : null;
        if (nextUid !== activeUid) {
          activeUid = nextUid;
          accessToken = null;
          tokenExpiresAt = 0;
          const drive = window.ACADEMIA.DRIVE_SYNC;
          if (drive && typeof drive.disconnect === "function") drive.disconnect();
        }
        currentUser = user || null;
        notify();
      });

      initialized = true;
      return true;
    } catch (error) {
      console.error("No fue posible inicializar Firebase Authentication.", error);
      return false;
    }
  }

  function getUid() {
    return currentUser && currentUser.uid ? currentUser.uid : null;
  }

  function subscribe(callback) {
    if (typeof callback !== "function") return function () {};
    listeners.add(callback);
    callback(getState());
    return function () { listeners.delete(callback); };
  }

  async function signIn() {
    if (signInInProgress) {
      throw new Error("Ya hay una conexión con Google en curso. Espera un momento.");
    }
    if (!initialize() || !auth) {
      throw new Error("El servicio de inicio de sesión no está disponible.");
    }

    signInInProgress = true;
    try {
      await persistenceReady;

      const provider = new firebase.auth.GoogleAuthProvider();
      provider.addScope(DRIVE_SCOPE);

      /*
       * Usamos signInWithPopup también cuando ya existe una sesión Firebase.
       * reauthenticateWithPopup está pensado para revalidar la identidad y
       * puede no devolver el OAuth access token del nuevo scope solicitado.
       * signInWithPopup devuelve la credencial OAuth necesaria para Drive.
       */
      const result = await auth.signInWithPopup(provider);
      const credential = firebase.auth.GoogleAuthProvider.credentialFromResult(result) ||
        result.credential || null;

      if (!credential || !credential.accessToken) {
        accessToken = null;
        tokenExpiresAt = 0;
        throw new Error(
          "Google inició sesión, pero no entregó el permiso de Drive. " +
          "Comprueba que drive.file esté agregado en Google Auth Platform > Data Access."
        );
      }

      currentUser = result.user || auth.currentUser;
      activeUid = currentUser && currentUser.uid ? currentUser.uid : null;
      accessToken = credential.accessToken;
      tokenExpiresAt = Date.now() + (50 * 60 * 1000);

      const drive = window.ACADEMIA.DRIVE_SYNC;
      if (!drive || typeof drive.connect !== "function") {
        accessToken = null;
        tokenExpiresAt = 0;
        throw new Error("El módulo de sincronización con Google Drive no está disponible.");
      }

      try {
        await drive.connect(accessToken);
      } catch (driveError) {
        accessToken = null;
        tokenExpiresAt = 0;
        throw driveError;
      }

      notify();
      return getState();
    } finally {
      signInInProgress = false;
    }
  }

  async function signOut() {
    if (!auth) return;
    const drive = window.ACADEMIA.DRIVE_SYNC;
    if (drive && typeof drive.disconnect === "function") drive.disconnect();
    accessToken = null;
    tokenExpiresAt = 0;
    await auth.signOut();
    currentUser = null;
    activeUid = null;
    notify();
  }

  function getAccessToken() {
    if (!accessToken || Date.now() >= tokenExpiresAt) return null;
    return accessToken;
  }

  return {
    initialize,
    signIn,
    signOut,
    getUid,
    getState,
    subscribe,
    getAccessToken
  };
})();
