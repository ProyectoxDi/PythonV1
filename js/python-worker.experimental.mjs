/*
 * PythonV1 — prototipo experimental de runtime Pyodide en Web Worker.
 * NO está conectado a la aplicación ni sustituye js/python-runtime.js.
 *
 * Protocolo:
 *   main -> { type: "run", executionId, code }
 *   main -> { type: "input-response", executionId, requestId, value }
 *   worker -> { type: "ready" | "output" | "input-request" |
 *               "completed" | "execution-error" | "initialization-error", ... }
 *
 * Para detener de forma fiable código síncrono bloqueante, el controlador
 * principal debe ejecutar worker.terminate() y crear un Worker nuevo.
 */

import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
const MAX_SOURCE_CHARS = 65536;
const MAX_OUTPUT_CHARS = 50000;
const INPUT_TIMEOUT_MS = 15000;

let pyodide = null;
let activeExecutionId = null;
let outputChars = 0;
let outputLimitNotified = false;
let inputSequence = 0;
const pendingInputs = new Map();

function post(type, data = {}) {
  self.postMessage({ type, executionId: activeExecutionId, ...data });
}

function sendOutput(message, outputType = "stdout") {
  if (outputChars >= MAX_OUTPUT_CHARS) return;

  const text = String(message ?? "");
  const remaining = MAX_OUTPUT_CHARS - outputChars;
  const chunk = text.slice(0, remaining);
  outputChars += chunk.length;

  if (chunk) post("output", { message: chunk, outputType });

  if (text.length > remaining && !outputLimitNotified) {
    outputLimitNotified = true;
    post("output", {
      message: "\\n[PythonV1] Se alcanzó el límite de salida de esta ejecución.",
      outputType: "stderr"
    });
  }
}

function requestInput(promptText) {
  const executionId = activeExecutionId;
  const requestId = ++inputSequence;

  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      pendingInputs.delete(requestId);
      reject(new Error("Tiempo agotado esperando la respuesta de input()."));
    }, INPUT_TIMEOUT_MS);

    pendingInputs.set(requestId, {
      executionId,
      resolve(value) {
        clearTimeout(timeoutId);
        resolve(value);
      },
      reject(error) {
        clearTimeout(timeoutId);
        reject(error);
      }
    });

    post("input-request", {
      requestId,
      prompt: String(promptText ?? "")
    });
  });
}

async function initialize() {
  try {
    if (
      typeof WebAssembly === "undefined" ||
      typeof WebAssembly.Suspending !== "function" ||
      typeof WebAssembly.promising !== "function"
    ) {
      throw new Error(
        "Este navegador no ofrece JSPI en Web Worker; input() no puede habilitarse en este prototipo."
      );
    }

    pyodide = await loadPyodide({ indexURL: PYODIDE_CDN });
    pyodide.runPython("from pyodide.ffi import run_sync");

    pyodide.setStdout({
      batched(message) { sendOutput(message, "stdout"); }
    });
    pyodide.setStderr({
      batched(message) { sendOutput(message, "stderr"); }
    });

    post("ready", { message: "Worker Python preparado." });
  } catch (error) {
    post("initialization-error", {
      message: error?.message || String(error)
    });
  }
}

const readyPromise = initialize();

self.addEventListener("message", async (event) => {
  const data = event.data || {};

  if (data.type === "input-response") {
    const pending = pendingInputs.get(Number(data.requestId));
    if (
      !pending ||
      pending.executionId !== data.executionId ||
      data.executionId !== activeExecutionId
    ) return;

    pendingInputs.delete(Number(data.requestId));
    pending.resolve(String(data.value ?? ""));
    post("input-accepted", { requestId: Number(data.requestId) });
    return;
  }

  if (data.type !== "run") return;

  if (activeExecutionId !== null) {
    post("execution-error", {
      message: "Ya existe una ejecución activa en este Worker."
    });
    return;
  }

  const executionId = Number(data.executionId);
  const code = data.code;

  if (!Number.isSafeInteger(executionId) || executionId <= 0) return;

  if (typeof code !== "string" || code.length > MAX_SOURCE_CHARS) {
    activeExecutionId = executionId;
    post("execution-error", {
      message: "El programa supera el límite permitido de 64 KB."
    });
    activeExecutionId = null;
    return;
  }

  activeExecutionId = executionId;
  outputChars = 0;
  outputLimitNotified = false;

  try {
    await readyPromise;
    if (!pyodide) throw new Error("Pyodide no pudo inicializarse.");

    await pyodide.loadPackagesFromImports(code);

    pyodide.globals.set("__academy_input_request__", requestInput);
    pyodide.runPython(`
import builtins
from pyodide.ffi import run_sync

def __academia_input__(prompt=""):
    try:
        return run_sync(__academy_input_request__(str(prompt)))
    except Exception as error:
        raise RuntimeError("No fue posible completar input(): " + str(error)) from error

builtins.input = __academia_input__
input = __academia_input__
`);

    pyodide.globals.set("__academy_source__", code);
    await pyodide.runPythonAsync("exec(__academy_source__)");
    post("completed", { message: "Programa ejecutado correctamente." });
  } catch (error) {
    post("execution-error", {
      message: error?.message || String(error)
    });
  } finally {
    for (const [requestId, pending] of pendingInputs) {
      if (pending.executionId === executionId) {
        pending.reject(new Error("La ejecución terminó antes de responder input()."));
        pendingInputs.delete(requestId);
      }
    }
    activeExecutionId = null;
  }
});
