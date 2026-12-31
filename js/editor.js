
/* ==========================================================
   ACADEMIA PYTHON
   ETAPA D2 - EDITOR CON ENTRADA INTERACTIVA
   BLOCKLY + PYTHON + PYODIDE AISLADO + INPUT()
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.EDITOR = {

  workspace: null,

  capturedStdout: [],

  capturedStderr: [],

  currentTopicId: null,
  currentLevelId: null,
  currentChallengeId: null,
  currentProgressAttemptId: null,

  resizeHandler: null,
  resizeObserver: null,

  isExecuting: false,
  isBlocklyReady: false,

  // H-02: indica si el último código Python se generó correctamente.
  isPythonCodeValid: false,

  pendingInputElement: null,
  pendingInputCancel: null,

  /* Control de sesiones y ejecuciones. */
  sessionId: 0,
  executionId: 0,


  /* ========================================================
     UTILIDADES
     ======================================================== */

  escapeHTML: function (value) {

    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  },


  isCurrentSession: function (sessionId) {

    return (
      sessionId === this.sessionId &&
      !!document.getElementById("editor-console-output")
    );

  },


  isCurrentExecution: function (sessionId, executionId) {

    return (
      this.isCurrentSession(sessionId) &&
      executionId === this.executionId &&
      this.isExecuting
    );

  },


  /*
   * H-01:
   * Centraliza el contrato completo que debe cumplir
   * el runtime para que el editor pueda utilizarlo.
   */

  isRuntimeAvailable: function () {

    const runtime =
      window.ACADEMIA.PYTHON_RUNTIME;

    return !!(
      runtime &&
      typeof runtime.run === "function" &&
      typeof runtime.stop === "function" &&
      typeof runtime.dispose === "function" &&
      typeof runtime.setOutputHandler === "function" &&
      typeof runtime.setInputHandler === "function"
    );

  },


  updateExecutionButton: function () {

    const buttons = [document.getElementById("editor-run-inline")].filter(Boolean);

    if (!buttons.length) return;

    const runtimeAvailable = this.isRuntimeAvailable();
    const ready = this.isBlocklyReady &&
      this.workspace &&
      this.isPythonCodeValid &&
      runtimeAvailable;

    buttons.forEach(button => {
      if (this.isExecuting) {
        button.disabled = !runtimeAvailable;
        button.textContent = "■ Detener";
        button.title = "Interrumpir la ejecución de Python";
      } else {
        button.disabled = !ready;
        button.textContent = "▶ Ejecutar";
        button.title = button.disabled
          ? "El editor, el código Python o el motor todavía no están disponibles."
          : "Ejecutar el programa Python";
      }
    });

  },


  /* ========================================================
     RECUPERAR RETO ACTUAL
     ======================================================== */

  getCurrentChallenge: function () {

    const manager =
      window.ACADEMIA.CHALLENGE_MANAGER;

    if (
      manager &&
      typeof manager.getChallenge === "function"
    ) {

      return manager.getChallenge(
        this.currentTopicId,
        this.currentChallengeId
      );

    }

    const challenges =
      window.ACADEMIA.CHALLENGES || [];

    return challenges.find(challenge =>

      Number(challenge.topicId) ===
        Number(this.currentTopicId) &&

      Number(challenge.id) ===
        Number(this.currentChallengeId)

    ) || null;

  },


  /* ========================================================
     CARGAR BLOQUES INICIALES DEL RETO
     ======================================================== */

  loadInitialBlocks: function (workspace, challenge) {

    if (!workspace) {

      throw new Error(
        "No se encontró el espacio de trabajo de Blockly."
      );

    }

    if (!challenge) {

      throw new Error(
        "No se encontró la información del reto."
      );

    }

    const initialBlocks =
      challenge.initialBlocks;

    /*
     * Los retos sin programa inicial conservan
     * el comportamiento original: espacio vacío.
     */

    if (
      initialBlocks === null ||
      initialBlocks === undefined
    ) {

      return false;

    }

    if (
      typeof initialBlocks !== "object" ||
      Array.isArray(initialBlocks)
    ) {

      throw new Error(
        "El programa inicial del reto tiene un formato inválido."
      );

    }

    const BlocklyLibrary = window.Blockly;

    if (
      !BlocklyLibrary ||
      !BlocklyLibrary.serialization ||
      !BlocklyLibrary.serialization.workspaces ||
      typeof BlocklyLibrary.serialization.workspaces.load !==
        "function"
    ) {

      throw new Error(
        "Blockly no dispone de la herramienta necesaria para cargar programas iniciales."
      );

    }

    try {

      BlocklyLibrary.serialization.workspaces.load(
        initialBlocks,
        workspace
      );

    } catch (error) {

      console.error(
        "ERROR AL CARGAR LOS BLOQUES INICIALES:",
        error
      );

      throw new Error(
        "No fue posible cargar el programa inicial de este reto: " +
        (error.message || "formato de bloques no válido.")
      );

    }

    return true;

  },


  /* ========================================================
     MOSTRAR INFORMACIÓN DEL RETO
     ======================================================== */

  renderChallengeInformation: function () {

    const challenge =
      this.getCurrentChallenge();

    const statementElement =
      document.getElementById(
        "editor-challenge-statement"
      );

    const instructionsElement = document.getElementById("editor-challenge-instructions");
    const hintsElement = document.getElementById("editor-challenge-hints");
    if (!statementElement || !instructionsElement || !hintsElement) return;

    if (!challenge) {

      statementElement.textContent =
        "No se pudo recuperar el enunciado de este reto.";

      instructionsElement.innerHTML = "<li>No se pudieron recuperar las instrucciones del reto.</li>";
      hintsElement.textContent = "No se pudieron recuperar las pistas del reto.";

      console.warn(
        "No se encontró el reto:",
        this.currentTopicId,
        this.currentChallengeId
      );

      return;

    }

    statementElement.textContent =
      challenge.statement ||
      "Este reto todavía no tiene un enunciado registrado.";

    const instructions =
      Array.isArray(challenge.instructions)
        ? challenge.instructions
        : [];

    instructionsElement.innerHTML = instructions.length
      ? instructions.map(instruction => `<li>${this.escapeHTML(instruction)}</li>`).join("")
      : "<li>Este reto todavía no tiene instrucciones registradas.</li>";
    const hints = Array.isArray(challenge.hints) ? challenge.hints : [];
    hintsElement.innerHTML = hints.length
      ? hints.map((hint, index) => `<div class="editor-challenge-hint"><strong>Pista ${index + 1}</strong><p>${this.escapeHTML(hint)}</p></div>`).join("")
      : "<p>Este reto todavía no tiene pistas registradas.</p>";

  },


  /* ========================================================
     INICIALIZAR EDITOR
     ======================================================== */

  initialize: function (topicId, levelId, challengeId) {

    this.dispose();

    const sessionId = this.sessionId;

    this.currentTopicId = topicId;
    this.currentLevelId = levelId;
    this.currentChallengeId = challengeId;
    this.currentProgressAttemptId = null;

    if (this.currentProgressAttemptId && window.ACADEMIA.PROGRESS) {
      window.ACADEMIA.PROGRESS.completeAttempt(this.currentProgressAttemptId, {
        executionStatus: "cancelled",
        evaluationStatus: "interrupted",
        passed: false,
        error: "La ejecución se interrumpió al salir del editor."
      });
      this.currentProgressAttemptId = null;
    }

    this.isExecuting = false;
    this.isBlocklyReady = false;
    this.isPythonCodeValid = false;

    const academy = window.ACADEMIA.ACADEMY;
    const appController = window.ACADEMIA.APP;

    if (
      !academy ||
      !Array.isArray(window.ACADEMIA.TOPICS) ||
      !Array.isArray(academy.levels) ||
      typeof academy.renderHeader !== "function" ||
      typeof academy.renderFooter !== "function"
    ) {

      console.error(
        "No se encontraron las dependencias necesarias para inicializar el editor."
      );

      if (
        appController &&
        typeof appController.goTopics === "function"
      ) {

        appController.goTopics();

      }

      return;

    }

    const topic = window.ACADEMIA.TOPICS.find(
      item => Number(item.id) === Number(topicId)
    );

    const level = academy.levels.find(
      item => Number(item.id) === Number(levelId)
    );

    if (!topic || !level) {

      console.warn(
        "No se encontró el tema o nivel solicitado.",
        { topicId, levelId }
      );

      if (
        appController &&
        typeof appController.goTopics === "function"
      ) {

        appController.goTopics();

      }

      return;

    }

    const app = document.getElementById("app");

    if (!app) return;

    const challengeManager = window.ACADEMIA.CHALLENGE_MANAGER;
    const topicChallenges = challengeManager.getChallengesByTopic(topicId)
      .sort((left, right) => Number(left.number) - Number(right.number));
    const progressStepsHTML = topicChallenges.map((item, index) => {
      const state = window.ACADEMIA.PROGRESS
        ? window.ACADEMIA.PROGRESS.getVisualState(topicId, item.id)
        : { color: "gray", attempts: 0 };
      const isCurrent = Number(item.id) === Number(challengeId);
      const statusLabel = state.color === "green" ? "Resuelto"
        : state.color === "yellow" ? "Resuelto con varios intentos"
        : state.color === "red" ? "Pendiente" : "Sin intentar";
      return `<button type="button" class="challenge-progress-step ${state.color} ${isCurrent ? "current" : ""}"
        data-progress-challenge="${this.escapeHTML(item.id)}"
        data-progress-level="${this.escapeHTML(item.levelId)}"
        title="Reto ${index + 1}: ${statusLabel} · ${state.attempts} intentos"
        aria-label="Abrir reto ${index + 1}: ${statusLabel}" aria-pressed="${isCurrent}">
        ${state.color === "green" ? "✓" : String(index + 1)}
      </button>`;
    }).join("");
    const progressPanelHTML = `<section class="challenge-progress-panel" aria-label="Progreso de los retos del tema">
      <div class="challenge-progress-heading">
        <strong>Tu avance</strong>
        <span>Reto ${this.escapeHTML(this.getCurrentChallenge()?.number ?? challengeId)} de ${topicChallenges.length}</span>
      </div>
      <div class="challenge-progress-steps">${progressStepsHTML}</div>
    </section>`;

    app.innerHTML = `

      <div class="app-container">

        ${academy.renderHeader(`
          <button class="header-back-button editor-header-back-button" id="editor-back-challenge" type="button" aria-label="Volver a temas" data-tooltip="Volver a temas">
            <span aria-hidden="true">←</span>
          </button>
          <div class="editor-header-center">
            <div class="header-auth editor-header-auth">
              <span id="account-status" class="header-auth-status" aria-live="polite"></span>
              <button class="btn btn-secondary google-login-button" id="google-login-button" type="button">
                <svg class="google-logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" transform="translate(0 4)"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.65 5.93c4.47-4.13 7.12-10.2 7.12-17.58z"/>
                  <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19z" transform="translate(0 4)"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.87l-7.65-5.93c-2.13 1.43-4.86 2.27-8.25 2.27-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" transform="translate(0 -4)"/>
                </svg>
                <span class="google-login-label">Continuar con Google</span>
              </button>
              <button class="btn btn-secondary" id="google-logout-button" type="button" hidden>Cerrar sesión</button>
            </div>
          </div>
          ${progressPanelHTML}
        `)}

        <main class="main-content editor-page">

          <div class="editor-heading">
            <div class="editor-heading-content">
              <div class="editor-heading-topic">
                <span class="editor-heading-icon" aria-hidden="true">${window.ACADEMIA.ICONS.render(topic.icon)}</span>
                <span class="editor-heading-meta">
                  TEMA ${this.escapeHTML(String(topic.id).padStart(2, "0"))}
                  · NIVEL ${this.escapeHTML(level.id)}
                </span>
              </div>
              <h1>${this.escapeHTML(this.getCurrentChallenge()?.title || "Reto " + challengeId)}</h1>
              <p>${this.escapeHTML(topic.name)}</p>
            </div>
          </div>





          <section class="editor-challenge-information" aria-label="Información del reto">
            <details class="editor-challenge-card editor-challenge-accordion" open>
              <summary><span class="editor-section-icon">${window.ACADEMIA.ICONS.render("book")}</span><strong>Enunciado</strong></summary>
              <p class="editor-challenge-statement" id="editor-challenge-statement">Cargando enunciado...</p>
            </details>
            <details class="editor-challenge-card editor-challenge-accordion" open>
              <summary><span class="editor-section-icon">${window.ACADEMIA.ICONS.render("list")}</span><strong>Instrucciones</strong></summary>
              <ol class="editor-challenge-instructions" id="editor-challenge-instructions"><li>Cargando instrucciones...</li></ol>
            </details>
            <details class="editor-challenge-card editor-challenge-accordion" open>
              <summary><span class="editor-section-icon">${window.ACADEMIA.ICONS.render("lightbulb")}</span><strong>Pistas</strong></summary>
              <div class="editor-challenge-hints" id="editor-challenge-hints">Cargando pistas...</div>
            </details>
          </section>


          <section class="editor-workspace-layout">

            <div class="editor-blockly-column">

              <section class="editor-toolbar" aria-label="Herramientas de bloques">
                <div class="editor-toolbar-actions">
                  <button class="editor-tool-button" id="editor-undo" type="button">↶ Deshacer</button>
                  <button class="editor-tool-button" id="editor-redo" type="button">↷ Rehacer</button>
                  <button class="editor-tool-button" id="editor-center" type="button">⊙ Centrar</button>
                  <button class="editor-tool-button" id="editor-clear" type="button">${window.ACADEMIA.ICONS.render("trash")} Limpiar bloques</button>
                </div>
              </section>

              <section class="editor-panel editor-blockly-panel">

              <div class="editor-panel-header">

                <div class="editor-panel-title">

                  <span class="editor-panel-title-icon">
                    ${window.ACADEMIA.ICONS.render("puzzle")}
                  </span>

                  Bloques de programación

                </div>

                <div class="editor-panel-header-actions">
                  <span class="editor-panel-description">Arrastra y conecta</span>
                  <button
                    class="editor-tool-button editor-run-inline"
                    id="editor-run-inline"
                    type="button"
                    disabled
                    title="Preparando el motor Python..."
                  >▶ Ejecutar</button>
                </div>

              </div>

              <div
                class="editor-blockly-container"
                id="blockly-container"
              >

                <div
                  id="blockly-workspace"
                  class="editor-loading-message"
                >
                  Preparando el entorno de programación...
                </div>

              </div>

              </section>

            </div>


            <section class="editor-panel editor-python-panel">

              <div class="editor-panel-header">

                <div class="editor-panel-title">

                  <span class="editor-panel-title-icon">
                    ${window.ACADEMIA.ICONS.render("code")}
                  </span>

                  Código Python

                </div>

                <span class="editor-python-label">
                  PYTHON
                </span>

              </div>

              <div class="editor-code-container">

                <pre
                  class="editor-code"
                  id="editor-python-code"
                ><span class="editor-code-placeholder"># Tu código Python aparecerá aquí...</span></pre>

              </div>

            </section>

          </section>


          <section class="editor-console-panel">

            <div class="editor-console-header">

              <div class="editor-console-title">

                <span class="editor-console-icon">
                  ▶
                </span>

                <div>

                  <strong>
                    Consola de resultados
                  </strong>

                  <span>
                    Aquí aparecerá el resultado de tu programa.
                  </span>

                </div>

              </div>


              <button
                class="editor-console-clear"
                id="editor-console-clear"
                type="button"
              >
                Limpiar consola
              </button>

            </div>


            <div
              class="editor-console-output"
              id="editor-console-output"
              role="log"
              aria-live="polite"
              aria-label="Resultados de ejecución de Python"
            >

              <div class="editor-console-empty">
                <span>${window.ACADEMIA.ICONS.render("code")}</span>
                <p>
                  Construye tu programa y presiona
                  <strong>Ejecutar programa</strong>.
                </p>
              </div>

            </div>

          </section>


          <div
            class="editor-status"
            id="editor-status"
            data-state="ready"
          >

            <span class="editor-status-dot"></span>

            <span id="editor-status-message">
              Preparando el entorno de programación...
            </span>

          </div>


        </main>

        ${academy.renderFooter()}

      </div>

    `;


    if (!this.isCurrentSession(sessionId)) return;

    academy.bindHeaderAuth();

    this.renderChallengeInformation();

    this.bindNavigation(sessionId);

    this.prepareConsole(sessionId);

    this.checkRuntimeAvailability();

    this.loadBlockly(sessionId);

  },


  /* ========================================================
     CATEGORÍAS BLOCKLY
     ======================================================== */

  getAvailableCategories: function (topicId, challenge) {

    const categoryKeys = {
      "inicio": "inicio",
      "datos": "datos",
      "variables": "variables",
      "matematicas": "matematicas",
      "matemáticas": "matematicas",
      "decisiones": "decisiones",
      "repeticiones": "repeticiones",
      "texto": "texto",
      "listas": "listas",
      "funciones": "funciones",
      "diccionarios": "diccionarios",
      "integracion": "integracion",
      "integración": "integracion"
    };

    // El reto define las categorías pedagógicamente permitidas.
    // Se conserva el desbloqueo por tema como respaldo para retos antiguos.
    if (challenge && Array.isArray(challenge.allowedCategories) &&
        challenge.allowedCategories.length) {
      const allowed = challenge.allowedCategories
        .map(value => String(value).trim().toLowerCase())
        .map(value => categoryKeys[value])
        .filter(Boolean);
      return [...new Set(allowed)];
    }

    const id = Number(topicId);
    const categories = ["inicio"];
    if (id >= 2) categories.push("datos");
    if (id >= 4) categories.push("variables", "matematicas");
    if (id >= 8) categories.push("decisiones");
    if (id >= 13) categories.push("repeticiones");
    if (id >= 17) categories.push("texto", "listas");
    if (id >= 23) categories.push("funciones");
    if (id >= 27) categories.push("diccionarios");
    if (id >= 28) categories.push("integracion");
    return categories;

  },


  /* ========================================================
     CONSTRUIR CAJA DE HERRAMIENTAS
     ======================================================== */

  buildToolbox: function (topicId, challenge) {

    const available =
      this.getAvailableCategories(topicId, challenge);

    let toolboxXml = "";


    if (available.includes("inicio")) {

      toolboxXml += `

        <category
          name="Inicio"
          categorystyle="text_category"
        >

          <block type="text_print">

            <value name="TEXT">

              <shadow type="text">

                <field name="TEXT">Hola, Python</field>

              </shadow>

            </value>

          </block>

        </category>

      `;

    }


    if (available.includes("datos")) {

      toolboxXml += `

        <category
          name="Datos"
          categorystyle="text_category"
        >

          <block type="text"></block>

          <block type="math_number"></block>

          <label text="Entrada de datos"></label>

          <block type="academia_input"></block>

          <block type="academia_input_int"></block>

          <block type="academia_input_float"></block>
          <block type="academia_to_int"></block>
          <block type="academia_to_float"></block>

        </category>

      `;

    }


    if (available.includes("variables")) {

      toolboxXml += `

        <category
          name="Variables"
          custom="VARIABLE"
          categorystyle="variable_category"
        ></category>

      `;

    }


    if (available.includes("matematicas")) {

      toolboxXml += `

        <category
          name="Matemáticas"
          categorystyle="math_category"
        >

          <block type="math_number"></block>

          <block type="math_arithmetic"></block>

          <block type="math_single"></block>

          <block type="math_round"></block>

          <block type="math_modulo"></block>

          <block type="math_random_int"></block>

        </category>

      `;

    }


    if (available.includes("decisiones")) {

      toolboxXml += `

        <category
          name="Decisiones"
          categorystyle="logic_category"
        >

          <block type="controls_if"></block>

          <block type="logic_compare"></block>

          <block type="logic_operation"></block>

          <block type="logic_boolean"></block>

          <block type="logic_negate"></block>

        </category>

      `;

    }


    if (available.includes("repeticiones")) {

      toolboxXml += `

        <category
          name="Repeticiones"
          categorystyle="loop_category"
        >

          <block type="controls_repeat_ext">

            <value name="TIMES">

              <shadow type="math_number">

                <field name="NUM">5</field>

              </shadow>

            </value>

          </block>

          <block type="controls_for"></block>

          <block type="controls_forEach"></block>

          <block type="controls_whileUntil"></block>

          <block type="controls_flow_statements"></block>

        </category>

      `;

    }


    if (available.includes("texto")) {

      toolboxXml += `

        <category
          name="Texto"
          categorystyle="text_category"
        >

          <block type="text"></block>

          <block type="text_join"></block>

          <block type="text_length"></block>
          <block type="text_changeCase"></block>
          <block type="text_replace"></block>
          <block type="lists_split"></block>
          <block type="academia_contains"></block>

          <block type="text_isEmpty"></block>

        </category>

      `;

    }


    if (available.includes("listas")) {

      toolboxXml += `

        <category
          name="Listas"
          categorystyle="list_category"
        >

          <block type="lists_create_with"></block>

          <block type="lists_repeat"></block>

          <block type="lists_length"></block>
          <block type="lists_sort"></block>
          <block type="lists_reverse"></block>
          <block type="lists_getSublist"></block>
          <block type="academia_list_remove"></block>
          <block type="academia_list_count"></block>

          <block type="lists_isEmpty"></block>

          <block type="lists_indexOf"></block>

          <block type="lists_getIndex"></block>

          <block type="lists_setIndex"></block>

        </category>

      `;

    }


    if (available.includes("funciones")) {

      toolboxXml += `

        <category
          name="Funciones"
          custom="PROCEDURE"
          categorystyle="procedure_category"
        ></category>

      `;

    }


    if (available.includes("diccionarios")) {

      toolboxXml += `

        <category
          name="Diccionarios"
          categorystyle="list_category"
        >

          <block type="academia_dict_create"></block>

          <block type="academia_dict_get"></block>

          <block type="academia_dict_set"></block>

          <block type="academia_dict_remove"></block>

          <block type="academia_dict_length"></block>

          <block type="academia_dict_contains"></block>

          <block type="academia_dict_keys"></block>

        </category>

      `;

    }


    if (available.includes("integracion")) {

      toolboxXml += `

        <category
          name="Integración"
          categorystyle="logic_category"
        >

          <label text="Combina diferentes herramientas"></label>

          <block type="text_print">

            <value name="TEXT">

              <shadow type="text">

                <field name="TEXT">Resultado</field>

              </shadow>

            </value>

          </block>

          <block type="math_arithmetic"></block>

          <block type="controls_if"></block>

          <block type="controls_repeat_ext">

            <value name="TIMES">

              <shadow type="math_number">

                <field name="NUM">3</field>

              </shadow>

            </value>

          </block>

          <block type="controls_forEach"></block>

          <block type="lists_create_with"></block>

          <block type="academia_dict_create"></block>

          <block type="academia_dict_get"></block>

          <block type="academia_dict_set"></block>

          <block type="academia_dict_keys"></block>

          <block type="procedures_defnoreturn"></block>

          <block type="procedures_defreturn"></block>

        </category>

      `;

    }


    const BlocklyLibrary = window.Blockly;

    if (
      !BlocklyLibrary ||
      !BlocklyLibrary.utils ||
      !BlocklyLibrary.utils.xml ||
      typeof BlocklyLibrary.utils.xml.textToDom !== "function"
    ) {
      throw new Error("Blockly no dispone del analizador XML necesario para preparar las categorías.");
    }

    return BlocklyLibrary.utils.xml.textToDom(
      "<xml>" + toolboxXml + "</xml>"
    );

  },


  /* ========================================================
     COMPROBAR BIBLIOTECAS Y BLOQUES
     ======================================================== */

  checkLibraries: function () {

    const BlocklyLibrary = window.Blockly;

    const PythonLibrary = window.python;

    if (!BlocklyLibrary) {

      throw new Error(
        "No se encontró la biblioteca principal Blockly."
      );

    }

    if (
      !PythonLibrary ||
      !PythonLibrary.pythonGenerator
    ) {

      throw new Error(
        "No se encontró el generador Python."
      );

    }

    const generator =
      PythonLibrary.pythonGenerator;

    if (
      typeof generator.workspaceToCode !==
      "function"
    ) {

      throw new Error(
        "El generador Python no dispone de workspaceToCode."
      );

    }

    if (
      !generator.forBlock ||
      typeof generator.forBlock !== "object"
    ) {

      throw new Error(
        "El generador Python no dispone de un registro de bloques compatible."
      );

    }

    if (
      typeof BlocklyLibrary.inject !== "function"
    ) {

      throw new Error(
        "Blockly no dispone de la función inject."
      );

    }

    if (
      typeof BlocklyLibrary.svgResize !== "function"
    ) {

      throw new Error(
        "Blockly no dispone de la función svgResize."
      );

    }

    if (
      !BlocklyLibrary.Blocks ||
      typeof BlocklyLibrary.Blocks !== "object"
    ) {

      throw new Error(
        "Blockly no dispone del registro de bloques."
      );

    }


    const customBlocks =
      window.ACADEMIA.BLOCKS;

    if (
      !customBlocks ||
      customBlocks.initialized !== true
    ) {

      throw new Error(
        "Los bloques personalizados de Academia Python no están inicializados."
      );

    }

    const requiredCustomBlocks = [

      "academia_input",
      "academia_input_int",
      "academia_input_float",

      "academia_dict_create",
      "academia_dict_get",
      "academia_dict_set",
      "academia_dict_remove",
      "academia_dict_length",
      "academia_dict_contains",
      "academia_dict_keys"

    ];

    for (const blockType of requiredCustomBlocks) {

      if (!BlocklyLibrary.Blocks[blockType]) {

        throw new Error(
          "No se encuentra registrado el bloque personalizado: " +
          blockType
        );

      }

      if (
        typeof generator.forBlock[blockType] !==
        "function"
      ) {

        throw new Error(
          "No se encuentra registrado el generador Python del bloque personalizado: " +
          blockType
        );

      }

    }


    const requiredStandardBlocks = [

      "text_print",
      "text",
      "math_number",

      "math_arithmetic",
      "math_single",
      "math_round",
      "math_modulo",
      "math_random_int",

      "controls_if",
      "logic_compare",
      "logic_operation",
      "logic_boolean",
      "logic_negate",

      "controls_repeat_ext",
      "controls_for",
      "controls_forEach",
      "controls_whileUntil",
      "controls_flow_statements",

      "text_join",
      "text_length",
      "text_isEmpty",

      "lists_create_with",
      "lists_repeat",
      "lists_length",
      "lists_isEmpty",
      "lists_indexOf",
      "lists_getIndex",
      "lists_setIndex",

      "procedures_defnoreturn",
      "procedures_defreturn",
      "procedures_callnoreturn",
      "procedures_callreturn"

    ];


    for (const blockType of requiredStandardBlocks) {

      if (!BlocklyLibrary.Blocks[blockType]) {

        throw new Error(
          "Falta un bloque estándar de Blockly: " +
          blockType
        );

      }

      if (
        typeof generator.forBlock[blockType] !==
        "function"
      ) {

        throw new Error(
          "Falta el generador Python del bloque estándar: " +
          blockType
        );

      }

    }


    if (
      typeof BlocklyLibrary.VariablesDynamic !== "function" &&
      typeof BlocklyLibrary.Variables !== "object"
    ) {

      throw new Error(
        "Blockly no dispone de las herramientas necesarias para administrar variables."
      );

    }

    if (
      typeof BlocklyLibrary.Procedures !== "object"
    ) {

      throw new Error(
        "Blockly no dispone de las herramientas necesarias para administrar funciones."
      );

    }


    return true;

  },


  /* ========================================================
     CARGAR BLOCKLY
     ======================================================== */

  loadBlockly: function (sessionId) {

    const container = document.getElementById(
      "blockly-workspace"
    );

    if (!container) return;

    if (sessionId !== this.sessionId) return;

    let createdWorkspace = null;

    try {

      this.isBlocklyReady = false;
      this.isPythonCodeValid = false;

      this.updateExecutionButton();

      this.updateStatus(
        "Comprobando las bibliotecas de programación..."
      );

      this.checkLibraries();

      const BlocklyLibrary = window.Blockly;

      const challenge = this.getCurrentChallenge();
      const toolbox = this.buildToolbox(
        this.currentTopicId,
        challenge
      );

      if (!toolbox || !toolbox.children.length) {

        throw new Error(
          "No fue posible preparar las categorías de programación."
        );

      }

      container.innerHTML = "";

      container.classList.remove(
        "editor-loading-message"
      );

      const options = {

        media: "vendor/blockly/media/",

        toolbox: toolbox,

        // Blockly 10.4.3 espera la constante de posición del toolbox.
        // El fallback conserva compatibilidad si la constante no estuviera expuesta.
        toolboxPosition:
          typeof BlocklyLibrary.TOOLBOX_AT_LEFT !== "undefined"
            ? BlocklyLibrary.TOOLBOX_AT_LEFT
            : "start",
        horizontalLayout: false,

        grid: {

          spacing: 20,

          length: 3,

          colour: "#dbe3ee",

          snap: true

        },

        zoom: {

          controls: true,

          wheel: true,

          startScale: 0.9,

          maxScale: 1.5,

          minScale: 0.5,

          scaleSpeed: 1.1

        },

        trashcan: true,

        sounds: false,

        move: {

          scrollbars: true,

          drag: true,

          wheel: true

        }

      };

      if (
        BlocklyLibrary.Themes &&
        BlocklyLibrary.Themes.Classic
      ) {

        options.theme =
          BlocklyLibrary.Themes.Classic;

      }

      createdWorkspace = BlocklyLibrary.inject(
        container,
        options
      );

      if (!createdWorkspace) {

        throw new Error(
          "Blockly no pudo crear el espacio de trabajo."
        );

      }

      if (sessionId !== this.sessionId) {

        createdWorkspace.dispose();

        createdWorkspace = null;

        return;

      }


      /*
       * Cargar el programa inicial antes de asignar
       * el listener de cambios y actualizar el código.
       */

      const hasInitialBlocks =
        this.loadInitialBlocks(
          createdWorkspace,
          challenge
        );


      this.workspace = createdWorkspace;

      this.bindEditorActions(sessionId);

      createdWorkspace.addChangeListener(() => {

        if (sessionId !== this.sessionId) return;

        if (this.workspace !== createdWorkspace) return;

        this.updatePythonCode();

      });

      this.updatePythonCode();

      const resizeBlockly = () => {
        if (sessionId !== this.sessionId) return;
        if (this.workspace !== createdWorkspace) return;
        if (!container.isConnected || !container.clientWidth || !container.clientHeight) return;
        BlocklyLibrary.svgResize(createdWorkspace);
      };

      this.resizeHandler = resizeBlockly;
      window.addEventListener("resize", resizeBlockly, { passive: true });

      // Blockly necesita recalcular su SVG cuando cambian las dimensiones del panel,
      // no solamente cuando cambia el tamaño de la ventana.
      if (typeof ResizeObserver === "function") {
        this.resizeObserver = new ResizeObserver(() => {
          requestAnimationFrame(resizeBlockly);
        });
        this.resizeObserver.observe(container);
      }

      requestAnimationFrame(() => {
        resizeBlockly();
        if (sessionId === this.sessionId && this.workspace === createdWorkspace) {
          createdWorkspace.scrollCenter();
        }
      });

      const categoryNames = {

        inicio: "Inicio",
        datos: "Datos",
        variables: "Variables",
        matematicas: "Matemáticas",
        decisiones: "Decisiones",
        repeticiones: "Repeticiones",
        texto: "Texto",
        listas: "Listas",
        funciones: "Funciones",
        diccionarios: "Diccionarios",
        integracion: "Integración"

      };

      const activeCategories =
        this.getAvailableCategories(
          this.currentTopicId,
          challenge
        ).map(name => categoryNames[name]);

      const statusMessage = hasInitialBlocks
        ? "Reto cargado con un programa inicial. Herramientas disponibles: "
        : "Editor listo. Herramientas disponibles: ";

      this.isBlocklyReady = true;

      this.updateExecutionButton();

      this.updateStatus(
        statusMessage +
        activeCategories.join(", ") + "."
      );

    } catch (error) {

      if (sessionId !== this.sessionId) {

        if (createdWorkspace) {

          try {
            createdWorkspace.dispose();
          } catch (disposeError) {
            console.warn(
              "No fue posible liberar el espacio de Blockly:",
              disposeError
            );
          }

        }

        return;

      }

      /*
       * Liberar el workspace local incluso si el error
       * ocurrió antes de asignarlo a this.workspace.
       */

      if (createdWorkspace) {

        try {

          createdWorkspace.dispose();

        } catch (disposeError) {

          console.warn(
            "No fue posible liberar el espacio de Blockly:",
            disposeError
          );

        }

      }

      if (this.workspace === createdWorkspace) {
        this.workspace = null;
      }

      this.isBlocklyReady = false;
      this.isPythonCodeValid = false;

      this.updateExecutionButton();

      console.error(
        "ERROR AL INICIALIZAR BLOCKLY:",
        error
      );

      this.showError(
        error.message ||
        "Error desconocido al inicializar Blockly."
      );

    }

  },


  /* ========================================================
     ACTUALIZAR CÓDIGO PYTHON
     ======================================================== */

  updatePythonCode: function () {

    const workspace = this.workspace;

    if (!workspace) {

      this.isPythonCodeValid = false;

      this.updateExecutionButton();

      return;

    }

    const codeElement = document.getElementById(
      "editor-python-code"
    );

    if (!codeElement) {

      this.isPythonCodeValid = false;

      this.updateExecutionButton();

      return;

    }

    try {

      const generator =
        window.python.pythonGenerator;

      const pythonCode =
        generator.workspaceToCode(workspace);

      if (this.workspace !== workspace) return;

      /*
       * La generación terminó correctamente.
       * Un código vacío es válido como generación,
       * pero runProgram impedirá ejecutarlo.
       */

      this.isPythonCodeValid = true;

      if (!pythonCode.trim()) {

        codeElement.innerHTML =
          '<span class="editor-code-placeholder"># Tu código Python aparecerá aquí...</span>';

      } else {

        codeElement.textContent = pythonCode;

      }

      this.updateExecutionButton();

      this.updateStatus(
        "Código Python actualizado automáticamente."
      );

    } catch (error) {

      this.isPythonCodeValid = false;

      console.error(
        "ERROR AL GENERAR PYTHON:",
        error
      );

      codeElement.textContent =
        "# Error al generar el código Python.";

      this.updateExecutionButton();

      this.updateStatus(
        "Error al traducir los bloques: " +
        error.message
      );

    }

  },


  /* ========================================================
     PREPARAR CONSOLA Y CONECTAR INPUT()
     ======================================================== */

  prepareConsole: function (sessionId) {

    const runtime =
      window.ACADEMIA.PYTHON_RUNTIME;

    if (
      !runtime ||
      typeof runtime.setOutputHandler !== "function" ||
      typeof runtime.setInputHandler !== "function"
    ) {

      this.appendConsoleMessage(
        "No se encontró el administrador de ejecución Python interactivo.",
        "error"
      );

      return;

    }

    runtime.setOutputHandler((message, type) => {

      if (!this.isCurrentSession(sessionId)) return;

      // Cada mensaje de Python corresponde a una línea.
      if (type === "stdout") this.capturedStdout.push(message + "\n");
      if (type === "stderr") this.capturedStderr.push(message + "\n");


      this.appendConsoleMessage(
        message,
        type
      );

    });


    runtime.setInputHandler((promptText, respond) => {

      if (!this.isCurrentSession(sessionId)) {

        return function () {};

      }

      return this.requestInput(
        promptText,
        respond,
        sessionId
      );

    });

  },


  /* ========================================================
     SOLICITAR RESPUESTA AL ESTUDIANTE
     ======================================================== */

  requestInput: function (
    promptText,
    respond,
    sessionId
  ) {

    const currentSession =
      sessionId ?? this.sessionId;

    const currentExecution =
      this.executionId;

    if (
      !this.isCurrentExecution(
        currentSession,
        currentExecution
      )
    ) {

      throw new Error(
        "La ejecución ya no está disponible para recibir datos."
      );

    }

    if (typeof respond !== "function") {

      throw new Error(
        "No se recibió el mecanismo para enviar la respuesta a Python."
      );

    }

    const output = document.getElementById(
      "editor-console-output"
    );

    if (!output || !output.isConnected) {

      throw new Error(
        "No se encuentra disponible la consola de entrada."
      );

    }

    if (this.pendingInputElement) {

      throw new Error(
        "Ya existe una solicitud de entrada pendiente."
      );

    }


    if (promptText) {

      this.appendConsoleMessage(
        promptText,
        "prompt"
      );

    }


    const form = document.createElement("form");

    form.className = "editor-console-input";

    form.setAttribute(
      "aria-label",
      "Entrada de datos para Python"
    );


    const label = document.createElement("label");

    label.className = "editor-console-input-label";

    const labelText = document.createElement("span");

    labelText.textContent = "Tu respuesta:";


    const input = document.createElement("input");

    input.type = "text";

    input.autocomplete = "off";

    input.spellcheck = false;

    input.className = "editor-console-input-field";

    input.setAttribute(
      "aria-label",
      "Escribe tu respuesta para Python"
    );

    input.setAttribute(
      "enterkeyhint",
      "send"
    );

    input.required = false;


    const button = document.createElement("button");

    button.type = "submit";

    button.textContent = "Enviar";

    button.className = "editor-console-input-submit";


    label.appendChild(labelText);
    label.appendChild(input);

    form.appendChild(label);
    form.appendChild(button);


    let answered = false;
    let submitting = false;
    let cleaned = false;


    const cleanup = () => {

      if (cleaned) return;

      cleaned = true;

      form.removeEventListener(
        "submit",
        submitHandler
      );

      form.remove();

      if (this.pendingInputElement === form) {

        this.pendingInputElement = null;

      }

      if (this.pendingInputCancel === cancelInput) {

        this.pendingInputCancel = null;

      }

    };


    const cancelInput = () => {

      if (answered) return;

      answered = true;

      input.disabled = true;
      button.disabled = true;

      cleanup();

    };


    const submitHandler = async (event) => {

      event.preventDefault();

      if (
        answered ||
        submitting ||
        !this.isCurrentExecution(
          currentSession,
          currentExecution
        )
      ) {

        return;

      }

      submitting = true;

      const value = input.value;

      input.disabled = true;
      button.disabled = true;

      this.updateStatus(
        "Enviando respuesta al programa..."
      );

      try {

        /*
         * IMPORTANTE:
         * respond(value) debe devolver una Promise.
         * Esta Promise debe resolverse únicamente cuando
         * el runtime reciba el mensaje input-accepted.
         */

        const response = await respond(value);

        if (
          answered ||
          !this.isCurrentExecution(
            currentSession,
            currentExecution
          )
        ) {

          return;

        }

        if (response !== true) {

          throw new Error(
            "El motor Python no confirmó la recepción de la respuesta."
          );

        }

        answered = true;

        cleanup();

        this.appendConsoleMessage(
          "> " + value,
          "input"
        );

        this.setExecutionState(
          "running",
          "Respuesta recibida. El programa continúa ejecutándose."
        );

      } catch (error) {

        if (
          answered ||
          !this.isCurrentExecution(
            currentSession,
            currentExecution
          )
        ) {

          return;

        }

        console.error(
          "ERROR AL ENVIAR INPUT():",
          error
        );

        /*
         * Si la confirmación falla o vence el tiempo
         * de espera, no se debe asumir que Python recibió
         * la respuesta. Se interrumpe la ejecución para
         * evitar dejar al estudiante en una espera inválida.
         */

        answered = true;

        cleanup();

        this.appendConsoleMessage(
          error.message ||
          "No fue posible confirmar la recepción de la respuesta.",
          "error"
        );

        this.setExecutionState(
          "running",
          "No se confirmó la respuesta. Interrumpiendo el programa..."
        );

        const runtime =
          window.ACADEMIA.PYTHON_RUNTIME;

        if (
          runtime &&
          typeof runtime.stop === "function"
        ) {

          try {

            runtime.stop();

          } catch (stopError) {

            console.error(
              "ERROR AL DETENER EL RUNTIME:",
              stopError
            );

          }

        }

      }

    };


    form.addEventListener(
      "submit",
      submitHandler
    );


    this.pendingInputElement = form;
    this.pendingInputCancel = cancelInput;

    output.appendChild(form);

    output.scrollTop = output.scrollHeight;

    this.setExecutionState(
      "waiting",
      "El programa está esperando tu respuesta."
    );

    input.focus();


    return cancelInput;

  },


  /* ========================================================
     COMPROBAR MOTOR PYTHON
     ======================================================== */

  checkRuntimeAvailability: function () {

    /*
     * H-01:
     * Se utiliza exactamente el mismo contrato que
     * updateExecutionButton() y runProgram().
     */

    const runtimeAvailable =
      this.isRuntimeAvailable();

    if (!runtimeAvailable) {

      this.updateExecutionButton();

      this.updateStatus(
        "El motor Python interactivo no está disponible."
      );

      return false;

    }

    /*
     * El botón solo se habilita cuando Blockly también
     * terminó de inicializarse correctamente y el código
     * Python pudo generarse.
     */

    this.updateExecutionButton();

    if (
      this.isBlocklyReady &&
      this.isPythonCodeValid
    ) {

      this.updateStatus(
        "Editor listo. Motor Python aislado disponible."
      );

    }

    return true;

  },


  /* ========================================================
     AGREGAR MENSAJE A LA CONSOLA
     ======================================================== */

  /* ========================================================
     EVALUACIÓN DEL RETO
     ======================================================== */

  // Datos del programa tal como estaba al pulsar Ejecutar.
  captureEvaluationData: function (code) {
    const roles = { text_print: "output" };
    const blocks = this.workspace
      .getAllBlocks(false)
      .filter(block => !block.isShadow() &&
        (typeof block.isEnabled !== "function" || block.isEnabled()));

    return {
      challenge: {
        topicId: this.currentTopicId,
        challengeId: this.currentChallengeId
      },
      source: { code: code },
      workspace: {
        available: true,
        blockCount: blocks.length,
        blockRoles: [...new Set(blocks.map(block => roles[block.type]).filter(Boolean))],
        // Tipo de dato conectado a cada bloque de salida.
        printedKinds: blocks
          .filter(block => block.type === "text_print")
          .map(block => {
            const value = block.getInputTargetBlock("TEXT");
            const type = value && value.type;
            return type === "math_number" ? "number" : type === "text" ? "text" : "other";
          })
      }
    };
  },

  showEvaluation: function (data, executionId, status, errorMessage) {
    const engine = window.ACADEMIA.EVALUATION_ENGINE;
    if (!engine || !data) {
      if (this.currentProgressAttemptId && window.ACADEMIA.PROGRESS) {
        window.ACADEMIA.PROGRESS.completeAttempt(this.currentProgressAttemptId, {
          executionStatus: status,
          evaluationStatus: "unavailable",
          passed: false,
          error: errorMessage || "Motor de evaluación no disponible."
        });
        this.currentProgressAttemptId = null;
      }
      return;
    }

    try {
      const { topicId, challengeId } = data.challenge;
      if (!engine.hasCriteria(topicId, challengeId)) {
        if (this.currentProgressAttemptId && window.ACADEMIA.PROGRESS) {
          window.ACADEMIA.PROGRESS.completeAttempt(this.currentProgressAttemptId, {
            executionStatus: status,
            evaluationStatus: "unavailable",
            passed: false,
            error: "El reto no tiene criterios de evaluación registrados."
          });
          this.currentProgressAttemptId = null;
        }
        return;
      }

      const evaluation = engine.evaluate({
        ...data,
        execution: {
          executionId: "execution-" + executionId,
          status: status,
          stdout: this.capturedStdout.join(""),
          stderr: this.capturedStderr.join(""),
          error: errorMessage || null,
          cancelled: status === "cancelled"
        }
      });

      // El error de Python ya aparece en la consola.
      const type = evaluation.passed ? "success"
        : evaluation.status === "error" ? "error" : "warning";
      const { title, message, guidance } = evaluation.feedback;

      this.appendEvaluationCard(type, title, message, guidance, evaluation.summary);

      if (this.currentProgressAttemptId && window.ACADEMIA.PROGRESS) {
        window.ACADEMIA.PROGRESS.completeAttempt(this.currentProgressAttemptId, {
          executionStatus: status,
          evaluationStatus: evaluation.status,
          passed: evaluation.passed === true,
          error: errorMessage || null
        });
        this.currentProgressAttemptId = null;
      }

      if (evaluation.passed === true) {
        this.showNextChallengeAction(false);
      } else if (window.ACADEMIA.PROGRESS) {
        const record = window.ACADEMIA.PROGRESS.getRecord(
          this.currentTopicId, this.currentChallengeId
        );
        if (!record.passed && record.attempts.length >= 3) {
          this.appendConsoleMessage(
            "Has realizado tres intentos. Puedes continuar con el siguiente reto y volver a este más adelante. Este reto seguirá pendiente.",
            "warning"
          );
          this.showNextChallengeAction(true);
        }
      }
      return evaluation;
    } catch (error) {
      console.error("ERROR AL EVALUAR EL RETO:", error);
      if (this.currentProgressAttemptId && window.ACADEMIA.PROGRESS) {
        window.ACADEMIA.PROGRESS.completeAttempt(this.currentProgressAttemptId, {
          executionStatus: status,
          evaluationStatus: "error",
          passed: false,
          error: error.message || String(error)
        });
        this.currentProgressAttemptId = null;
      }
      return null;
    }
  },

  showNextChallengeAction: function (recommendContinue) {
    const output = document.getElementById("editor-console-output");
    if (!output || output.querySelector("[data-next-challenge]")) return;

    const manager = window.ACADEMIA.CHALLENGE_MANAGER;
    const challenges = manager && manager.getChallengesByTopic
      ? manager.getChallengesByTopic(this.currentTopicId) : [];
    const ordered = [...challenges].sort((a, b) => Number(a.number) - Number(b.number));
    const index = ordered.findIndex(item => Number(item.id) === Number(this.currentChallengeId));
    const next = index >= 0 ? ordered[index + 1] : null;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-primary evaluation-next-button";
    button.dataset.nextChallenge = "true";
    button.textContent = next
      ? (recommendContinue ? "Continuar al siguiente reto →" : "Siguiente reto →")
      : "Volver a los temas";
    button.addEventListener("click", function () {
      if (next) {
        window.ACADEMIA.APP.openChallenge(Number(next.topicId), Number(next.levelId), Number(next.id));
      } else {
        window.ACADEMIA.APP.goTopics();
      }
    });
    output.appendChild(button);
    output.scrollTop = output.scrollHeight;
  },


  // Tarjeta de resultado: un tramo de la barra por cada requisito del reto.
  appendEvaluationCard: function (type, title, message, guidance, summary) {
    this.appendConsoleMessage(title, type);
    const output = document.getElementById("editor-console-output");
    const card = output && output.lastElementChild;
    if (!card) return;

    card.classList.add("evaluation-card");
    card.setAttribute("role", "status");
    const add = (tag, className, text) => {
      const node = document.createElement(tag);
      node.className = className;
      if (text) node.textContent = text;
      card.appendChild(node);
      return node;
    };
    if (message) add("p", "evaluation-card-text", message);
    if (guidance) add("p", "evaluation-card-text", guidance);
    if (summary && summary.total) {
      const bar = add("div", "evaluation-card-bar");
      bar.setAttribute("aria-hidden", "true");
      for (let i = 0; i < summary.total; i++) {
        const step = document.createElement("span");
        if (i < summary.passed) step.className = "is-done";
        bar.appendChild(step);
      }
      add("p", "evaluation-card-count",
        summary.passed + " de " + summary.total + " requisitos cumplidos");
    }
    output.scrollTop = output.scrollHeight;
  },


  appendConsoleMessage: function (message, type) {

    const output = document.getElementById(
      "editor-console-output"
    );

    if (!output || !output.isConnected) return;

    const emptyMessage =
      output.querySelector(
        ".editor-console-empty"
      );

    if (emptyMessage) {
      emptyMessage.remove();
    }

    const line = document.createElement("div");

    line.className =
      "editor-console-line editor-console-" +
      (type || "stdout");

    line.textContent = String(message ?? "");

    output.appendChild(line);

    output.scrollTop = output.scrollHeight;

  },


  /* ========================================================
     LIMPIAR CONSOLA
     ======================================================== */

  clearConsole: function () {

    const output = document.getElementById(
      "editor-console-output"
    );

    if (!output) return;

    if (
      this.pendingInputElement &&
      this.pendingInputElement.isConnected
    ) {

      this.appendConsoleMessage(
        "Responde la pregunta pendiente antes de limpiar la consola.",
        "warning"
      );

      return;

    }

    output.innerHTML = `

      <div class="editor-console-empty">

        <span>${window.ACADEMIA.ICONS.render("code")}</span>

        <p>
          Consola limpia. Ejecuta tu programa para ver los resultados.
        </p>

      </div>

    `;

    this.updateStatus(
      "Consola limpia."
    );

  },


  /* ========================================================
     CAMBIAR ESTADO DE EJECUCIÓN
     ======================================================== */

  setExecutionState: function (state, message) {

    const status = document.getElementById(
      "editor-status"
    );

    if (status) {
      status.dataset.state = state || "ready";
    }

    this.updateExecutionButton();

    if (message) {
      this.updateStatus(message);
    }

  },


  /* ========================================================
     EJECUTAR PROGRAMA PYTHON
     ======================================================== */

  runProgram: async function () {

    if (this.isExecuting) return;

    if (!this.isBlocklyReady || !this.workspace) {

      this.updateStatus(
        "El editor todavía no está disponible."
      );

      return;

    }

    /*
     * H-01:
     * La disponibilidad del runtime se comprueba
     * mediante el contrato centralizado.
     */

    if (!this.isRuntimeAvailable()) {

      this.updateStatus(
        "El motor Python interactivo no está disponible."
      );

      this.updateExecutionButton();

      return;

    }


    /*
     * H-02:
     * Nunca se ejecuta el texto de error mostrado en pantalla.
     * La generación debe haber terminado correctamente.
     */

    if (!this.isPythonCodeValid) {

      this.appendConsoleMessage(
        "No se puede ejecutar el programa porque ocurrió un error al generar el código Python. Revisa los bloques e inténtalo nuevamente.",
        "error"
      );

      this.updateStatus(
        "Corrige el error de generación antes de ejecutar."
      );

      this.updateExecutionButton();

      return;

    }


    const runtime =
      window.ACADEMIA.PYTHON_RUNTIME;


    const sessionId = this.sessionId;
    const executionId = ++this.executionId;


    const codeElement = document.getElementById(
      "editor-python-code"
    );

    const hasPlaceholder =
      codeElement &&
      codeElement.querySelector(
        ".editor-code-placeholder"
      );

    const code = hasPlaceholder
      ? ""
      : codeElement
        ? codeElement.textContent.trim()
        : "";

    if (!code) {

      this.appendConsoleMessage(
        "Tu programa está vacío. Agrega bloques antes de ejecutarlo.",
        "warning"
      );

      this.updateStatus(
        "Agrega instrucciones antes de ejecutar."
      );

      return;

    }


    this.isExecuting = true;

    this.currentProgressAttemptId = null;
    if (window.ACADEMIA.PROGRESS &&
        typeof window.ACADEMIA.PROGRESS.startAttempt === "function") {
      this.currentProgressAttemptId = window.ACADEMIA.PROGRESS.startAttempt(
        this.currentTopicId, this.currentLevelId, this.currentChallengeId, code
      );
    }

    if (this.pendingInputCancel) {

      this.pendingInputCancel();

    }

    this.pendingInputElement = null;
    this.pendingInputCancel = null;

    this.clearConsole();

    this.setExecutionState(
      "running",
      "Preparando el entorno Python aislado..."
    );

    this.appendConsoleMessage(
      "Iniciando programa...",
      "system"
    );


    this.capturedStdout = [];
    this.capturedStderr = [];
    let evaluationData = null;

    try {
      evaluationData = this.captureEvaluationData(code);
    } catch (error) {
      console.error("ERROR AL PREPARAR LA EVALUACIÓN:", error);
    }

    try {

      const result = await runtime.run(code);

      if (
        !this.isCurrentSession(sessionId) ||
        executionId !== this.executionId
      ) {

        return;

      }


      const evaluationStatus =
        result && (result.stopped || result.cancelled) ? "cancelled"
          : result && result.success ? "completed" : "error";

      this.showEvaluation(
        evaluationData,
        executionId,
        evaluationStatus,
        evaluationStatus === "error" && result ? result.message : null
      );

      if (result && result.stopped) {

        this.setExecutionState(
          "stopped",
          "Programa detenido. Puedes ejecutar otro programa."
        );

      } else if (result && result.success) {

        this.setExecutionState(
          "success",
          "Programa ejecutado correctamente."
        );

      } else {

        const message =
          result && result.message
            ? result.message
            : "El programa terminó con errores.";

        this.setExecutionState(
          "error",
          message
        );

      }

    } catch (error) {

      if (
        !this.isCurrentSession(sessionId) ||
        executionId !== this.executionId
      ) {

        return;

      }

      this.showEvaluation(
        evaluationData, executionId, "error", error.message || String(error)
      );

      console.error(
        "ERROR AL EJECUTAR EL PROGRAMA:",
        error
      );

      this.appendConsoleMessage(
        error.message || String(error),
        "error"
      );

      this.setExecutionState(
        "error",
        "No fue posible ejecutar el programa."
      );

    } finally {

      if (
        this.isCurrentSession(sessionId) &&
        executionId === this.executionId
      ) {

        this.isExecuting = false;

        if (this.pendingInputCancel) {

          this.pendingInputCancel();

        }

        this.pendingInputElement = null;
        this.pendingInputCancel = null;

        this.setExecutionState(
          this.getFinalState(),
          this.getFinalMessage()
        );

      }

    }

  },


  /* ========================================================
     ESTADO FINAL DE EJECUCIÓN
     ======================================================== */

  getFinalState: function () {

    const status = document.getElementById(
      "editor-status"
    );

    if (!status) return "ready";

    const currentState =
      status.dataset.state;

    if (
      currentState === "success" ||
      currentState === "stopped" ||
      currentState === "error"
    ) {

      return currentState;

    }

    return "ready";

  },


  getFinalMessage: function () {

    const statusMessage = document.getElementById(
      "editor-status-message"
    );

    return statusMessage
      ? statusMessage.textContent
      : "Editor listo.";

  },


  /* ========================================================
     DETENER PROGRAMA
     ======================================================== */

  stopProgram: function () {

    if (!this.isExecuting) return;

    const runtime =
      window.ACADEMIA.PYTHON_RUNTIME;

    if (!runtime) return;

    if (this.pendingInputCancel) {

      this.pendingInputCancel();

    }

    this.pendingInputElement = null;
    this.pendingInputCancel = null;

    this.updateStatus(
      "Interrumpiendo programa Python..."
    );

    this.setExecutionState(
      "running",
      "Interrumpiendo programa Python..."
    );

    try {

      const stopped = runtime.stop();

      if (!stopped) {

        this.updateStatus(
          "Se está finalizando la ejecución..."
        );

      }

    } catch (error) {

      console.error(
        "ERROR AL DETENER EL PROGRAMA:",
        error
      );

      this.updateStatus(
        "Se produjo un problema al detener el programa."
      );

    }

  },


  /* ========================================================
     NAVEGACIÓN
     ======================================================== */

  bindNavigation: function (sessionId) {

    const backButton = document.getElementById("editor-back-challenge");

    const returnToChallenge = () => {

      if (sessionId !== this.sessionId) return;

      const hasBlocks = Boolean(
        this.workspace &&
        this.workspace.getAllBlocks(false).some(block => !block.isShadow())
      );
      const needsConfirmation = this.isExecuting || hasBlocks;

      if (needsConfirmation) {
        const message = this.isExecuting
          ? "Hay un programa en ejecución. Al salir se detendrá y se perderán los bloques. ¿Deseas continuar?"
          : "Si sales ahora se perderán los bloques de este reto. ¿Deseas volver a los temas?";
        if (!window.confirm(message)) return;
      }

      if (this.isExecuting) this.stopProgram();

      const appController = window.ACADEMIA.APP;
      if (appController && typeof appController.goTopics === "function") {
        appController.goTopics();
      } else {
        this.dispose();
        console.error("No se encontró la función para regresar a los temas.");
      }

    };


    if (backButton) {

      backButton.addEventListener(
        "click",
        returnToChallenge
      );

    }


    const inlineRunButton = document.getElementById("editor-run-inline");
    if (inlineRunButton) {
      inlineRunButton.addEventListener("click", () => {
        if (sessionId !== this.sessionId) return;
        if (this.isExecuting) this.stopProgram();
        else this.runProgram();
      });
    }

    const progressButtons = document.querySelectorAll("[data-progress-challenge]");
    progressButtons.forEach(button => {
      button.addEventListener("click", () => {
        if (sessionId !== this.sessionId) return;
        const nextChallengeId = Number(button.dataset.progressChallenge);
        const nextLevelId = Number(button.dataset.progressLevel);
        if (nextChallengeId === Number(this.currentChallengeId)) return;
        const hasBlocks = Boolean(this.workspace && this.workspace.getAllBlocks(false).some(block => !block.isShadow()));
        if (this.isExecuting || hasBlocks) {
          const message = this.isExecuting
            ? "Hay un programa en ejecución. Al cambiar de reto se detendrá y se perderán los bloques. ¿Deseas continuar?"
            : "Si cambias de reto se perderán los bloques actuales. ¿Deseas continuar?";
          if (!window.confirm(message)) return;
        }
        if (this.isExecuting) this.stopProgram();
        const appController = window.ACADEMIA.APP;
        if (appController && typeof appController.openChallenge === "function") {
          appController.openChallenge(Number(this.currentTopicId), nextLevelId, nextChallengeId);
        }
      });
    });

    const consoleClear = document.getElementById(
      "editor-console-clear"
    );

    if (consoleClear) {

      consoleClear.addEventListener(
        "click",
        () => {

          if (sessionId !== this.sessionId) return;

          this.clearConsole();

        }
      );

    }

  },


  /* ========================================================
     CONTROLES DEL EDITOR
     ======================================================== */

  bindEditorActions: function (sessionId) {

    const undo = document.getElementById(
      "editor-undo"
    );

    const redo = document.getElementById(
      "editor-redo"
    );

    const center = document.getElementById(
      "editor-center"
    );

    const clear = document.getElementById(
      "editor-clear"
    );


    if (undo) {

      undo.addEventListener("click", () => {

        if (sessionId !== this.sessionId) return;

        if (this.workspace) {
          this.workspace.undo(false);
        }

      });

    }


    if (redo) {

      redo.addEventListener("click", () => {

        if (sessionId !== this.sessionId) return;

        if (this.workspace) {
          this.workspace.undo(true);
        }

      });

    }


    if (center) {

      center.addEventListener("click", () => {

        if (sessionId !== this.sessionId) return;

        if (this.workspace) {
          this.workspace.scrollCenter();
        }

      });

    }


    if (clear) {

      clear.addEventListener("click", () => {

        if (sessionId !== this.sessionId) return;

        if (!this.workspace) return;

        const confirmed = window.confirm(
          "¿Deseas eliminar todos los bloques del programa?"
        );

        if (confirmed) {

          this.workspace.clear();

          this.updateStatus(
            "Espacio de programación limpio."
          );

        }

      });

    }

  },


  /* ========================================================
     ACTUALIZAR ESTADO
     ======================================================== */

  updateStatus: function (message) {

    const element = document.getElementById(
      "editor-status-message"
    );

    if (element) {
      element.textContent = message;
    }

  },


  /* ========================================================
     MOSTRAR ERROR DE BLOCKLY
     ======================================================== */

  showError: function (message) {

    const container = document.getElementById(
      "blockly-workspace"
    );

    if (container) {

      container.classList.add(
        "editor-loading-message"
      );

      container.textContent =
        "No fue posible iniciar el editor: " + message;

      container.style.padding = "25px";

      container.style.color = "#b91c1c";

    }

    this.updateStatus(
      "Error: " + message
    );

  },


  /* ========================================================
     LIBERAR ESPACIO DE TRABAJO Y EJECUCIÓN
     ======================================================== */

  dispose: function () {

    /*
     * Invalidar primero la sesión y la ejecución.
     */

    this.sessionId++;

    this.executionId++;

    this.isExecuting = false;
    this.isBlocklyReady = false;
    this.isPythonCodeValid = false;


    /*
     * Retirar el formulario antes de destruir el runtime.
     */

    if (this.pendingInputCancel) {

      try {

        this.pendingInputCancel();

      } catch (error) {

        console.warn(
          "No fue posible cancelar la entrada pendiente:",
          error
        );

      }

    } else if (this.pendingInputElement) {

      try {

        this.pendingInputElement.remove();

      } catch (error) {

        console.warn(
          "No fue posible retirar el formulario de entrada:",
          error
        );

      }

    }

    this.pendingInputElement = null;
    this.pendingInputCancel = null;


    /*
     * Retirar listener de redimensionamiento.
     */

    if (this.resizeHandler) {
      window.removeEventListener("resize", this.resizeHandler);
      this.resizeHandler = null;
    }

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }


    /*
     * Liberar Blockly.
     */

    if (this.workspace) {

      try {

        this.workspace.dispose();

      } catch (error) {

        console.warn(
          "No fue posible liberar Blockly:",
          error
        );

      }

      this.workspace = null;

    }


    /*
     * H-04:
     * Intentar detener y liberar el runtime sin permitir
     * que un fallo interrumpa la desconexión de callbacks.
     */

    const runtime =
      window.ACADEMIA.PYTHON_RUNTIME;

    if (runtime) {

      try {

        if (typeof runtime.dispose === "function") {

          runtime.dispose();

        } else if (typeof runtime.stop === "function") {

          runtime.stop();

        }

      } catch (error) {

        console.warn(
          "No fue posible liberar correctamente el runtime Python:",
          error
        );

      } finally {

        /*
         * Desconectar cada callback de forma independiente.
         * Si uno falla, el otro todavía se intenta desconectar.
         */

        if (
          typeof runtime.setOutputHandler === "function"
        ) {

          try {

            runtime.setOutputHandler(null);

          } catch (error) {

            console.warn(
              "No fue posible desconectar el callback de salida:",
              error
            );

          }

        }

        if (
          typeof runtime.setInputHandler === "function"
        ) {

          try {

            runtime.setInputHandler(null);

          } catch (error) {

            console.warn(
              "No fue posible desconectar el callback de entrada:",
              error
            );

          }

        }

      }

    }

  }

};


/* ==========================================================
   FIN DEL EDITOR
   ========================================================== */
