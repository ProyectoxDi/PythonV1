
/* ==========================================================
   ACADEMIA PYTHON
   MÓDULO ACADÉMICO
   CATÁLOGO - NIVELES - RETOS - PRESENTACIÓN
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.ACADEMY = {
  _headerAuthUnsubscribe: null,


  /* ========================================================
     CONFIGURACIÓN DE NIVELES
     ======================================================== */

  levels: [
    {
      id: 1,
      name: "Explorador",
      description: "Reconoce y comprende las instrucciones.",
      detail: "Primeros pasos con orientación.",
      icon: "leaf",
      challenges: "01 - 02"
    },
    {
      id: 2,
      name: "Constructor",
      description: "Construye programas con ayuda.",
      detail: "Practica y conecta instrucciones.",
      icon: "package",
      challenges: "03 - 04"
    },
    {
      id: 3,
      name: "Programador",
      description: "Aplica lo que has aprendido.",
      detail: "Resuelve actividades de manera independiente.",
      icon: "laptop",
      challenges: "05 - 06"
    },
    {
      id: 4,
      name: "Resolutor",
      description: "Resuelve problemas utilizando algoritmos.",
      detail: "Analiza y encuentra soluciones.",
      icon: "brain",
      challenges: "07 - 08"
    },
    {
      id: 5,
      name: "Experto",
      description: "Integra tus conocimientos.",
      detail: "Demuestra lo que puedes crear.",
      icon: "trophy",
      challenges: "09 - 10"
    }
  ],


  /* ========================================================
     UTILIDADES DE PRESENTACIÓN
     ======================================================== */

  escapeHTML: function (value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };

      return entities[character];

    });

  },


  renderTextList: function (items, tagName) {

    if (!Array.isArray(items) || items.length === 0) {
      return "";
    }

    const tag = tagName === "ol" ? "ol" : "ul";

    return `
      <${tag}>
        ${items.map(item => `
          <li>${this.escapeHTML(item)}</li>
        `).join("")}
      </${tag}>
    `;

  },


  getChallengeManager: function () {

    const manager = window.ACADEMIA.CHALLENGE_MANAGER;

    if (
      !manager ||
      typeof manager.getChallenge !== "function" ||
      typeof manager.getChallengesByLevel !== "function"
    ) {
      console.error(
        "Academia Python: CHALLENGE_MANAGER no está disponible."
      );

      return null;
    }

    return manager;

  },


  /* ========================================================
     CATÁLOGO DE TEMAS
     ======================================================== */

  renderTopics: function () {

    const app = document.getElementById("app");
    const topics = window.ACADEMIA.TOPICS;

    if (!app) {
      console.error(
        "Academia Python: no se encontró el contenedor #app."
      );
      return;
    }

    if (!Array.isArray(topics)) {
      console.error(
        "Academia Python: el catálogo de temas no está disponible."
      );
      return;
    }

    const categories = [
      "Todos",
      "Fundamentos",
      "Decisiones",
      "Repeticiones",
      "Datos",
      "Funciones",
      "Integración"
    ];

    let selectedCategory = "Todos";

    function renderCards() {

      const filteredTopics = selectedCategory === "Todos"
        ? topics
        : topics.filter(topic =>
            topic.category === selectedCategory
          );

      const cards = filteredTopics.map(topic => {
        const manager = window.ACADEMIA.CHALLENGE_MANAGER;
        const challenges = manager ? manager.getChallengesByTopic(topic.id) : [];
        const progress = window.ACADEMIA.PROGRESS;
        const summary = progress
          ? progress.getTopicSummary(topic.id, challenges)
          : { total: challenges.length, solved: 0, percentage: 0 };
        return `
          <article class="topic-card topic-card-compact" data-topic="${this.escapeHTML(topic.id)}"
            role="button" tabindex="0" aria-label="Abrir tema ${this.escapeHTML(topic.name)}">
            <div class="topic-card-top">
              <span class="topic-icon">${window.ACADEMIA.ICONS.render(topic.icon)}</span>
              <span class="topic-number">TEMA ${this.escapeHTML(String(topic.id).padStart(2, "0"))}</span>
            </div>
            <div class="topic-card-content">
              <h3>${this.escapeHTML(topic.name)}</h3>
              <div class="topic-progress-label">
                <span>${summary.solved} de ${summary.total} retos</span>
                <strong>${summary.percentage}%</strong>
              </div>
              <div class="topic-progress-track" role="progressbar"
                aria-valuenow="${summary.percentage}" aria-valuemin="0" aria-valuemax="100"
                aria-label="Progreso de ${this.escapeHTML(topic.name)}">
                <span style="width: ${summary.percentage}%"></span>
              </div>
            </div>
          </article>
        `;
      }).join("");

      const grid = document.getElementById("topics-grid");
      const counter = document.getElementById("topics-counter");

      if (grid) {
        grid.innerHTML = cards;
      }

      if (counter) {
        counter.textContent =
          `${filteredTopics.length} temas disponibles`;
      }

      document.querySelectorAll("[data-topic]").forEach(button => {

        const openTopic = function () {
          const topicId = Number(button.dataset.topic);
          window.ACADEMIA.APP.openTopic(topicId);
        };
        button.addEventListener("click", openTopic);
        button.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openTopic();
          }
        });

      });

    }

    app.innerHTML = `

      <div class="app-container">

        ${this.renderHeader(`
          <button
            class="header-back-button"
            id="back-home"
            type="button"
            aria-label="Volver al inicio"
            data-tooltip="Volver al inicio"
                      >
            <span aria-hidden="true">←</span>
          </button>
        `)}

        <main class="main-content catalog-main-content">

          <div class="page-heading">

            <span class="section-label">
              RUTA DE APRENDIZAJE
            </span>

            <h1>
              Explora los temas
            </h1>

            <p>
              Selecciona un tema y continúa con tu siguiente reto pendiente.
            </p>

          </div>

          <section class="catalog-section">

            <div class="catalog-toolbar">

              <div>
                <h2>Catálogo de aprendizaje</h2>
                <p id="topics-counter">
                  30 temas disponibles
                </p>
              </div>

            </div>

            <div class="category-filters">

              ${categories.map(category => `

                <button
                  class="filter-button ${category === "Todos" ? "active" : ""}"
                  data-category="${this.escapeHTML(category)}"
                >
                  ${this.escapeHTML(category)}
                </button>

              `).join("")}

            </div>

            <div
              class="topics-grid"
              id="topics-grid"
            ></div>

          </section>

        </main>

        ${this.renderFooter()}

      </div>

    `;


    document.getElementById("back-home")
      .addEventListener("click", function () {

        window.ACADEMIA.APP.goHome();

      });


    document.querySelectorAll("[data-category]")
      .forEach(button => {

        button.addEventListener("click", function () {

          selectedCategory = this.dataset.category;

          document.querySelectorAll("[data-category]")
            .forEach(item => item.classList.remove("active"));

          this.classList.add("active");

          renderCards.call(window.ACADEMIA.ACADEMY);

        });

      });


    renderCards.call(this);

  },


  /* ========================================================
     PANTALLA DE NIVELES
     ======================================================== */

  renderLevels: function (topicId) {

    const topic = window.ACADEMIA.TOPICS.find(
      item => item.id === topicId
    );

    if (!topic) {

      window.ACADEMIA.APP.goTopics();

      return;

    }

    const app = document.getElementById("app");

    if (!app) {
      console.error(
        "Academia Python: no se encontró el contenedor #app."
      );
      return;
    }

    const levels = this.levels;

    app.innerHTML = `

      <div class="app-container">

        ${this.renderHeader()}

        <main class="main-content">

          <div class="page-heading">

            <button
              class="back-link"
              id="back-topics"
            >
              ← Volver a los temas
            </button>

            <span class="section-label">
              TEMA ${this.escapeHTML(
                String(topic.id).padStart(2, "0")
              )}
            </span>

            <div class="selected-topic-heading">

              <span class="selected-topic-icon">
                ${window.ACADEMIA.ICONS.render(topic.icon)}
              </span>

              <div>

                <h1>
                  ${this.escapeHTML(topic.name)}
                </h1>

                <p>
                  ${this.escapeHTML(topic.subtitle)}
                </p>

              </div>

            </div>

            <p>
              Selecciona un nivel para comenzar a resolver
              los desafíos de este tema.
            </p>

          </div>

          <section class="level-introduction">

            <div>

              <strong>
                5 niveles de aprendizaje
              </strong>

              <p>
                Cada nivel contiene dos retos.
                Avanza progresivamente y demuestra tus habilidades.
              </p>

            </div>

            <div class="level-total">
              10 retos
            </div>

          </section>

          <section class="levels-grid">

            ${levels.map(level => `

              <article class="level-card level-${this.escapeHTML(level.id)}">

                <div class="level-card-header">

                  <span class="level-icon">
                    ${window.ACADEMIA.ICONS.render(level.icon)}
                  </span>

                  <span class="level-number">
                    NIVEL ${this.escapeHTML(level.id)}
                  </span>

                </div>

                <h2>
                  ${this.escapeHTML(level.name)}
                </h2>

                <p class="level-description">
                  ${this.escapeHTML(level.description)}
                </p>

                <p class="level-detail">
                  ${this.escapeHTML(level.detail)}
                </p>

                <div class="level-card-footer">

                  <span>
                    Retos ${this.escapeHTML(level.challenges)}
                  </span>

                  <button
                    class="level-open-button"
                    data-level="${this.escapeHTML(level.id)}"
                  >
                    Entrar →
                  </button>

                </div>

              </article>

            `).join("")}

          </section>

        </main>

        ${this.renderFooter()}

      </div>

    `;


    document.getElementById("back-topics")
      .addEventListener("click", function () {

        window.ACADEMIA.APP.goTopics();

      });


    document.querySelectorAll("[data-level]")
      .forEach(button => {

        button.addEventListener("click", function () {

          const levelId = Number(this.dataset.level);

          window.ACADEMIA.APP.goTopics();

        });

      });

  },


  /* ========================================================
     PANTALLA DE RETOS
     CONSULTA LOS RETOS REALES DEL BANCO
     ======================================================== */

  renderChallenges: function (topicId, levelId) {

    const topic = window.ACADEMIA.TOPICS.find(
      item => item.id === topicId
    );

    const level = this.levels.find(
      item => item.id === levelId
    );

    if (!topic || !level) {

      window.ACADEMIA.APP.goTopics();

      return;

    }

    const manager = this.getChallengeManager();

    if (!manager) {

      this.renderChallengeError(
        "No se pudo cargar el administrador de retos.",
        topicId
      );

      return;

    }

    const challenges = manager.getChallengesByLevel(
      topicId,
      levelId
    );

    if (!Array.isArray(challenges) || challenges.length === 0) {

      this.renderChallengeError(
        "No se encontraron retos para este nivel.",
        topicId
      );

      return;

    }

    const app = document.getElementById("app");

    if (!app) {
      console.error(
        "Academia Python: no se encontró el contenedor #app."
      );
      return;
    }

    const orderedChallenges = [...challenges].sort(
      (a, b) => Number(a.number) - Number(b.number)
    );


    app.innerHTML = `

      <div class="app-container">

        ${this.renderHeader()}

        <main class="main-content">

          <div class="page-heading">

            <button
              class="back-link"
              id="back-levels"
            >
              ← Volver a los niveles
            </button>

            <span class="section-label">
              TEMA ${this.escapeHTML(
                String(topic.id).padStart(2, "0")
              )}
            </span>

            <h1>
              ${this.escapeHTML(topic.name)}
            </h1>

            <p>
              Nivel ${this.escapeHTML(level.id)}:
              ${this.escapeHTML(level.name)}
            </p>

          </div>

          <section class="challenge-introduction">

            <div>

              <span class="challenge-level-icon">
                ${this.escapeHTML(level.icon)}
              </span>

              <div>

                <h2>
                  Desafíos del nivel
                </h2>

                <p>
                  ${this.escapeHTML(level.description)}
                </p>

              </div>

            </div>

            <span class="challenge-count">
              ${this.escapeHTML(orderedChallenges.length)} retos
            </span>

          </section>

          <section class="challenges-list">

            ${orderedChallenges.map(challenge => `

              <article class="challenge-card">

                <div class="challenge-card-number">
                  ${this.escapeHTML(
                    String(challenge.number).padStart(2, "0")
                  )}
                </div>

                <div class="challenge-card-content">

                  <span class="challenge-status">
                    DESAFÍO ${this.escapeHTML(challenge.number)}
                  </span>

                  <h3>
                    ${this.escapeHTML(challenge.title)}
                  </h3>

                  <p>
                    ${this.escapeHTML(challenge.objective)}
                  </p>

                </div>

                <button
                  class="challenge-open-button"
                  data-challenge="${this.escapeHTML(challenge.id)}"
                >
                  Ver reto →
                </button>

              </article>

            `).join("")}

          </section>

          <div class="challenge-note">

            <span class="challenge-note-icon">${window.ACADEMIA.ICONS.render("lightbulb")}</span>

            <p>
              Lee cuidadosamente cada desafío.
              Puedes avanzar a tu propio ritmo.
            </p>

          </div>

        </main>

        ${this.renderFooter()}

      </div>

    `;


    document.getElementById("back-levels")
      .addEventListener("click", function () {

        window.ACADEMIA.APP.openTopic(topicId);

      });


    document.querySelectorAll("[data-challenge]")
      .forEach(button => {

        button.addEventListener("click", function () {

          const challengeId = Number(this.dataset.challenge);

          window.ACADEMIA.APP.openChallenge(
            topicId,
            levelId,
            challengeId
          );

        });

      });

  },


  /* ========================================================
     CABECERA REUTILIZABLE
     ======================================================== */

  bindHeaderAuth: function () {
    const auth = window.ACADEMIA.AUTH;
    const loginButton = document.getElementById("google-login-button");
    const logoutButton = document.getElementById("google-logout-button");
    const loginLabel = loginButton?.querySelector(".google-login-label");
    const accountStatus = document.getElementById("account-status");
    if (!auth || !loginButton || !logoutButton) return;
    if (typeof this._headerAuthUnsubscribe === "function") { this._headerAuthUnsubscribe(); this._headerAuthUnsubscribe = null; }
    const renderState = (state) => {
      if (accountStatus) accountStatus.textContent = state.authenticated ? "Cuenta Google conectada" : "Google no conectado";
      if (loginLabel) loginLabel.textContent = state.authenticated ? (state.driveAuthorized ? "Google conectado" : "Conectar Google Drive") : "Continuar con Google";
      logoutButton.textContent = "Cerrar sesión";
      logoutButton.hidden = !state.authenticated;
    };
    this._headerAuthUnsubscribe = auth.subscribe(renderState);
    loginButton.addEventListener("click", async () => {
      loginButton.disabled = true; if (loginLabel) loginLabel.textContent = "Conectando...";
      try { await auth.signIn(); } catch (error) {
        if (accountStatus) accountStatus.textContent = error.message || "No fue posible conectar Google.";
        console.error("Error de autenticación o Drive:", error);
      } finally { loginButton.disabled = false; renderState(auth.getState()); }
    });
    logoutButton.addEventListener("click", async () => {
      logoutButton.disabled = true;
      try { await auth.signOut(); } catch (error) {
        console.error("No fue posible cambiar de cuenta.", error);
        if (accountStatus) accountStatus.textContent = error.message || "No fue posible cambiar de cuenta.";
      } finally { logoutButton.disabled = false; }
    });
  },
  unbindHeaderAuth: function () {
    if (typeof this._headerAuthUnsubscribe === "function") {
      this._headerAuthUnsubscribe();
      this._headerAuthUnsubscribe = null;
    }
  },
  renderHeader: function (extraHeaderContent = "") {

    return `

      <header class="main-header">

        <div class="header-content">

          <button
            class="brand brand-button"
            id="brand-home"
            aria-label="Volver al inicio"
          >

            <div class="brand-icon">
              Py
            </div>

            <div class="brand-name">
              Academia Python
            </div>

          </button>

          <span
            id="global-sync-status"
            class="global-sync-status"
            role="status"
            aria-live="polite"
          ></span>

          ${extraHeaderContent}

          <button class="theme-toggle-button" type="button" data-theme-toggle aria-label="Activar modo oscuro" title="Activar modo oscuro"><span data-theme-icon aria-hidden="true"></span><span data-theme-label>Modo noche</span></button>

        </div>

      </header>

    `;

  },


  /* ========================================================
     PIE DE PÁGINA REUTILIZABLE
     ======================================================== */

  renderFooter: function () {

    const version = window.ACADEMIA.CONFIG?.version ?? "";

    return `

      <footer class="main-footer">

        <p>
          Academia Python · Plataforma educativa
        </p>

        <p>
          Versión ${this.escapeHTML(version)}
        </p>

      </footer>

    `;

  }

};
