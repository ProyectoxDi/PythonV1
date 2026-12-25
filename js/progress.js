/* ==========================================================
   ACADEMIA PYTHON
   PROGRESO DEL ESTUDIANTE
   Persistencia local con adaptador de identidad intercambiable.
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.PROGRESS = (function () {
  "use strict";

  const STORAGE_KEY = "academia-python.progress.v1";
  const SCHEMA_VERSION = 1;

  /*
   * La identidad se mantiene detrás de este adaptador.
   * En una futura integración institucional solo será necesario
   * sustituir getStudentId() por el identificador autenticado.
   */
  const identityProvider = {
    getStudentId: function () {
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
          !parsed.students || typeof parsed.students !== "object") {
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
      return true;
    } catch (error) {
      console.error("No se pudo guardar el progreso. Comprueba el espacio disponible del navegador.", error);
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
    return record ? JSON.parse(JSON.stringify(record)) : {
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
      return { state: attempts <= 3 ? "solved" : "solved-after-retries",
        color: attempts <= 3 ? "green" : "yellow", attempts: attempts };
    }
    return { state: attempts > 0 ? "pending" : "not-started",
      color: attempts > 0 ? "red" : "gray", attempts: attempts };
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
      code: String(code || "")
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
    found.error = data.error ? String(data.error) : null;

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
    return JSON.parse(JSON.stringify(student.history));
  }

  return {
    getStudentId: identityProvider.getStudentId,
    getRecord: getRecord,
    getVisualState: getVisualState,
    startAttempt: startAttempt,
    completeAttempt: completeAttempt,
    markAbandoned: markAbandoned,
    getTopicSummary: getTopicSummary,
    getHistory: getHistory
  };
})();
