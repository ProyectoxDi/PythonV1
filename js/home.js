/* ==========================================================
   ACADEMIA PYTHON
   MÓDULO: PANTALLA DE INICIO
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.HOME = {
  _unsubscribeAuth: null,
  _syncStatusHandler: null,

  render: function () {
    const app = document.getElementById("app");
    if (!app) {
      console.error("No se encontró el contenedor principal.");
      return;
    }

    app.innerHTML = `
      <div class="app-container">
        <header class="main-header">
          <div class="header-content">
            <div class="brand">
              <div class="brand-icon">Py</div>
              <div class="brand-name">Academia Python</div>
            </div>
            <div class="header-auth">
              <span id="account-status" aria-live="polite">Puedes practicar sin iniciar sesión.</span>
              <button class="btn btn-secondary google-login-button" id="google-login-button" type="button">
                <svg class="google-logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" transform="translate(0 4)"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.65 5.93c4.47-4.13 7.12-10.2 7.12-17.58z"/>
                  <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19z" transform="translate(0 4)"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.87l-7.65-5.93c-2.13 1.43-4.86 2.27-8.25 2.27-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" transform="translate(0 -4)"/>
                </svg>
                <span class="google-login-label">Continuar con Google</span>
              </button>
              <button class="theme-toggle-button" type="button" data-theme-toggle aria-label="Activar modo oscuro" title="Activar modo oscuro"><span data-theme-icon aria-hidden="true"></span><span data-theme-label>Modo noche</span></button>
              <button class="btn btn-secondary" id="google-logout-button" type="button" hidden>
                Cambiar cuenta
              </button>
            </div>
          </div>
        </header>

        <main class="main-content">
          <section class="home-hero">
            <div class="hero-content">
              <span class="hero-label">TU AVENTURA COMIENZA AQUÍ</span>
              <h1>Aprende a programar <span>con Python</span></h1>
              <p class="hero-description">
                Descubre el mundo de la programación construyendo algoritmos
                mediante bloques y aprendiendo a comprender el código Python.
              </p>
              <div class="hero-actions">
                <button class="btn btn-primary" id="start-button" type="button">
                  Comenzar aprendizaje
                </button>
              </div>
              <p id="sync-status" role="status" aria-live="polite">
                Tu avance se guarda en este dispositivo. Conecta Google para sincronizarlo.
              </p>
            </div>

            <div class="hero-visual">
              <div class="code-card">
                <div class="code-card-header">
                  <div class="code-dots"><span></span><span></span><span></span></div>
                  <span>mi_programa.py</span>
                </div>
                <div class="code-card-body">
                  <p><span class="code-purple">nombre</span> = <span class="code-green">"Estudiante"</span></p>
                  <p><span class="code-blue">print</span>(<span class="code-green">"Hola, "</span> + nombre)</p>
                  <br>
                  <div class="code-result">
                    <span>RESULTADO</span>
                    <strong>Hola, Estudiante</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="home-features" id="features-section">
            <div class="section-heading">
              <span class="section-label">APRENDE HACIENDO</span>
              <h2>Tu camino hacia la programación</h2>
              <p>Aprende paso a paso, practica y desarrolla tu pensamiento computacional.</p>
            </div>
            <div class="features-grid">
              <article class="card feature-card">
                <div class="feature-icon feature-blue">${window.ACADEMIA.ICONS.render("puzzle")}</div>
                <h3>Programa con bloques</h3>
                <p>Construye algoritmos conectando instrucciones visuales.</p>
              </article>
              <article class="card feature-card">
                <div class="feature-icon feature-purple">${window.ACADEMIA.ICONS.render("code")}</div>
                <h3>Descubre Python</h3>
                <p>Observa cómo tus bloques se convierten en código real.</p>
              </article>
              <article class="card feature-card">
                <div class="feature-icon feature-green">${window.ACADEMIA.ICONS.render("trophy")}</div>
                <h3>Supera desafíos</h3>
                <p>Resuelve retos y avanza a tu propio ritmo.</p>
              </article>
            </div>
          </section>
        </main>

        <footer class="main-footer">
          <p>Academia Python · Plataforma educativa</p>
          <p>Versión ${window.ACADEMIA.CONFIG.version}</p>
        </footer>
      </div>
    `;

    const loginButton = document.getElementById("google-login-button");
    const loginLabel = loginButton.querySelector(".google-login-label");
    const logoutButton = document.getElementById("google-logout-button");
    const startButton = document.getElementById("start-button");
    const accountStatus = document.getElementById("account-status");
    const syncStatus = document.getElementById("sync-status");

    function setLoginLabel(value) {
      if (loginLabel) loginLabel.textContent = value;
    }

    function renderAuthState(state) {
      if (!accountStatus || !loginButton || !logoutButton) return;
      if (state.authenticated) {
        accountStatus.textContent = "Cuenta: " + (state.email || "Google");
        setLoginLabel(state.driveAuthorized ? "Google conectado" : "Conectar Google Drive");
        logoutButton.textContent = "Cerrar sesión";
        logoutButton.hidden = false;
      } else {
        accountStatus.textContent = "Conecta tu cuenta para guardar el avance.";
        setLoginLabel("Continuar con Google");
        logoutButton.hidden = true;
      }
    }

    const auth = window.ACADEMIA.AUTH;

    // Evita acumular suscripciones y listeners al volver a la pantalla de inicio.
    if (typeof this._unsubscribeAuth === "function") {
      this._unsubscribeAuth();
      this._unsubscribeAuth = null;
    }
    if (this._syncStatusHandler) {
      document.removeEventListener("pythonapp:sync-status", this._syncStatusHandler);
      this._syncStatusHandler = null;
    }

    if (auth && typeof auth.subscribe === "function") {
      this._unsubscribeAuth = auth.subscribe(renderAuthState);
    }

    this._syncStatusHandler = function (event) {
      if (syncStatus && event.detail) {
        syncStatus.textContent = event.detail.message || "";
      }
    };
    document.addEventListener("pythonapp:sync-status", this._syncStatusHandler);

    loginButton.addEventListener("click", async function () {
      loginButton.disabled = true;
      setLoginLabel("Conectando...");
      try {
        await auth.signIn();
        renderAuthState(auth.getState());
      } catch (error) {
        accountStatus.textContent = error.message || "No fue posible conectar Google.";
        console.error("Error de autenticación o Drive:", error);
      } finally {
        loginButton.disabled = false;
        renderAuthState(auth.getState());
      }
    });

    logoutButton.addEventListener("click", async function () {
      logoutButton.disabled = true;
      try {
        await auth.signOut();
      } catch (error) {
        console.error("No fue posible cerrar la sesión.", error);
      } finally {
        logoutButton.disabled = false;
      }
    });

    startButton.addEventListener("click", function () {
      if (startButton.disabled) return;
      startButton.disabled = true;
      const originalText = startButton.textContent;
      startButton.textContent = "Preparando tu aprendizaje...";
      try {
        // El acceso al catálogo y a los ejercicios es libre.
        // El progreso se conserva localmente y se vincula a Google
        // solo cuando el estudiante decide iniciar sesión.
        window.ACADEMIA.APP.goTopics();
      } catch (error) {
        accountStatus.textContent = error.message ||
          "No fue posible abrir el aprendizaje.";
        console.error("No fue posible iniciar el aprendizaje.", error);
      } finally {
        startButton.disabled = false;
        startButton.textContent = originalText;
      }
    });
  }
};
