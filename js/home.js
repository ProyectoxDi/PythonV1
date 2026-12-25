/* ==========================================================
   ACADEMIA PYTHON
   MÓDULO: PANTALLA DE INICIO
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.HOME = {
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
              <span id="account-status" aria-live="polite">Conecta tu cuenta para guardar el avance.</span>
              <button class="btn btn-secondary" id="google-login-button" type="button">
                Continuar con Google
              </button>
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
                Tu avance se guardará automáticamente en Google Drive.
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
                <div class="feature-icon feature-blue">🧩</div>
                <h3>Programa con bloques</h3>
                <p>Construye algoritmos conectando instrucciones visuales.</p>
              </article>
              <article class="card feature-card">
                <div class="feature-icon feature-purple">🐍</div>
                <h3>Descubre Python</h3>
                <p>Observa cómo tus bloques se convierten en código real.</p>
              </article>
              <article class="card feature-card">
                <div class="feature-icon feature-green">🚀</div>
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
    const logoutButton = document.getElementById("google-logout-button");
    const startButton = document.getElementById("start-button");
    const accountStatus = document.getElementById("account-status");
    const syncStatus = document.getElementById("sync-status");

    function renderAuthState(state) {
      if (!accountStatus || !loginButton || !logoutButton) return;
      if (state.authenticated) {
        accountStatus.textContent = "Cuenta: " + (state.email || "Google");
        loginButton.textContent = state.driveAuthorized
          ? "Google conectado"
          : "Conectar Google Drive";
        logoutButton.hidden = false;
      } else {
        accountStatus.textContent = "Conecta tu cuenta para guardar el avance.";
        loginButton.textContent = "Continuar con Google";
        logoutButton.hidden = true;
      }
    }

    const auth = window.ACADEMIA.AUTH;
    if (auth && typeof auth.subscribe === "function") {
      auth.subscribe(renderAuthState);
    }

    document.addEventListener("pythonapp:sync-status", function (event) {
      if (syncStatus && event.detail) {
        syncStatus.textContent = event.detail.message || "";
      }
    });

    loginButton.addEventListener("click", async function () {
      loginButton.disabled = true;
      loginButton.textContent = "Conectando...";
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

    startButton.addEventListener("click", async function () {
      startButton.disabled = true;
      try {
        const drive = window.ACADEMIA.DRIVE_SYNC;
        if (!drive || !drive.isConnected()) {
          await auth.signIn();
        }
        window.ACADEMIA.APP.goTopics();
      } catch (error) {
        accountStatus.textContent = error.message ||
          "Conecta tu cuenta Google para guardar el progreso.";
        console.error("No fue posible iniciar el aprendizaje con sincronización.", error);
      } finally {
        startButton.disabled = false;
      }
    });
  }
};
