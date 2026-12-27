/* Fase 4I-B: pruebas de integración con Blockly y el runtime real. */
(function () {
  "use strict";

  const runtime = window.ACADEMIA && window.ACADEMIA.PYTHON_RUNTIME;
  const logNode = document.getElementById("log");
  const inputArea = document.getElementById("input-area");
  let outputCapture = "";
  let outputLoopFinished = false;
  let activeTest = false;

  function log(message) {
    logNode.textContent += String(message) + "\n";
  }

  function setOutput(message, type) {
    const value = String(message ?? "");
    outputCapture += value;
    if (type === "stdout" && value.includes("OUTPUT_LOOP_FINISHED")) {
      outputLoopFinished = true;
    }
    log("[" + (type || "stdout") + "] " + value);
  }

  if (!runtime) {
    log("ERROR: runtime no disponible.");
    return;
  }

  runtime.setOutputHandler(setOutput);

  function reset(executionMs = 120000, inputWaitMs = 300000) {
    outputCapture = "";
    outputLoopFinished = false;
    runtime.executionTimeout = executionMs;
    runtime.inputWaitTimeout = inputWaitMs;
    runtime.responseTimeout = 15000;
  }

  async function scenario(name, action, verify) {
    if (activeTest || runtime.isRunning) {
      log("RECHAZADO: espera a que termine la prueba actual.");
      return;
    }
    activeTest = true;
    log("\n=== " + name + " ===");
    try {
      const result = await action();
      log("RESULT: " + JSON.stringify(result));
      const ok = verify(result);
      log((ok ? "SCENARIO_PASS: " : "SCENARIO_FAIL: ") + name);
    } catch (error) {
      log("SCENARIO_ERROR: " + name + " — " + (error && error.message || error));
    } finally {
      runtime.setInputHandler(null);
      activeTest = false;
    }
  }

  function generateBlocklyPython() {
    if (!window.Blockly || !window.python || !window.ACADEMIA.BLOCKS ||
        window.ACADEMIA.BLOCKS.initialized !== true) {
      throw new Error("Blockly o los bloques personalizados no se inicializaron.");
    }
    const workspace = new Blockly.Workspace();
    try {
      const printBlock = workspace.newBlock("text_print");
      const textBlock = workspace.newBlock("text");
      textBlock.setFieldValue("BLOCKLY_RUNTIME_OK", "TEXT");
      printBlock.getInput("TEXT").connection.connect(textBlock.outputConnection);
      const code = window.python.pythonGenerator.workspaceToCode(workspace);
      if (!code.includes("BLOCKLY_RUNTIME_OK")) {
        throw new Error("Blockly no generó el código Python esperado.");
      }
      return code;
    } finally {
      workspace.dispose();
    }
  }

  document.getElementById("test-blockly").addEventListener("click", () => {
    reset();
    scenario("Blockly → Python → Pyodide", async () => {
      const code = generateBlocklyPython();
      log("PYTHON_GENERADO:\n" + code);
      return runtime.run(code);
    }, result => result && result.success === true && outputCapture.includes("BLOCKLY_RUNTIME_OK"));
  });

  document.getElementById("test-package").addEventListener("click", () => {
    reset(120000);
    scenario("Importar NumPy", () => runtime.run(
      "import numpy as np\nresultado = np.array([2, 3, 5])\nprint('NUMPY_OK:', int(resultado.sum()))"
    ), result => result && result.success === true && outputCapture.includes("NUMPY_OK: 10"));
  });

  document.getElementById("test-input").addEventListener("click", () => {
    reset(30000, 60000);
    runtime.setInputHandler((prompt, respond) => {
      const form = document.createElement("form");
      const label = document.createElement("label");
      const field = document.createElement("input");
      const submit = document.createElement("button");
      label.textContent = String(prompt || "Escribe tu respuesta: ");
      field.type = "text";
      field.required = true;
      submit.type = "submit";
      submit.textContent = "Enviar respuesta";
      label.appendChild(field);
      form.append(label, submit);
      inputArea.replaceChildren(form);
      field.focus();
      const cleanup = () => {
        form.removeEventListener("submit", onSubmit);
        form.remove();
        inputArea.textContent = "Entrada finalizada.";
      };
      async function onSubmit(event) {
        event.preventDefault();
        submit.disabled = true;
        field.disabled = true;
        try {
          await respond(field.value);
          cleanup();
        } catch (error) {
          log("INPUT_ERROR: " + (error.message || error));
          submit.disabled = false;
          field.disabled = false;
        }
      }
      form.addEventListener("submit", onSubmit);
      return cleanup;
    });
    scenario("input() manual", () => runtime.run(
      "nombre = input('Escribe tu nombre: ')\nprint('SALUDO_OK:', nombre)"
    ), result => result && result.success === true && outputCapture.includes("SALUDO_OK:"));
  });

  document.getElementById("test-stop").addEventListener("click", () => {
    reset(120000);
    scenario("Detención manual", async () => {
      const pending = runtime.run("while True:\n    pass");
      await new Promise(resolve => setTimeout(resolve, 1500));
      const stopAccepted = runtime.stop();
      const result = await pending;
      return { stopAccepted, result };
    }, value => value && value.stopAccepted === true && value.result && value.result.stopped === true);
  });

  document.getElementById("test-output").addEventListener("click", () => {
    reset(30000);
    scenario("Límite de salida", async () => {
      const result = await runtime.run(
        "for i in range(100):\n    print('X' * 1000)\nprint('OUTPUT_LOOP_FINISHED')"
      );
      const warningSeen = outputCapture.includes("Se alcanzó el límite de salida");
      const loopFinishedSeen = outputLoopFinished;
      log("OUTPUT_DIAGNOSTICS: capturedChars=" + outputCapture.length +
        "; warningSeen=" + warningSeen +
        "; loopFinishedSeen=" + loopFinishedSeen);
      return { result, capturedChars: outputCapture.length, warningSeen, loopFinishedSeen };
    }, value => value && value.result && value.result.success === true &&
      value.warningSeen === true && value.loopFinishedSeen === false &&
      value.capturedChars <= 52000);
  });

  document.getElementById("test-concurrency").addEventListener("click", () => {
    reset(30000);
    scenario("Bloqueo de concurrencia", async () => {
      const first = runtime.run("while True:\n    pass");
      await new Promise(resolve => setTimeout(resolve, 1500));
      const second = await runtime.run("print('NO_DEBE_EJECUTARSE')");
      const stopAccepted = runtime.stop();
      const firstResult = await first;
      return { second, stopAccepted, firstResult };
    }, value => value && value.second && value.second.success === false &&
      /Ya existe un programa/.test(value.second.message) &&
      value.stopAccepted === true && value.firstResult && value.firstResult.stopped === true);
  });

  document.getElementById("test-normal").addEventListener("click", () => {
    reset();
    scenario("Ejecución normal", () => runtime.run("print('RUNTIME_NORMAL_OK')"),
      result => result && result.success === true && outputCapture.includes("RUNTIME_NORMAL_OK"));
  });

  document.getElementById("stop").addEventListener("click", () => {
    log(runtime.stop() ? "MANUAL_STOP_SENT" : "NO_ACTIVE_RUN");
  });
  document.getElementById("clear").addEventListener("click", () => {
    logNode.textContent = "";
    outputCapture = "";
  });

  log("Laboratorio integrado cargado.");
  log("Blockly: " + (window.Blockly ? "disponible" : "NO disponible"));
  log("Bloques personalizados: " + (window.ACADEMIA.BLOCKS && window.ACADEMIA.BLOCKS.initialized ? "disponibles" : "NO disponibles"));
  log("Runtime Pyodide: " + runtime.version);
})();
