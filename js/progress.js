/* ==========================================================
   ACADEMIA PYTHON
   PROGRESO DEL ESTUDIANTE
   Persistencia local + identidad autenticada + formato seguro.
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.PROGRESS = (function () {
  "use strict";

  const STORAGE_KEY = "academia-python.progress.v1";
  const SCHEMA_VERSION = 1;
  const EXPORT_FORMAT = "pythonapp-progress";
  const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
  const MAX_CHALLENGES = 1000;
  const MAX_HISTORY = 10000;
  const MAX_ATTEMPTS_PER_CHALLENGE = 500;
  const MAX_CODE_LENGTH = 50000;
  const MAX_ERROR_LENGTH = 2000;

  const identityProvider = {
    getStudentId: function () {
      const auth = window.ACADEMIA.AUTH;
      const uid = auth && typeof auth.getUid === "function"
        ? auth.getUid()
        : null;

      // La identidad autenticada de Firebase es la clave estable.
      // No se utiliza el correo como identificador ni se migra
      // automáticamente el progreso local anterior.
      if (typeof uid === "string" && uid.length > 0) {
        return "google:" + uid;
      }

      // Modo local de respaldo mientras no hay sesión autenticada.
      const key = "academia-python.local-student-id";
      let id = null;

      try {
        id = window.localStorage.getItem(key);
        if (!id) {
          id = "local-" + createId();
          window.localStorage.setItem(key, id);
        }
      } catch (error) {
        console.warn("No fue posible conservar la identidad local.", error);
        id = "session-local";
      }

      return id;
    }
  };

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return Date.now().toString(36) + "-" +
      Math.random().toString(36).slice(2, 12);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function createEmptyStore() {
    return { schemaVersion: SCHEMA_VERSION, students: {} };
  }

  function readStore() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyStore();

      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" ||
          parsed.schemaVersion !== SCHEMA_VERSION ||
          !parsed.students || typeof parsed.students !== "object" ||
          Array.isArray(parsed.students)) {
        return createEmptyStore();
      }
      return parsed;
    } catch (error) {
      console.warn("No se pudo leer el progreso local.", error);
      return createEmptyStore();
    }
  }

  function writeStore(store) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));

      // La copia local se escribe primero. La sincronización remota
      // nunca debe bloquear el registro de un intento o resultado.
      const drive = window.ACADEMIA.DRIVE_SYNC;
      if (drive && typeof drive.scheduleSync === "function" &&
          typeof drive.isConnected === "function" && drive.isConnected()) {
        drive.scheduleSync();
      }
      return true;
    } catch (error) {
      console.error(
        "No se pudo guardar el progreso. Comprueba el espacio disponible del navegador.",
        error
      );
      return false;
    }
  }

  function getStudent(store) {
    const studentId = identityProvider.getStudentId();
    if (!store.students[studentId]) {
      store.students[studentId] = {
        studentId: studentId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        challenges: {},
        history: []
      };
    }
    return store.students[studentId];
  }

  function challengeKey(topicId, challengeId) {
    return String(Number(topicId)) + ":" + String(Number(challengeId));
  }

  function getChallengeRecord(student, topicId, challengeId) {
    const key = challengeKey(topicId, challengeId);
    if (!student.challenges[key]) {
      student.challenges[key] = {
        topicId: Number(topicId),
        challengeId: Number(challengeId),
        attempts: [],
        passed: false,
        abandoned: false,
        firstPassedAt: null,
        lastAttemptAt: null
      };
    }
    return student.challenges[key];
  }

  function updateStudent(store, student) {
    student.updatedAt = new Date().toISOString();
    return writeStore(store);
  }

  function getRecord(topicId, challengeId) {
    const store = readStore();
    const student = getStudent(store);
    const record = student.challenges[challengeKey(topicId, challengeId)];
    return record ? clone(record) : {
      topicId: Number(topicId),
      challengeId: Number(challengeId),
      attempts: [],
      passed: false,
      abandoned: false,
      firstPassedAt: null,
      lastAttemptAt: null
    };
  }

  function getVisualState(topicId, challengeId) {
    const record = getRecord(topicId, challengeId);
    const attempts = record.attempts.length;
    if (record.passed) {
      return {
        state: attempts <= 3 ? "solved" : "solved-after-retries",
        color: attempts <= 3 ? "green" : "yellow",
        attempts: attempts
      };
    }
    return {
      state: attempts > 0 ? "pending" : "not-started",
      color: attempts > 0 ? "red" : "gray",
      attempts: attempts
    };
  }

  function startAttempt(topicId, levelId, challengeId, code) {
    const store = readStore();
    const student = getStudent(store);
    const record = getChallengeRecord(student, topicId, challengeId);
    const attempt = {
      id: createId(),
      topicId: Number(topicId),
      levelId: Number(levelId),
      challengeId: Number(challengeId),
      attemptNumber: record.attempts.length + 1,
      startedAt: new Date().toISOString(),
      completedAt: null,
      executionStatus: "running",
      evaluationStatus: "pending",
      passed: false,
      error: null,
      code: String(code || "").slice(0, MAX_CODE_LENGTH)
    };
    record.attempts.push(attempt);
    record.lastAttemptAt = attempt.startedAt;
    student.history.push({
      attemptId: attempt.id,
      topicId: attempt.topicId,
      levelId: attempt.levelId,
      challengeId: attempt.challengeId,
      attemptNumber: attempt.attemptNumber,
      startedAt: attempt.startedAt,
      completedAt: null,
      executionStatus: "running",
      evaluationStatus: "pending",
      passed: false
    });
    updateStudent(store, student);
    return attempt.id;
  }

  function completeAttempt(attemptId, result) {
    const store = readStore();
    const student = getStudent(store);
    let found = null;
    let recordFound = null;

    Object.keys(student.challenges).some(function (key) {
      const record = student.challenges[key];
      const attempt = record.attempts.find(item => item.id === attemptId);
      if (attempt) {
        found = attempt;
        recordFound = record;
        return true;
      }
      return false;
    });

    if (!found) return false;

    const completedAt = new Date().toISOString();
    const data = result || {};
    found.completedAt = completedAt;
    found.executionStatus = data.executionStatus || "unknown";
    found.evaluationStatus = data.evaluationStatus || "unavailable";
    found.passed = data.passed === true;
    found.error = data.error ? String(data.error).slice(0, MAX_ERROR_LENGTH) : null;

    if (found.passed) {
      recordFound.passed = true;
      recordFound.abandoned = false;
      recordFound.firstPassedAt = recordFound.firstPassedAt || completedAt;
    }

    const history = student.history.find(item => item.attemptId === attemptId);
    if (history) {
      history.completedAt = completedAt;
      history.executionStatus = found.executionStatus;
      history.evaluationStatus = found.evaluationStatus;
      history.passed = found.passed;
      history.error = found.error;
    }

    return updateStudent(store, student);
  }

  function markAbandoned(topicId, challengeId) {
    const store = readStore();
    const student = getStudent(store);
    const record = getChallengeRecord(student, topicId, challengeId);
    if (!record.passed && record.attempts.length > 0) {
      record.abandoned = true;
      return updateStudent(store, student);
    }
    return true;
  }

  function getTopicSummary(topicId, challenges) {
    const list = Array.isArray(challenges) ? challenges : [];
    const summary = { total: list.length, solved: 0, attempted: 0, pending: 0 };
    list.forEach(function (challenge) {
      const record = getRecord(topicId, challenge.id);
      if (record.passed) summary.solved++;
      if (record.attempts.length) summary.attempted++;
      if (!record.passed) summary.pending++;
    });
    summary.percentage = summary.total
      ? Math.round(summary.solved / summary.total * 100) : 0;
    return summary;
  }

  function getHistory() {
    const store = readStore();
    const student = getStudent(store);
    return clone(student.history);
  }

  function hasCurrentStudent() {
    const store = readStore();
    return Boolean(store.students[identityProvider.getStudentId()]);
  }

  function exportCurrentStudent() {
    const store = readStore();
    const student = clone(getStudent(store));
    delete student.studentId;

    // El archivo de Drive contiene progreso, no código del estudiante,
    // mensajes de error ni contenido que pueda interpretarse como programa.
    Object.keys(student.challenges).forEach(function (key) {
      student.challenges[key].attempts.forEach(function (attempt) {
        delete attempt.code;
        delete attempt.error;
      });
    });
    student.history.forEach(function (item) {
      delete item.error;
    });

    const payload = {
      format: EXPORT_FORMAT,
      version: 1,
      exportedAt: new Date().toISOString(),
      student: student
    };

    // No se sincroniza un respaldo local que no cumpla el esquema permitido.
    validateStudentPayload(payload);
    return payload;
  }

  function isValidDateOrNull(value) {
    return value === null ||
      (typeof value === "string" && value.length <= 40 &&
       !Number.isNaN(Date.parse(value)));
  }

  function validateAttempt(attempt) {
    if (!attempt || typeof attempt !== "object" || Array.isArray(attempt)) return false;
    if (typeof attempt.id !== "string" || attempt.id.length > 100) return false;
    if (!Number.isSafeInteger(attempt.topicId) || attempt.topicId < 1) return false;
    if (!Number.isSafeInteger(attempt.levelId) || attempt.levelId < 1) return false;
    if (!Number.isSafeInteger(attempt.challengeId) || attempt.challengeId < 1) return false;
    if (!Number.isSafeInteger(attempt.attemptNumber) || attempt.attemptNumber < 1) return false;
    if (!isValidDateOrNull(attempt.startedAt) || !isValidDateOrNull(attempt.completedAt)) return false;
    // El archivo remoto no debe transportar código fuente ni errores.
    if (Object.prototype.hasOwnProperty.call(attempt, "code") ||
        Object.prototype.hasOwnProperty.call(attempt, "error")) return false;
    if (typeof attempt.executionStatus !== "string" || attempt.executionStatus.length > 40) return false;
    if (typeof attempt.evaluationStatus !== "string" || attempt.evaluationStatus.length > 40) return false;
    if (typeof attempt.passed !== "boolean") return false;
    return true;
  }

  function validateStudentPayload(payload) {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error("El archivo no contiene un objeto de progreso válido.");
    }
    const raw = JSON.stringify(payload);
    if (new Blob([raw]).size > MAX_IMPORT_BYTES) {
      throw new Error("El archivo de progreso supera el tamaño permitido.");
    }
    if (payload.format !== EXPORT_FORMAT || payload.version !== 1) {
      throw new Error("El formato o la versión del archivo no son compatibles.");
    }

    const student = payload.student;
    if (!student || typeof student !== "object" || Array.isArray(student) ||
        !student.challenges || typeof student.challenges !== "object" ||
        Array.isArray(student.challenges) || !Array.isArray(student.history)) {
      throw new Error("La estructura del progreso está incompleta.");
    }

    const challengeKeys = Object.keys(student.challenges);
    if (challengeKeys.length > MAX_CHALLENGES || student.history.length > MAX_HISTORY) {
      throw new Error("El archivo contiene demasiados registros.");
    }

    challengeKeys.forEach(function (key) {
      if (!/^\d{1,4}:\d{1,4}$/.test(key)) {
        throw new Error("El archivo contiene un identificador de reto no válido.");
      }
      const record = student.challenges[key];
      if (!record || typeof record !== "object" || Array.isArray(record) ||
          !Number.isSafeInteger(record.topicId) || record.topicId < 1 ||
          !Number.isSafeInteger(record.challengeId) || record.challengeId < 1 ||
          key !== String(record.topicId) + ":" + String(record.challengeId) ||
          !Array.isArray(record.attempts) ||
          record.attempts.length > MAX_ATTEMPTS_PER_CHALLENGE ||
          typeof record.passed !== "boolean" ||
          typeof record.abandoned !== "boolean" ||
          !isValidDateOrNull(record.firstPassedAt) ||
          !isValidDateOrNull(record.lastAttemptAt)) {
        throw new Error("Se encontró un registro de reto no válido.");
      }
      record.attempts.forEach(function (attempt) {
        if (!validateAttempt(attempt)) {
          throw new Error("Se encontró un intento con datos no válidos.");
        }
      });
    });

    student.history.forEach(function (item) {
      if (!item || typeof item !== "object" || Array.isArray(item) ||
          typeof item.attemptId !== "string" || item.attemptId.length > 100 ||
          !Number.isSafeInteger(item.topicId) || item.topicId < 1 ||
          !Number.isSafeInteger(item.levelId) || item.levelId < 1 ||
          !Number.isSafeInteger(item.challengeId) || item.challengeId < 1 ||
          !Number.isSafeInteger(item.attemptNumber) || item.attemptNumber < 1 ||
          !isValidDateOrNull(item.startedAt) ||
          !isValidDateOrNull(item.completedAt) ||
          typeof item.executionStatus !== "string" || item.executionStatus.length > 40 ||
          typeof item.evaluationStatus !== "string" || item.evaluationStatus.length > 40 ||
          typeof item.passed !== "boolean" ||
          Object.prototype.hasOwnProperty.call(item, "error") ||
          Object.prototype.hasOwnProperty.call(item, "code")) {
        throw new Error("El historial contiene un registro no válido.");
      }
    });

    if (!isValidDateOrNull(student.createdAt) ||
        !isValidDateOrNull(student.updatedAt)) {
      throw new Error("Las fechas del archivo no son válidas.");
    }
    return true;
  }

  function mergeStudentData(current, incoming, currentId) {
    const base = current ? clone(current) : {
      createdAt: incoming.createdAt,
      updatedAt: incoming.updatedAt,
      challenges: {},
      history: []
    };

    const source = incoming || {};
    const merged = {
      studentId: currentId,
      createdAt: [base.createdAt, source.createdAt].filter(Boolean).sort()[0] || new Date().toISOString(),
      updatedAt: [base.updatedAt, source.updatedAt].filter(Boolean).sort().slice(-1)[0] || new Date().toISOString(),
      challenges: {},
      history: []
    };

    const keys = new Set([
      ...Object.keys(base.challenges || {}),
      ...Object.keys(source.challenges || {})
    ]);

    keys.forEach(function (key) {
      if (!/^\\d{1,4}:\\d{1,4}$/.test(key)) return;
      const left = (base.challenges || {})[key] || {};
      const right = (source.challenges || {})[key] || {};
      const attemptsById = new Map();

      (Array.isArray(left.attempts) ? left.attempts : [])
        .concat(Array.isArray(right.attempts) ? right.attempts : [])
        .forEach(function (attempt) {
          if (!attempt || typeof attempt.id !== "string") return;
          const previous = attemptsById.get(attempt.id);
          if (!previous || (!previous.completedAt && attempt.completedAt)) {
            attemptsById.set(attempt.id, clone(attempt));
          }
        });

      const attempts = Array.from(attemptsById.values())
        .sort((a, b) => Date.parse(a.startedAt || 0) - Date.parse(b.startedAt || 0))
        .slice(-MAX_ATTEMPTS_PER_CHALLENGE);
      const passed = left.passed === true || right.passed === true;
      const passedDates = [left.firstPassedAt, right.firstPassedAt].filter(Boolean).sort();
      const attemptDates = [left.lastAttemptAt, right.lastAttemptAt].filter(Boolean).sort();

      merged.challenges[key] = {
        topicId: Number(left.topicId || right.topicId),
        challengeId: Number(left.challengeId || right.challengeId),
        attempts: attempts,
        passed: passed,
        abandoned: passed ? false : (left.abandoned === true || right.abandoned === true),
        firstPassedAt: passedDates[0] || null,
        lastAttemptAt: attemptDates.slice(-1)[0] || null
      };
    });

    const historyById = new Map();
    (Array.isArray(base.history) ? base.history : [])
      .concat(Array.isArray(source.history) ? source.history : [])
      .forEach(function (item) {
        if (!item || typeof item.attemptId !== "string") return;
        const previous = historyById.get(item.attemptId);
        if (!previous || (!previous.completedAt && item.completedAt)) {
          historyById.set(item.attemptId, clone(item));
        }
      });

    merged.history = Array.from(historyById.values())
      .sort((a, b) => Date.parse(a.startedAt || 0) - Date.parse(b.startedAt || 0))
      .slice(-MAX_HISTORY);

    // La unión conserva los registros de ambos orígenes y fuerza una
    // nueva marca temporal para que la versión combinada se sincronice.
    merged.updatedAt = new Date().toISOString();
    return merged;
  }

  function adoptLocalProgressForAuthenticatedStudent() {
    const currentId = identityProvider.getStudentId();
    const localKey = "academia-python.local-student-id";
    let localId = null;

    try {
      localId = window.localStorage.getItem(localKey);
    } catch (error) {
      console.warn("No fue posible consultar la identidad local.", error);
      return false;
    }

    if (!localId || localId === currentId) return true;

    const store = readStore();
    const guestStudent = store.students[localId];
    if (!guestStudent) return true;

    store.students[currentId] = mergeStudentData(
      store.students[currentId] || null,
      guestStudent,
      currentId
    );
    return writeStore(store);
  }

  function mergeCurrentStudent(payload) {
    validateStudentPayload(payload);
    const store = readStore();
    const currentId = identityProvider.getStudentId();
    const existing = store.students[currentId] || null;
    store.students[currentId] = mergeStudentData(existing, payload.student, currentId);
    return writeStore(store);
  }

  function importCurrentStudent(payload) {
    // Importación de datos únicamente: nunca se evalúa ni ejecuta
    // ningún campo del JSON como JavaScript, HTML o código Python.
    validateStudentPayload(payload);

    const store = readStore();
    const currentId = identityProvider.getStudentId();
    const incoming = clone(payload.student);

    // Se reconstruye el registro con una lista blanca de propiedades.
    const safeStudent = {
      studentId: currentId,
      createdAt: incoming.createdAt,
      updatedAt: incoming.updatedAt,
      challenges: {},
      history: incoming.history.map(item => ({
        attemptId: item.attemptId,
        topicId: item.topicId,
        levelId: item.levelId,
        challengeId: item.challengeId,
        attemptNumber: Number(item.attemptNumber) || 1,
        startedAt: item.startedAt,
        completedAt: item.completedAt || null,
        executionStatus: String(item.executionStatus || "unknown").slice(0, 40),
        evaluationStatus: String(item.evaluationStatus || "unavailable").slice(0, 40),
        passed: item.passed,
        error: null
      }))
    };

    Object.keys(incoming.challenges).forEach(function (key) {
      const record = incoming.challenges[key];
      safeStudent.challenges[key] = {
        topicId: Number(record.topicId),
        challengeId: Number(record.challengeId),
        attempts: record.attempts.map(attempt => ({
          id: attempt.id,
          topicId: attempt.topicId,
          levelId: attempt.levelId,
          challengeId: attempt.challengeId,
          attemptNumber: attempt.attemptNumber,
          startedAt: attempt.startedAt,
          completedAt: attempt.completedAt || null,
          executionStatus: String(attempt.executionStatus || "unknown").slice(0, 40),
          evaluationStatus: String(attempt.evaluationStatus || "unavailable").slice(0, 40),
          passed: attempt.passed,
          error: null,
          code: ""
        })),
        passed: record.passed,
        abandoned: record.abandoned,
        firstPassedAt: record.firstPassedAt || null,
        lastAttemptAt: record.lastAttemptAt || null
      };
    });

    store.students[currentId] = safeStudent;
    return writeStore(store);
  }

  return {
    getStudentId: identityProvider.getStudentId,
    adoptLocalProgressForAuthenticatedStudent: adoptLocalProgressForAuthenticatedStudent,
    mergeCurrentStudent: mergeCurrentStudent,
    getRecord: getRecord,
    getVisualState: getVisualState,
    startAttempt: startAttempt,
    completeAttempt: completeAttempt,
    markAbandoned: markAbandoned,
    getTopicSummary: getTopicSummary,
    getHistory: getHistory,
    hasCurrentStudent: hasCurrentStudent,
    exportCurrentStudent: exportCurrentStudent,
    importCurrentStudent: importCurrentStudent,
    validateStudentPayload: validateStudentPayload
  };
})();
