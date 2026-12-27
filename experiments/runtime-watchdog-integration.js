/* Laboratorio de integración: usa el runtime real, sin modificar producción. */
(function () {
  "use strict";

  const runtime = window.ACADEMIA && window.ACADEMIA.PYTHON_RUNTIME;
  const logNode = document.getElementById("log");

  function log(message) {
    const line = String(message);
    logNode.textContent += line + "\n";
  }

  if (!runtime) {
    log("ERROR: no se pudo cargar ACADEMIA.PYTHON_RUNTIME.");
    return;
  }

  runtime.setOutputHandler((message, type) => {
    log("[" + (type || "stdout") + "] " + message);
  });

  function configure(executionMs, inputWaitMs) {
    runtime.executionTimeout = executionMs;
    runtime.inputWaitTimeout = inputWaitMs;
    runtime.responseTimeout = 15000;
  }

  async function runScenario(name, code, expected) {
    log("\n=== " + name + " ===");
    try {
      const result = await runtime.run(code);
      log("RESULT: " + JSON.stringify(result));
      const passed = expected(result);
      log(passed ? "SCENARIO_PASS: " + name : "SCENARIO_FAIL: " + name);
    } catch (error) {
      log("SCENARIO_ERROR: " + name + " — " + (error && error.message || error));
    }
  }

  document.getElementById("cpu").addEventListener("click", () => {
    configure(3000, 15000);
    runtime.setInputHandler(null);
    runScenario(
      "CPU watchdog",
      "while True:\n    pass",
      result => result && result.timedOut === true && result.success === false
    );
  });

  document.getElementById("input-pause").addEventListener("click", () => {
    configure(3000, 15000);
    runtime.setInputHandler((prompt, respond) => {
      log("INPUT_REQUEST: " + prompt + " (respuesta automática en 5 segundos)");
      const timer = setTimeout(() => {
        respond("respuesta-prueba").then(
          () => log("INPUT_RESPONSE_ACCEPTED"),
          error => log("INPUT_RESPONSE_ERROR: " + (error && error.message || error))
        );
      }, 5000);
      return () => clearTimeout(timer);
    });
    runScenario(
      "input() pausa el presupuesto",
      "respuesta = input('Escribe algo: ')\nprint('Respuesta recibida:', respuesta)",
      result => result && result.success === true
    );
  });

  document.getElementById("input-idle").addEventListener("click", () => {
    configure(120000, 4000);
    runtime.setInputHandler((prompt) => {
      log("INPUT_REQUEST sin respuesta: " + prompt);
      return () => {};
    });
    runScenario(
      "input() abandonado",
      "respuesta = input('Esta solicitud no será respondida')\nprint(respuesta)",
      result => result && result.timedOut === true && result.success === false
    );
  });

  document.getElementById("normal").addEventListener("click", () => {
    configure(10000, 15000);
    runtime.setInputHandler(null);
    runScenario(
      "Ejecución normal",
      "print('WATCHDOG_NORMAL_OK')",
      result => result && result.success === true
    );
  });

  document.getElementById("stop").addEventListener("click", () => {
    log(runtime.stop() ? "MANUAL_STOP_SENT" : "NO_ACTIVE_RUN");
  });

  document.getElementById("clear").addEventListener("click", () => {
    logNode.textContent = "";
  });

  log("Runtime real cargado. Versión: " + runtime.version);
  log("No se modifica la rama funcional ni el despliegue.");
})();
