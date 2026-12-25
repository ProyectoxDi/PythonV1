/* ==========================================================
   ACADEMIA PYTHON
   CONFIGURACIÓN GENERAL
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.CONFIG = {

  name: "Academia Python",

  version: "1.0.0",

  description:
    "Plataforma educativa para aprender programación mediante bloques visuales y Python.",

  language: "es",

  ageRange: {

    minimum: 8,

    maximum: 14

  },

  curriculum: {

    totalTopics: 30,

    challengesPerTopic: 10,

    totalChallenges: 300

  },

  technologies: {

    interface: "HTML5",

    styles: "CSS3",

    programming: "JavaScript",

    visualEditor: "Google Blockly",

    pythonRuntime: "Pyodide",

    storage: "localStorage (copia temporal) + Google Drive API"

  }

};