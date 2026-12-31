
(function () {
"use strict";


/* ========================================================
   CONFIGURACIÓN
   ======================================================== */

const SCRIPT_CONFIG = document.currentScript;
if (!SCRIPT_CONFIG || !SCRIPT_CONFIG.dataset.pyodideCdn || !SCRIPT_CONFIG.dataset.executionId || !SCRIPT_CONFIG.dataset.inputBootstrap) {
  throw new Error("La configuración del runtime aislado está incompleta.");
}
const PYODIDE_CDN = SCRIPT_CONFIG.dataset.pyodideCdn;

const CHANNEL = SCRIPT_CONFIG.dataset.channel;

const EXECUTION_ID = Number(SCRIPT_CONFIG.dataset.executionId);
if (!Number.isSafeInteger(EXECUTION_ID) || EXECUTION_ID <= 0) throw new Error("Identificador de ejecución no válido.");

const INPUT_BOOTSTRAP = SCRIPT_CONFIG.dataset.inputBootstrap;


let pyodide = null;

let isExecuting = false;

let isDisposed = false;

let inputSequence = 0;

let executionEpoch = 0;

let initializationSettled = false;

const pendingInputs = new Map();

/* Límites defensivos por ejecución. No sustituyen el aislamiento
   del proceso ni un límite real de CPU/memoria del navegador. */
const MAX_SOURCE_CHARS = 65536;
const MAX_OUTPUT_CHARS = 50000;
let outputChars = 0;
let outputLimitNotified = false;

function notifyOutputLimit() {
  if (outputLimitNotified || isDisposed) return;
  outputLimitNotified = true;
  sendMessage("output", {
    message: "\\n[PythonV1] Se alcanzó el límite de salida de esta ejecución. La ejecución continúa; detén el programa si está imprimiendo repetidamente.",
    outputType: "stderr"
  });
}

function sendBoundedOutput(message, outputType) {
  if (isDisposed) return;

  if (outputChars >= MAX_OUTPUT_CHARS) {
    notifyOutputLimit();
    return;
  }

  const text = String(message ?? "");
  const remaining = MAX_OUTPUT_CHARS - outputChars;
  const chunk = text.slice(0, remaining);
  outputChars += chunk.length;

  if (chunk) {
    sendMessage("output", {
      message: chunk,
      outputType: outputType
    });
  }

  /* Notificar al truncar o al alcanzar exactamente el límite. */
  if (text.length > remaining || outputChars >= MAX_OUTPUT_CHARS) {
    notifyOutputLimit();
  }
}


/* ========================================================
   VALIDAR EJECUCIÓN ACTIVA
   ======================================================== */

function isCurrentExecution(epoch) {

  return Boolean(

    !isDisposed &&

    isExecuting &&

    epoch === executionEpoch

  );

}


/* ========================================================
   COMUNICACIÓN CON LA APLICACIÓN PRINCIPAL
   ======================================================== */

let runtimePort = null;

function sendMessage(type, data = {}) {
  if (isDisposed || !runtimePort) return false;
  try {
    runtimePort.postMessage({ executionId: EXECUTION_ID, type, ...data });
    return true;
  } catch (error) {
    return false;
  }
}


/* ========================================================
   DETECTAR COMPATIBILIDAD JSPI
   ======================================================== */

function checkJSPI() {

  return Boolean(

    typeof WebAssembly !== "undefined" &&

    typeof WebAssembly.Suspending === "function" &&

    typeof WebAssembly.promising === "function"

  );

}


/* ========================================================
   CARGAR PYODIDE
   ======================================================== */

async function initializePython() {

  try {

    sendMessage("system", {

      message: "Preparando el entorno Python..."

    });


    const script = document.createElement("script");

    script.src = PYODIDE_CDN + "pyodide.js";


    script.onerror = function () {

      if (
        initializationSettled ||
        isDisposed
      ) {

        return;

      }

      initializationSettled = true;

      sendMessage("initialization-error", {

        message:
          "No fue posible cargar Pyodide. Comprueba tu conexión a internet."

      });

    };


    script.onload = async function () {

      if (
        initializationSettled ||
        isDisposed
      ) {

        return;

      }

      try {

        if (typeof window.loadPyodide !== "function") {

          throw new Error(
            "No se encontró la función de inicialización de Pyodide."
          );

        }


        /* ==========================================
           COMPROBAR JSPI
           ========================================== */

        if (!checkJSPI()) {

          throw new Error(
            "Tu navegador no ofrece las funciones JSPI necesarias para utilizar input(). Actualiza el navegador o utiliza uno compatible."
          );

        }


        /* ==========================================
           INICIALIZAR PYODIDE
           ========================================== */

        const initializedPyodide =
          await window.loadPyodide({

            indexURL: PYODIDE_CDN

          });


        if (
          initializationSettled ||
          isDisposed
        ) {

          return;

        }


        pyodide = initializedPyodide;


        /* ==========================================
           COMPROBAR RUN_SYNC
           ========================================== */

        pyodide.runPython(
          "from pyodide.ffi import run_sync"
        );


        /* ==========================================
           SALIDA ESTÁNDAR
           ========================================== */

        pyodide.setStdout({

          batched: function (message) {
            sendBoundedOutput(message, "stdout");
          }

        });


        /* ==========================================
           SALIDA DE ERRORES
           ========================================== */

        pyodide.setStderr({

          batched: function (message) {
            sendBoundedOutput(message, "stderr");
          }

        });


        if (isDisposed) {

          return;

        }


        initializationSettled = true;

        sendMessage("ready", {

          message: "Entorno Python preparado correctamente."

        });

      } catch (error) {

        if (
          initializationSettled ||
          isDisposed
        ) {

          return;

        }

        initializationSettled = true;

        sendMessage("initialization-error", {

          message: error.message || String(error)

        });

      }

    };


    document.head.appendChild(script);

  } catch (error) {

    if (
      initializationSettled ||
      isDisposed
    ) {

      return;

    }

    initializationSettled = true;

    sendMessage("initialization-error", {

      message: error.message || String(error)

    });

  }

}


/* ========================================================
   SOLICITAR ENTRADA AL ESTUDIANTE
   ======================================================== */

function requestInput(promptText) {

  const requestEpoch = executionEpoch;

  return new Promise(function (resolve, reject) {

    if (!isCurrentExecution(requestEpoch)) {

      reject(
        new Error("La ejecución ya no está activa.")
      );

      return;

    }


    inputSequence++;

    const requestId = inputSequence;


    const pending = {

      resolve: resolve,

      reject: reject,

      settled: false,

      executionEpoch: requestEpoch

    };


    pendingInputs.set(requestId, pending);


    const sent = sendMessage("input-request", {

      requestId: requestId,

      prompt: String(promptText ?? "")

    });


    if (!sent) {

      settleInput(

        requestId,

        false,

        new Error(
          "No fue posible solicitar la entrada al estudiante."
        )

      );

    }

  });

}


/* ========================================================
   RESOLVER O RECHAZAR UNA SOLICITUD
   ======================================================== */

function settleInput(requestId, success, value) {

  const pending = pendingInputs.get(requestId);

  if (
    !pending ||
    pending.settled
  ) {

    return false;

  }


  pending.settled = true;

  pendingInputs.delete(requestId);


  if (success) {

    pending.resolve(value);

  } else {

    pending.reject(value);

  }


  return true;

}


/* ========================================================
   RECIBIR RESPUESTA DEL ESTUDIANTE
   ======================================================== */

function receiveInputResponse(data) {

  if (
    !data ||
    data.executionId !== EXECUTION_ID
  ) {

    return;

  }


  const requestId = Number(data.requestId);

  if (
    !Number.isSafeInteger(requestId) ||
    requestId <= 0
  ) {

    return;

  }


  const pending = pendingInputs.get(requestId);

  if (

    !pending ||

    pending.settled ||

    pending.executionEpoch !== executionEpoch ||

    !isCurrentExecution(pending.executionEpoch)

  ) {

    return;

  }


  const value = String(data.value ?? "");


  /* ==============================================
     RESOLVER SOLICITUD
     ============================================== */

  const settled = settleInput(

    requestId,

    true,

    value

  );


  if (!settled) {

    return;

  }


  /* ==============================================
     CONFIRMAR RECEPCIÓN
     ============================================== */

  const acknowledged = sendMessage("input-accepted", {

    requestId: requestId

  });


  if (!acknowledged) {

    return;

  }

}


/* ========================================================
   CANCELAR UNA SOLICITUD DE ENTRADA
   ======================================================== */

function cancelInput(requestId, message) {

  const numericId = Number(requestId);

  if (
    !Number.isSafeInteger(numericId) ||
    numericId <= 0
  ) {

    return false;

  }


  return settleInput(

    numericId,

    false,

    new Error(
      message || "La solicitud de entrada fue cancelada."
    )

  );

}


/* ========================================================
   CANCELAR TODAS LAS ENTRADAS PENDIENTES
   ======================================================== */

function cancelPendingInputs(message) {

  const error = new Error(

    message || "La ejecución fue interrumpida."

  );


  const requests = Array.from(
    pendingInputs.entries()
  );


  requests.forEach(function ([requestId, pending]) {

    if (pending.settled) {

      return;

    }


    settleInput(

      requestId,

      false,

      error

    );

  });


  pendingInputs.clear();

}


/* ========================================================
   PREPARAR INPUT() NATIVO CON JSPI
   ======================================================== */

function configureInteractiveInput() {

  if (!pyodide) {

    throw new Error(
      "El entorno Python no está disponible."
    );

  }


  if (!checkJSPI()) {

    throw new Error(
      "JSPI dejó de estar disponible durante la ejecución."
    );

  }


  pyodide.globals.set(

    "__academy_input_request__",

    requestInput

  );


  pyodide.runPython(INPUT_BOOTSTRAP);

}


/* ========================================================
   EJECUTAR CÓDIGO PYTHON
   ======================================================== */

async function executePython(code) {

  if (
    !pyodide ||
    isDisposed
  ) {

    sendMessage("execution-error", {

      message: "El entorno Python no está disponible."

    });

    return;

  }


  if (isExecuting) {

    sendMessage("execution-error", {

      message: "Ya existe un programa en ejecución."

    });

    return;

  }

  if (typeof code !== "string" || code.length > MAX_SOURCE_CHARS) {
    sendMessage("execution-error", {
      message: "El programa supera el límite permitido de 64 KB."
    });
    return;
  }

  isExecuting = true;

  executionEpoch++;

  const currentEpoch = executionEpoch;


  try {

    sendMessage("system", {

      message: "Iniciando ejecución..."

    });


    /* ==============================================
       CARGAR PAQUETES NECESARIOS
       ============================================== */

    await pyodide.loadPackagesFromImports(code);


    if (!isCurrentExecution(currentEpoch)) {

      return;

    }


    /* ==============================================
       CONFIGURAR INPUT()
       ============================================== */

    configureInteractiveInput();


    if (!isCurrentExecution(currentEpoch)) {

      return;

    }


    /* ==============================================
       REGISTRAR CÓDIGO ORIGINAL
       ============================================== */

    pyodide.globals.set(

      "__academy_source__",

      code

    );


    /* ==============================================
       EJECUTAR PROGRAMA
       ============================================== */

    await pyodide.runPythonAsync(

      "exec(__academy_source__)"

    );


    if (isCurrentExecution(currentEpoch)) {

      sendMessage("completed", {

        message: "Ejecución finalizada correctamente."

      });

    }

  } catch (error) {

    if (isCurrentExecution(currentEpoch)) {

      sendMessage("execution-error", {

        message: error.message || String(error)

      });

    }

  } finally {

    /*
     * Una ejecución cancelada o reemplazada no debe
     * modificar el estado de una ejecución posterior.
     */

    if (currentEpoch === executionEpoch) {

      isExecuting = false;

      cancelPendingInputs(
        "La ejecución de Python ha finalizado."
      );


      /* ==========================================
         LIMPIAR VARIABLES TEMPORALES
         ========================================== */

      try {

        if (pyodide && !isDisposed) {

          pyodide.globals.delete(
            "__academy_input_request__"
          );

          pyodide.globals.delete(
            "__academy_source__"
          );

        }

      } catch (cleanupError) {

        // La limpieza no debe impedir finalizar.

      }

    }

  }

}


/* ========================================================
   ESTABLECER CANAL PRIVADO CON LA APLICACIÓN PRINCIPAL
   ======================================================== */

function handleRuntimeCommand(data) {
  if (isDisposed || !data || data.executionId !== EXECUTION_ID) return;

  if (data.type === "run") {
    if (!isExecuting) executePython(String(data.code || ""));
    return;
  }
  if (data.type === "input-response") {
    receiveInputResponse(data);
    return;
  }
  if (data.type === "cancel-input") {
    cancelInput(data.requestId, "La solicitud de entrada fue cancelada.");
    return;
  }
  if (data.type === "cancel-all-inputs") {
    executionEpoch++;
    isExecuting = false;
    isDisposed = true;
    initializationSettled = true;
    cancelPendingInputs("Las solicitudes de entrada fueron canceladas.");
    if (runtimePort) runtimePort.close();
  }
}

function establishPrivateChannel(event) {
  if (
    isDisposed ||
    event.source !== window.parent ||
    !event.data ||
    event.data.type !== "ACADEMIA_CONNECT" ||
    event.data.executionId !== EXECUTION_ID ||
    !event.ports ||
    event.ports.length !== 1
  ) return;

  window.removeEventListener("message", establishPrivateChannel);
  runtimePort = event.ports[0];
  runtimePort.onmessage = function (portEvent) {
    handleRuntimeCommand(portEvent.data);
  };
  runtimePort.start();
  initializePython();
}

window.addEventListener("message", establishPrivateChannel);
})();

