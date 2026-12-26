/*
 * PythonV1 — controlador experimental de Pyodide en Web Worker.
 * Aislado del runtime productivo. ADVERTENCIA DE SEGURIDAD:
 * este controlador, si se importa desde la página principal, crea un Worker
 * del mismo origen de la aplicación. No hereda el sandbox de origen opaco del
 * iframe actual y puede realizar fetch del mismo origen. No conectar a
 * index.html ni usar con código de estudiantes. La arquitectura segura debe
 * crear el Worker dentro del iframe sandboxed y validar ese aislamiento.
 *
 * Contrato compatible en intención con ACADEMIA.PYTHON_RUNTIME:
 * setOutputHandler, setInputHandler, run, stop, dispose, getStatus.
 */

export function createPythonWorkerRuntime(options = {}) {
  const workerUrl = options.workerUrl ||
    new URL("./python-worker.experimental.mjs", import.meta.url);
  const initializationTimeout = options.initializationTimeout || 120000;
  const executionTimeout = options.executionTimeout || 30000;

  let worker = null;
  let outputHandler = null;
  let inputHandler = null;
  let activeRun = null;
  let executionId = 0;
  let isLoading = false;
  let isReady = false;
  let disposed = false;
  let readyPromise = null;

  function emitOutput(message, type = "stdout") {
    if (typeof outputHandler === "function") {
      try { outputHandler(String(message ?? ""), type); }
      catch (error) { console.error("[PythonV1 Worker] outputHandler:", error); }
    } else {
      console.log("[PythonV1]", message);
    }
  }

  function settle(run, result, keepWorker = true) {
    if (!run || run.settled) return;
    run.settled = true;
    clearTimeout(run.timeoutId);

    if (run.inputSession) {
      run.inputSession.closed = true;
      try { run.inputSession.cancelUI?.(); } catch (_) {}
      run.inputSession = null;
    }

    if (activeRun === run) activeRun = null;

    if (!keepWorker && worker) {
      worker.terminate();
      worker = null;
      isReady = false;
      readyPromise = null;
    }

    run.resolve(result);
  }

  function rejectPendingInput(run, message) {
    const session = run?.inputSession;
    if (!session || session.closed) return;
    session.closed = true;
    session.reject?.(new Error(message));
    try { session.cancelUI?.(); } catch (_) {}
    run.inputSession = null;
  }

  function handleInputRequest(run, data) {
    if (activeRun !== run || run.settled || run.inputSession) return;

    if (typeof inputHandler !== "function") {
      settle(run, {
        success: false,
        message: "No está disponible la interfaz para responder input()."
      }, false);
      return;
    }

    const session = {
      requestId: Number(data.requestId),
      closed: false,
      answered: false,
      cancelUI: null,
      reject: null,
      responseResolve: null,
      responseReject: null
    };
    run.inputSession = session;

    const respond = (value) => {
      if (session.closed || session.answered || run.settled ||
          activeRun !== run || !worker) {
        return Promise.reject(new Error("La solicitud input() ya no está activa."));
      }

      session.answered = true;
      return new Promise((resolve, reject) => {
        session.responseResolve = resolve;
        session.responseReject = reject;
        session.reject = reject;
        try {
          worker.postMessage({
            type: "input-response",
            executionId: run.id,
            requestId: session.requestId,
            value: String(value ?? "")
          });
        } catch (error) {
          session.closed = true;
          reject(error);
        }
      });
    };

    try {
      const cancelUI = inputHandler(String(data.prompt ?? ""), respond);
      if (typeof cancelUI === "function") session.cancelUI = cancelUI;
      if (session.closed) session.cancelUI?.();
    } catch (error) {
      settle(run, {
        success: false,
        message: error?.message || "No fue posible mostrar input()."
      }, false);
    }
  }

  function attachWorker(target) {
    target.onmessage = (event) => {
      const data = event.data || {};

      if (data.type === "ready") {
        isLoading = false;
        isReady = true;
        return;
      }

      if (data.type === "initialization-error") {
        isLoading = false;
        isReady = false;
        const error = new Error(data.message || "Error inicializando Pyodide Worker.");
        if (activeRun) settle(activeRun, { success: false, message: error.message }, false);
        return;
      }

      const run = activeRun;
      if (!run || data.executionId !== run.id || run.settled) return;

      switch (data.type) {
        case "output":
          emitOutput(data.message, data.outputType || "stdout");
          break;
        case "input-request":
          handleInputRequest(run, data);
          break;
        case "input-accepted": {
          const session = run.inputSession;
          if (session && session.requestId === Number(data.requestId) &&
              !session.closed && session.answered) {
            session.closed = true;
            session.responseResolve?.(true);
            session.responseResolve = null;
            session.responseReject = null;
            // El editor limpia el formulario después de recibir la confirmación.
            // No llamar cancelUI aquí: cancelInput() invalidaría el submit pendiente.
            run.inputSession = null;
          }
          break;
        }
        case "completed":
          emitOutput(data.message || "Ejecución finalizada.", "success");
          settle(run, { success: true, message: "Programa ejecutado correctamente." });
          break;
        case "execution-error":
          emitOutput(data.message || "Error durante la ejecución.", "stderr");
          rejectPendingInput(run, data.message || "La ejecución terminó.");
          settle(run, { success: false, message: data.message || "Error durante la ejecución." });
          break;
      }
    };

    target.onerror = (event) => {
      const message = event?.message || "Fallo inesperado del Worker Python.";
      if (activeRun) settle(activeRun, { success: false, message }, false);
      isLoading = false;
      isReady = false;
    };
  }

  function startWorker() {
    if (disposed) throw new Error("El runtime experimental fue liberado.");
    if (worker && readyPromise) return readyPromise;

    isLoading = true;
    isReady = false;

    try {
      worker = new Worker(workerUrl, { type: "module", name: "pythonv1-runtime" });
      const target = worker;
      attachWorker(target);

      readyPromise = new Promise((resolve, reject) => {
        const timeoutId = setTimeout(() => {
          if (worker !== target || isReady) return;
          target.removeEventListener("message", checkReady);
          target.terminate();
          worker = null;
          readyPromise = null;
          isLoading = false;
          reject(new Error("El Worker Python superó el tiempo de inicialización."));
        }, initializationTimeout);

        const checkReady = (event) => {
          const data = event.data || {};
          if (data.type === "ready") {
            clearTimeout(timeoutId);
            target.removeEventListener("message", checkReady);
            resolve(true);
          } else if (data.type === "initialization-error") {
            clearTimeout(timeoutId);
            target.removeEventListener("message", checkReady);
            reject(new Error(data.message || "No se pudo inicializar Pyodide."));
          }
        };
        target.addEventListener("message", checkReady);
        target.addEventListener("error", (event) => {
          clearTimeout(timeoutId);
          reject(new Error(event?.message || "No se pudo iniciar el Worker."));
        }, { once: true });
      });
      return readyPromise;
    } catch (error) {
      isLoading = false;
      isReady = false;
      worker = null;
      readyPromise = null;
      throw error;
    }
  }

  async function run(code) {
    if (disposed) return { success: false, message: "El runtime fue liberado." };
    if (activeRun || isLoading) {
      return { success: false, message: "El entorno Python ya está ocupado o inicializándose." };
    }
    if (typeof code !== "string" || code.length > 65536) {
      return { success: false, message: "El programa supera el límite permitido de 64 KB." };
    }

    const id = ++executionId;
    isLoading = true;
    emitOutput("Preparando Worker Python...", "system");

    try {
      await startWorker();
    } catch (error) {
      isLoading = false;
      emitOutput(error.message, "error");
      return { success: false, message: error.message };
    }

    if (disposed || !worker) return { success: false, message: "El runtime fue detenido." };

    isLoading = false;
    const target = worker;

    return new Promise((resolve) => {
      const run = { id, resolve, settled: false, timeoutId: null, inputSession: null };
      activeRun = run;

      run.timeoutId = setTimeout(() => {
        if (activeRun !== run) return;
        const message = "La ejecución superó el límite de tiempo experimental y fue interrumpida.";
        emitOutput(message, "warning");
        rejectPendingInput(run, message);
        settle(run, { success: false, stopped: true, message }, false);
        if (!disposed) {
          try { startWorker().catch(error => emitOutput(error.message, "error")); }
          catch (error) { emitOutput(error.message, "error"); }
        }
      }, executionTimeout);

      try {
        target.postMessage({ type: "run", executionId: id, code });
      } catch (error) {
        settle(run, { success: false, message: error?.message || String(error) }, false);
      }
    });
  }

  function stop() {
    if (!activeRun && !worker) return false;
    const run = activeRun;
    if (run) {
      const message = "El programa fue detenido y el Worker terminado.";
      rejectPendingInput(run, message);
      settle(run, { success: false, stopped: true, message }, false);
    } else if (worker) {
      worker.terminate();
      worker = null;
      readyPromise = null;
      isReady = false;
      isLoading = false;
    }

    if (!disposed) {
      try { startWorker().catch(error => emitOutput(error.message, "error")); }
      catch (error) { emitOutput(error.message, "error"); }
    }
    return true;
  }

  function dispose() {
    disposed = true;
    if (activeRun) {
      const run = activeRun;
      rejectPendingInput(run, "El runtime fue liberado.");
      settle(run, { success: false, stopped: true, message: "Runtime liberado." }, false);
    }
    if (worker) worker.terminate();
    worker = null;
    readyPromise = null;
    isReady = false;
    isLoading = false;
    outputHandler = null;
    inputHandler = null;
  }

  function getStatus() {
    return {
      version: "0.314.0",
      isolated: true,
      mode: "experimental-worker",
      loaded: Boolean(isReady && worker),
      loading: isLoading,
      running: Boolean(activeRun),
      waitingForInput: Boolean(activeRun?.inputSession),
      executionId
    };
  }

  return {
    setOutputHandler(handler) {
      outputHandler = typeof handler === "function" ? handler : null;
    },
    setInputHandler(handler) {
      inputHandler = typeof handler === "function" ? handler : null;
    },
    run,
    stop,
    dispose,
    getStatus
  };
}
