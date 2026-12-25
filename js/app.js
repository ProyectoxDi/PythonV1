
/* ==========================================================
   ACADEMIA PYTHON
   CONTROLADOR PRINCIPAL
   NAVEGACIÓN DE LA APLICACIÓN
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};


/* ==========================================================
   GESTIÓN DEL CICLO DE VIDA DEL EDITOR
   ========================================================== */

function disposeEditorSessionIfNeeded() {

  const editor = window.ACADEMIA.EDITOR;

  if (
    !editor ||
    typeof editor.dispose !== "function"
  ) {
    return;
  }

  /*
   * La consola identifica que se ha renderizado
   * la pantalla del editor, incluso si Blockly
   * todavía está inicializándose.
   */

  const hasEditorScreen = Boolean(
    document.getElementById("editor-console-output")
  );

  const hasWorkspace = Boolean(editor.workspace);

  const isExecuting = Boolean(editor.isExecuting);

  const hasPendingInput = Boolean(
    editor.pendingInputElement ||
    editor.pendingInputCancel
  );

  const hasResizeHandler = Boolean(editor.resizeHandler);

  const hasActiveSession =
    hasEditorScreen ||
    hasWorkspace ||
    isExecuting ||
    hasPendingInput ||
    hasResizeHandler;

  if (!hasActiveSession) {
    return;
  }

  console.log(
    "ACADEMIA PYTHON: Finalizando sesión del editor..."
  );

  editor.dispose();

  console.log(
    "ACADEMIA PYTHON: Sesión del editor finalizada."
  );

}


/* ==========================================================
   CONTROLADOR PRINCIPAL
   ========================================================== */

window.ACADEMIA.APP = {

  /* ========================================================
     ESTADO ACTUAL
     ======================================================== */

  state: {

    currentScreen: "home",

    topicId: null,

    levelId: null,

    challengeId: null

  },


  /* ========================================================
     INICIALIZACIÓN
     ======================================================== */

  initialize: function () {

    console.log("====================================");

    console.log("ACADEMIA PYTHON");

    console.log("Inicializando aplicación...");

    console.log(
      "Versión:",
      window.ACADEMIA.CONFIG.version
    );


    /* NAVEGACIÓN DEL LOGOTIPO */

    document.addEventListener("click", function (event) {

      const target = event.target;

      if (!target || typeof target.closest !== "function") {
        return;
      }

      const brandButton = target.closest("#brand-home");

      if (brandButton) {

        window.ACADEMIA.APP.goHome();

      }

    });


    /* PANTALLA INICIAL */

    this.goHome();


    console.log("Aplicación iniciada correctamente.");

    console.log("====================================");

  },


  /* ========================================================
     INICIO
     ======================================================== */

  goHome: function () {

    window.ACADEMIA.ACADEMY?.unbindHeaderAuth?.();
    disposeEditorSessionIfNeeded();

    this.state = {

      currentScreen: "home",

      topicId: null,

      levelId: null,

      challengeId: null

    };

    window.ACADEMIA.HOME.render();

    this.scrollToTop();

  },


  /* ========================================================
     CATÁLOGO DE TEMAS
     ======================================================== */

  goTopics: function () {

    window.ACADEMIA.ACADEMY?.unbindHeaderAuth?.();

    if (
      (this.state.currentScreen === "challenge" || this.state.currentScreen === "editor") &&
      window.ACADEMIA.PROGRESS
    ) {
      window.ACADEMIA.PROGRESS.markAbandoned(
        this.state.topicId,
        this.state.challengeId
      );
    }

    disposeEditorSessionIfNeeded();

    this.state = {

      currentScreen: "topics",

      topicId: null,

      levelId: null,

      challengeId: null

    };

    window.ACADEMIA.ACADEMY.renderTopics();

    this.scrollToTop();

  },


  /* ========================================================
     ABRIR UN TEMA
     ======================================================== */

  openTopic: function (topicId) {

    const topic = window.ACADEMIA.TOPICS.find(
      item => Number(item.id) === Number(topicId)
    );
    const manager = window.ACADEMIA.CHALLENGE_MANAGER;

    if (!topic || !manager || typeof manager.getChallengesByTopic !== "function") {
      console.error("El tema o el administrador de retos no está disponible.");
      this.goTopics();
      return;
    }

    const challenges = manager.getChallengesByTopic(topicId)
      .sort((a, b) => Number(a.number) - Number(b.number));

    if (!challenges.length) {
      console.error("El tema no contiene retos disponibles.");
      this.goTopics();
      return;
    }

    const firstChallenge = challenges.find(
      challenge => Number(challenge.number) === 1
    );

    if (!firstChallenge) {
      console.error("El tema no tiene registrado su reto número 1.");
      this.goTopics();
      return;
    }

    this.openChallenge(
      Number(firstChallenge.topicId),
      Number(firstChallenge.levelId),
      Number(firstChallenge.id)
    );

  },


  /* ========================================================
     ABRIR UN NIVEL
     ======================================================== */

  openLevel: function (topicId, levelId) {

    const topic = window.ACADEMIA.TOPICS.find(
      item => item.id === topicId
    );

    const level = window.ACADEMIA.ACADEMY.levels.find(
      item => item.id === levelId
    );


    if (!topic || !level) {

      console.error("El tema o nivel solicitado no existe.");

      this.goTopics();

      return;

    }

    disposeEditorSessionIfNeeded();

    this.state = {

      currentScreen: "challenges",

      topicId: topicId,

      levelId: levelId,

      challengeId: null

    };


    window.ACADEMIA.ACADEMY.renderChallenges(
      topicId,
      levelId
    );

    this.scrollToTop();

  },


  /* ========================================================
     ABRIR UN RETO
     ======================================================== */

  openChallenge: function (
    topicId,
    levelId,
    challengeId
  ) {

    const topic = window.ACADEMIA.TOPICS.find(
      item => Number(item.id) === Number(topicId)
    );

    const level = window.ACADEMIA.ACADEMY.levels.find(
      item => Number(item.id) === Number(levelId)
    );

    const manager = window.ACADEMIA.CHALLENGE_MANAGER;
    const challenge = manager && typeof manager.getChallenge === "function"
      ? manager.getChallenge(topicId, challengeId)
      : null;

    const validChallenge = Boolean(
      challenge &&
      Number(challenge.topicId) === Number(topicId) &&
      Number(challenge.levelId) === Number(levelId)
    );


    if (!topic || !level || !validChallenge) {

      console.error("El reto solicitado no existe.");

      this.goTopics();

      return;

    }

    if (
      (this.state.currentScreen === "challenge" || this.state.currentScreen === "editor") &&
      Number(this.state.topicId) === Number(topicId) &&
      Number(this.state.challengeId) !== Number(challengeId) &&
      window.ACADEMIA.PROGRESS
    ) {
      window.ACADEMIA.PROGRESS.markAbandoned(
        this.state.topicId,
        this.state.challengeId
      );
    }

    disposeEditorSessionIfNeeded();

    this.state = {

      currentScreen: "editor",

      topicId: Number(topicId),

      levelId: Number(levelId),

      challengeId: Number(challengeId)

    };

    const editor = window.ACADEMIA.EDITOR;
    if (!editor || typeof editor.initialize !== "function") {
      console.error("El editor no está disponible.");
      this.goTopics();
      return;
    }

    editor.initialize(
      Number(topicId),
      Number(levelId),
      Number(challengeId)
    );

    this.scrollToTop();

  },


  /* ========================================================
     DESPLAZAMIENTO AL INICIO
     ======================================================== */

  scrollToTop: function () {

    window.scrollTo({

      top: 0,

      behavior: "smooth"

    });

  }

};
