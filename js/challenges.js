/* ==========================================================================
   ACADEMIA PYTHON
   ADMINISTRADOR GENERAL DEL BANCO DE RETOS
   Archivo: js/challenges.js

   Responsabilidades:
   - Administrar los 300 retos.
   - Consultar retos por tema y nivel.
   - Consultar retos individuales.
   - Validar la estructura del banco.
   - Detectar duplicados y datos faltantes.
   - Proteger los datos originales.
   - Normalizar los datos entregados al resto de módulos.
   ========================================================================== */

window.ACADEMIA = window.ACADEMIA || {};


/* ==========================================================================
   CONFIGURACIÓN
   ========================================================================== */

window.ACADEMIA.CHALLENGE_MANAGER = (function () {

  "use strict";

  const TOTAL_TOPICS = 30;
  const CHALLENGES_PER_TOPIC = 10;
  const TOTAL_LEVELS = 5;
  const CHALLENGES_PER_LEVEL = 2;

  const EXPECTED_TOTAL =
    TOTAL_TOPICS * CHALLENGES_PER_TOPIC;


  /* ==========================================================================
     BANCO DE DATOS
     ========================================================================== */

  function getDatabase() {

    const database = window.ACADEMIA.CHALLENGES;

    return Array.isArray(database) ? database : [];

  }


  /* ==========================================================================
     COMPROBACIÓN DE OBJETOS
     ========================================================================== */

  function isValidObject(value) {

    return (
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value)
    );

  }


  /* ==========================================================================
     NORMALIZACIÓN DE IDENTIFICADORES
     ========================================================================== */

  function normalizeId(value) {

    if (
      typeof value !== "number" &&
      typeof value !== "string"
    ) {
      return null;
    }

    if (
      typeof value === "string" &&
      value.trim() === ""
    ) {
      return null;
    }

    const number = Number(value);

    if (!Number.isSafeInteger(number)) {
      return null;
    }

    return number;

  }


  /* ==========================================================================
     COPIA SEGURA DE REGISTROS
     ========================================================================== */

  function cloneValue(value) {

    if (value === undefined) {
      return undefined;
    }

    if (value === null || typeof value !== "object") {
      return value;
    }

    return JSON.parse(JSON.stringify(value));

  }


  function cloneChallenge(challenge) {

    if (!isValidObject(challenge)) {
      return null;
    }

    try {

      const copy = cloneValue(challenge);

      /*
       * Un array vacío representa un espacio de trabajo vacío.
       * Se entrega como null para mantener un contrato uniforme.
       *
       * La normalización solo afecta a la copia.
       * El banco original permanece intacto.
       */

      if (
        Array.isArray(copy.initialBlocks) &&
        copy.initialBlocks.length === 0
      ) {

        copy.initialBlocks = null;

      }

      return copy;

    } catch (error) {

      console.error(
        "Academia Python: no se pudo copiar un reto.",
        error
      );

      return null;

    }

  }


  /* ==========================================================================
     VALIDACIÓN DE TEXTOS
     ========================================================================== */

  function isValidText(value) {

    return (
      typeof value === "string" &&
      value.trim().length > 0
    );

  }


  /* ==========================================================================
     VALIDACIÓN DE LISTAS DE TEXTOS
     ========================================================================== */

  function isValidTextArray(value) {

    return (
      Array.isArray(value) &&
      value.length > 0 &&
      value.every(function (item) {
        return isValidText(item);
      })
    );

  }


  /* ==========================================================================
     VALIDACIÓN DE CATEGORÍAS
     ========================================================================== */

  function isValidCategories(value) {

    if (
      !Array.isArray(value) ||
      value.length === 0
    ) {
      return false;
    }

    return value.every(function (category) {

      return (
        typeof category === "string" &&
        category.trim().length > 0
      );

    });

  }


  /* ==========================================================================
     NORMALIZACIÓN DE CATEGORÍAS PARA COMPARACIÓN
     ========================================================================== */

  function normalizeCategory(value) {

    if (typeof value !== "string") {
      return "";
    }

    return value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  }


  /* ==========================================================================
     VALIDACIÓN DE SERIALIZACIÓN BLOCKLY
     ========================================================================== */

  function isValidBlocklySerialization(value) {

    /*
     * null y undefined representan un espacio de trabajo vacío.
     */

    if (
      value === null ||
      value === undefined
    ) {
      return true;
    }


    /*
     * Un array vacío también se acepta como espacio vacío
     * por compatibilidad con los registros existentes.
     */

    if (Array.isArray(value)) {

      return value.length === 0;

    }


    /*
     * La serialización de Blockly debe ser un objeto.
     */

    if (!isValidObject(value)) {
      return false;
    }


    /*
     * La serialización debe contener el objeto blocks.
     */

    if (!isValidObject(value.blocks)) {
      return false;
    }


    /*
     * El objeto blocks debe contener un array de bloques.
     */

    if (!Array.isArray(value.blocks.blocks)) {
      return false;
    }


    /*
     * Si existe languageVersion, debe ser un entero no negativo.
     */

    if (
      value.blocks.languageVersion !== undefined &&
      (
        !Number.isInteger(value.blocks.languageVersion) ||
        value.blocks.languageVersion < 0
      )
    ) {
      return false;
    }


    /*
     * Si existen variables, deben estar representadas
     * mediante un array.
     */

    if (
      value.variables !== undefined &&
      !Array.isArray(value.variables)
    ) {
      return false;
    }


    return true;

  }


  /* ==========================================================================
     NORMALIZACIÓN DE REGISTROS PARA ENTREGA
     ========================================================================== */

  function normalizeChallenge(challenge) {

    return cloneChallenge(challenge);

  }


  /* ==========================================================================
     OBTENER TODOS LOS RETOS
     ========================================================================== */

  function getAll() {

    return getDatabase()

      .filter(function (challenge) {
        return isValidObject(challenge);
      })

      .slice()

      .sort(function (a, b) {

        const topicA = normalizeId(a.topicId);
        const topicB = normalizeId(b.topicId);

        if (topicA !== topicB) {
          return (topicA ?? 0) - (topicB ?? 0);
        }

        const numberA = normalizeId(a.number);
        const numberB = normalizeId(b.number);

        return (numberA ?? 0) - (numberB ?? 0);

      })

      .map(normalizeChallenge)

      .filter(function (challenge) {
        return challenge !== null;
      });

  }


  /* ==========================================================================
     BUSCAR UN RETO INDIVIDUAL
     ========================================================================== */

  function getChallenge(topicId, challengeId) {

    const topic = normalizeId(topicId);
    const challenge = normalizeId(challengeId);

    if (
      topic === null ||
      challenge === null
    ) {
      return null;
    }

    const result = getDatabase().find(function (item) {

      return (
        isValidObject(item) &&
        normalizeId(item.topicId) === topic &&
        normalizeId(item.id) === challenge
      );

    });

    return result
      ? normalizeChallenge(result)
      : null;

  }


  /* ==========================================================================
     OBTENER LOS RETOS DE UN TEMA
     ========================================================================== */

  function getChallengesByTopic(topicId) {

    const topic = normalizeId(topicId);

    if (
      topic === null ||
      topic < 1 ||
      topic > TOTAL_TOPICS
    ) {
      return [];
    }

    return getDatabase()

      .filter(function (item) {

        return (
          isValidObject(item) &&
          normalizeId(item.topicId) === topic
        );

      })

      .slice()

      .sort(function (a, b) {

        return (
          (normalizeId(a.number) ?? 0) -
          (normalizeId(b.number) ?? 0)
        );

      })

      .map(normalizeChallenge)

      .filter(function (challenge) {
        return challenge !== null;
      });

  }


  /* ==========================================================================
     OBTENER LOS RETOS DE UN NIVEL
     ========================================================================== */

  function getChallengesByLevel(topicId, levelId) {

    const topic = normalizeId(topicId);
    const level = normalizeId(levelId);

    if (
      topic === null ||
      level === null
    ) {
      return [];
    }

    if (
      topic < 1 ||
      topic > TOTAL_TOPICS ||
      level < 1 ||
      level > TOTAL_LEVELS
    ) {
      return [];
    }

    return getDatabase()

      .filter(function (item) {

        return (
          isValidObject(item) &&
          normalizeId(item.topicId) === topic &&
          normalizeId(item.levelId) === level
        );

      })

      .slice()

      .sort(function (a, b) {

        return (
          (normalizeId(a.number) ?? 0) -
          (normalizeId(b.number) ?? 0)
        );

      })

      .map(normalizeChallenge)

      .filter(function (challenge) {
        return challenge !== null;
      });

  }


  /* ==========================================================================
     OBTENER INFORMACIÓN GENERAL DE UN TEMA
     ========================================================================== */

  function getTopicInfo(topicId) {

    const topic = normalizeId(topicId);

    if (
      topic === null ||
      topic < 1 ||
      topic > TOTAL_TOPICS
    ) {
      return null;
    }

    const challenges = getChallengesByTopic(topic);

    const levels = [];

    for (
      let level = 1;
      level <= TOTAL_LEVELS;
      level++
    ) {

      const levelChallenges =
        getChallengesByLevel(topic, level);

      levels.push({

        id: level,

        challengeCount: levelChallenges.length,

        challenges: levelChallenges

      });

    }

    return {

      topicId: topic,

      challengeCount: challenges.length,

      levelCount: levels.length,

      levels: levels,

      challenges: challenges

    };

  }


  /* ==========================================================================
     VALIDAR LA ESTRUCTURA DE UN RETO
     ========================================================================== */

  function validateChallengeFields(challenge, position, errors) {

    const topicId = normalizeId(challenge.topicId);
    const challengeId = normalizeId(challenge.id);
    const levelId = normalizeId(challenge.levelId);
    const number = normalizeId(challenge.number);

    const label =
      "Registro " + position;


    /* ----------------------------------------------------------------------
       IDENTIFICADORES
       ---------------------------------------------------------------------- */

    if (
      topicId === null ||
      topicId < 1 ||
      topicId > TOTAL_TOPICS
    ) {

      errors.push(
        label + ": topicId inválido."
      );

    }

    if (
      challengeId === null ||
      challengeId < 1 ||
      challengeId > CHALLENGES_PER_TOPIC
    ) {

      errors.push(
        label + ": identificador de reto inválido."
      );

    }

    if (
      number === null ||
      number < 1 ||
      number > CHALLENGES_PER_TOPIC
    ) {

      errors.push(
        label + ": número de reto inválido."
      );

    }

    if (
      challengeId !== null &&
      number !== null &&
      challengeId !== number
    ) {

      errors.push(
        label +
        ": el identificador no coincide con el número del reto."
      );

    }


    /* ----------------------------------------------------------------------
       NIVEL
       ---------------------------------------------------------------------- */

    if (
      levelId === null ||
      levelId < 1 ||
      levelId > TOTAL_LEVELS
    ) {

      errors.push(
        label + ": levelId inválido."
      );

    }

    if (
      number !== null &&
      number >= 1 &&
      number <= CHALLENGES_PER_TOPIC &&
      levelId !== null &&
      levelId >= 1 &&
      levelId <= TOTAL_LEVELS
    ) {

      const expectedLevel = Math.ceil(
        number / CHALLENGES_PER_LEVEL
      );

      if (levelId !== expectedLevel) {

        errors.push(
          label +
          ": el nivel no corresponde al número del reto."
        );

      }

    }


    /* ----------------------------------------------------------------------
       TEXTOS OBLIGATORIOS
       ---------------------------------------------------------------------- */

    [
      "title",
      "objective",
      "statement",
      "expectedBehavior"

    ].forEach(function (field) {

      if (!isValidText(challenge[field])) {

        errors.push(
          label +
          ": el campo " + field +
          " está vacío o no contiene un texto válido."
        );

      }

    });


    /* ----------------------------------------------------------------------
       INSTRUCCIONES
       ---------------------------------------------------------------------- */

    if (!isValidTextArray(challenge.instructions)) {

      errors.push(
        label +
        ": instructions debe ser un array con textos no vacíos."
      );

    }


    /* ----------------------------------------------------------------------
       PISTAS
       ---------------------------------------------------------------------- */

    if (!isValidTextArray(challenge.hints)) {

      errors.push(
        label +
        ": hints debe ser un array con textos no vacíos."
      );

    }


    /* ----------------------------------------------------------------------
       CATEGORÍAS PERMITIDAS
       ---------------------------------------------------------------------- */

    if (!isValidCategories(challenge.allowedCategories)) {

      errors.push(
        label +
        ": allowedCategories debe contener categorías de texto válidas."
      );

    } else {

      /*
       * Las categorías se normalizan únicamente para comparar.
       * No se modifica el valor original.
       */

      const normalizedCategories =
        challenge.allowedCategories.map(normalizeCategory);

      const uniqueCategories =
        new Set(normalizedCategories);

      if (
        uniqueCategories.size !==
        normalizedCategories.length
      ) {

        errors.push(
          label +
          ": allowedCategories contiene categorías duplicadas."
        );

      }

    }


    /* ----------------------------------------------------------------------
       BLOQUES INICIALES DE BLOCKLY
       ---------------------------------------------------------------------- */

    if (
      !isValidBlocklySerialization(challenge.initialBlocks)
    ) {

      errors.push(
        label +
        ": initialBlocks no contiene una serialización Blockly válida."
      );

    }


    /* ----------------------------------------------------------------------
       CRITERIOS DE ÉXITO OPCIONALES
       ---------------------------------------------------------------------- */

    if (challenge.successCriteria !== undefined) {

      if (!isValidTextArray(challenge.successCriteria)) {

        errors.push(
          label +
          ": successCriteria debe ser un array de textos no vacíos."
        );

      }

    }

  }


  /* ==========================================================================
     VALIDACIÓN INTERNA DEL BANCO
     ========================================================================== */

  function validateDatabase() {

    const database = getDatabase();

    const errors = [];
    const warnings = [];

    const challengeIds = new Set();

    const topicCounts = Object.create(null);
    const levelCounts = Object.create(null);
    const topicNumbers = Object.create(null);


    /* ----------------------------------------------------------------------
       CANTIDAD TOTAL
       ---------------------------------------------------------------------- */

    if (database.length !== EXPECTED_TOTAL) {

      errors.push(
        "Se esperaban " + EXPECTED_TOTAL +
        " retos, pero se encontraron " +
        database.length + "."
      );

    }


    /* ----------------------------------------------------------------------
       VALIDAR CADA REGISTRO
       ---------------------------------------------------------------------- */

    database.forEach(function (challenge, index) {

      const position = index + 1;

      if (!isValidObject(challenge)) {

        errors.push(
          "El registro " + position +
          " no contiene un objeto válido."
        );

        return;

      }


      validateChallengeFields(
        challenge,
        position,
        errors
      );


      const topicId = normalizeId(challenge.topicId);
      const challengeId = normalizeId(challenge.id);
      const levelId = normalizeId(challenge.levelId);
      const number = normalizeId(challenge.number);


      /*
       * Solo se contabilizan temas dentro del rango curricular.
       */

      if (
        topicId === null ||
        topicId < 1 ||
        topicId > TOTAL_TOPICS
      ) {
        return;
      }


      topicCounts[topicId] =
        (topicCounts[topicId] || 0) + 1;


      /*
       * Detectar duplicados por tema e identificador.
       */

      if (
        challengeId !== null &&
        challengeId >= 1 &&
        challengeId <= CHALLENGES_PER_TOPIC
      ) {

        const uniqueKey =
          topicId + "-" + challengeId;

        if (challengeIds.has(uniqueKey)) {

          errors.push(
            "Identificador duplicado: tema " +
            topicId + ", reto " + challengeId + "."
          );

        } else {

          challengeIds.add(uniqueKey);

        }

      }


      /*
       * Registrar números válidos para comprobar faltantes.
       */

      if (
        number !== null &&
        number >= 1 &&
        number <= CHALLENGES_PER_TOPIC
      ) {

        if (!topicNumbers[topicId]) {
          topicNumbers[topicId] = new Set();
        }

        topicNumbers[topicId].add(number);

      }


      /*
       * Contabilizar niveles válidos.
       */

      if (
        levelId !== null &&
        levelId >= 1 &&
        levelId <= TOTAL_LEVELS
      ) {

        const levelKey =
          topicId + "-" + levelId;

        levelCounts[levelKey] =
          (levelCounts[levelKey] || 0) + 1;

      }

    });


    /* ----------------------------------------------------------------------
       VERIFICAR LOS 30 TEMAS
       ---------------------------------------------------------------------- */

    for (
      let topic = 1;
      topic <= TOTAL_TOPICS;
      topic++
    ) {

      const count =
        topicCounts[topic] || 0;

      if (count !== CHALLENGES_PER_TOPIC) {

        errors.push(
          "El tema " + topic +
          " tiene " + count +
          " retos; se esperaban " +
          CHALLENGES_PER_TOPIC + "."
        );

      }


      /*
       * Verificar los cinco niveles de cada tema.
       */

      for (
        let level = 1;
        level <= TOTAL_LEVELS;
        level++
      ) {

        const levelKey =
          topic + "-" + level;

        const levelCount =
          levelCounts[levelKey] || 0;

        if (levelCount !== CHALLENGES_PER_LEVEL) {

          errors.push(
            "El tema " + topic +
            ", nivel " + level +
            " tiene " + levelCount +
            " retos; se esperaban " +
            CHALLENGES_PER_LEVEL + "."
          );

        }

      }


      /*
       * Verificar que existan los números del 1 al 10.
       */

      const numbers =
        topicNumbers[topic] || new Set();

      for (
        let number = 1;
        number <= CHALLENGES_PER_TOPIC;
        number++
      ) {

        if (!numbers.has(number)) {

          errors.push(
            "Falta el reto número " +
            number + " en el tema " + topic + "."
          );

        }

      }

    }


    /* ----------------------------------------------------------------------
       RESULTADO
       ---------------------------------------------------------------------- */

    return {

      valid: errors.length === 0,

      totalChallenges: database.length,

      expectedChallenges: EXPECTED_TOTAL,

      totalTopics: Object.keys(topicCounts).length,

      expectedTopics: TOTAL_TOPICS,

      errors: errors,

      warnings: warnings

    };

  }


  /* ==========================================================================
     VALIDACIÓN PÚBLICA DEL BANCO
     ========================================================================== */

  function validate() {

    const result = validateDatabase();

    if (result.valid) {

      console.info(
        "ACADEMIA PYTHON: Banco de retos validado correctamente.",
        result
      );

    } else {

      console.error(
        "ACADEMIA PYTHON: Se encontraron errores en el banco de retos.",
        result
      );

    }

    return result;

  }


  /* ==========================================================================
     ESTADÍSTICAS DEL BANCO
     ========================================================================== */

  function getStats() {

    const database = getDatabase();

    const topics = new Set();

    database.forEach(function (challenge) {

      if (!isValidObject(challenge)) {
        return;
      }

      const topicId = normalizeId(challenge.topicId);

      if (
        topicId !== null &&
        topicId >= 1 &&
        topicId <= TOTAL_TOPICS
      ) {

        topics.add(topicId);

      }

    });


    const validation = validateDatabase();

    return {

      totalChallenges: database.length,

      expectedChallenges: EXPECTED_TOTAL,

      totalTopics: topics.size,

      expectedTopics: TOTAL_TOPICS,

      totalLevels: TOTAL_LEVELS,

      challengesPerTopic: CHALLENGES_PER_TOPIC,

      challengesPerLevel: CHALLENGES_PER_LEVEL,

      valid: validation.valid,

      completed: (
        database.length === EXPECTED_TOTAL &&
        validation.valid
      )

    };

  }


  /* ==========================================================================
     API PÚBLICA DEL ADMINISTRADOR
     ========================================================================== */

  return {

    getAll: getAll,

    getChallenge: getChallenge,

    getChallengesByTopic: getChallengesByTopic,

    getChallengesByLevel: getChallengesByLevel,

    getTopicInfo: getTopicInfo,

    getStats: getStats,

    validate: validate

  };


})();


/* ==========================================================================
   VALIDACIÓN INICIAL
   ========================================================================== */

window.ACADEMIA.CHALLENGE_MANAGER.validate();