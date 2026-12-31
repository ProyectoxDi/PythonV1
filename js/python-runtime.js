
/* ==========================================================
   ACADEMIA PYTHON
   ETAPA D2 - MOTOR DE EJECUCIÓN PYTHON INTERACTIVO
   PYODIDE 0.314.0 + IFRAME AISLADO + JSPI + INPUT()
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.PYTHON_RUNTIME = {

  version: "0.314.0",

  cdn: "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/",

  channel: "ACADEMIA_PYTHON_RUNTIME",

  frame: null,
  activeRun: null,

  outputHandler: null,
  inputHandler: null,

  isLoading: false,
  isRunning: false,
  isReady: false,

  executionId: 0,

  responseTimeout: 15000,
  initializationTimeout: 120000,
  executionTimeout: 120000,
  inputWaitTimeout: 300000,


  /* ========================================================
     CONFIGURAR SALIDA
     ======================================================== */

  setOutputHandler: function (handler) {

    this.outputHandler =
      typeof handler === "function"
        ? handler
        : null;

  },


  /* ========================================================
     CONFIGURAR ENTRADA
     ======================================================== */

  setInputHandler: function (handler) {

    this.inputHandler =
      typeof handler === "function"
        ? handler
        : null;

  },


  /* ========================================================
     ENVIAR SALIDA A LA INTERFAZ
     ======================================================== */

  emitOutput: function (message, type) {

    if (this.outputHandler) {

      try {

        this.outputHandler(
          String(message ?? ""),
          type || "stdout"
        );

      } catch (error) {

        console.error(
          "[ACADEMIA PYTHON] Error en outputHandler:",
          error
        );

      }

      return;

    }

    console.log("[PYTHON]", message);

  },


  /* ========================================================
     CONSTRUIR DOCUMENTO DEL IFRAME
     ======================================================== */

  buildFrameDocument: function (executionId) {
    const bootstrapPython = `
import builtins

from pyodide.ffi import run_sync


def __academia_input__(prompt=""):

    try:

        return run_sync(
            __academy_input_request__(str(prompt))
        )

    except Exception as error:

        raise RuntimeError(
            "No fue posible completar input(). "
            "Comprueba la compatibilidad del navegador "
            "con JSPI y vuelve a intentarlo. "
            + str(error)
        ) from error


builtins.input = __academia_input__

input = __academia_input__
`;

    const scriptURL = new URL("/js/python-runtime-frame.js", window.location.origin).href;
    const escapeAttribute = (value) => String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Academia Python Runtime</title>
</head>
<body>
  <script
    src="${escapeAttribute(scriptURL)}"
    data-pyodide-cdn="${escapeAttribute(this.cdn)}"
    data-channel="${escapeAttribute(this.channel)}"
    data-execution-id="${escapeAttribute(executionId)}"
    data-input-bootstrap="${escapeAttribute(bootstrapPython)}"
  ><\/script>
</body>
</html>
`;
  },


  /* ========================================================
     CREAR IFRAME
     ======================================================== */

  createFrame: function (executionId) {

    if (this.frame) {

      this.removeFrame(this.frame);

    }


    this.isReady = false;


    const frame = document.createElement("iframe");


    frame.setAttribute(
      "sandbox",
      "allow-scripts"
    );

    frame.setAttribute(
      "aria-hidden",
      "true"
    );

    frame.setAttribute(
      "title",
      "Entorno aislado de ejecución Python"
    );


    frame.tabIndex = -1;

    frame.style.position = "fixed";
    frame.style.width = "1px";
    frame.style.height = "1px";
    frame.style.opacity = "0";
    frame.style.pointerEvents = "none";
    frame.style.border = "0";
    frame.style.left = "-10000px";
    frame.style.top = "0";


    frame.srcdoc = this.buildFrameDocument(
      executionId
    );


    this.frame = frame;

    document.body.appendChild(frame);


    return frame;

  },


  /* ========================================================
     ELIMINAR IFRAME
     ======================================================== */

  removeFrame: function (targetFrame) {

    const frameToRemove = targetFrame || this.frame;

    if (!frameToRemove) {

      return;

    }


    try {

      frameToRemove.remove();

    } catch (error) {

      try {

        if (frameToRemove.parentNode) {

          frameToRemove.parentNode.removeChild(
            frameToRemove
          );

        }

      } catch (removeError) {

        console.warn(
          "[ACADEMIA PYTHON] No fue posible eliminar el iframe:",
          removeError
        );

      }

    }


    if (this.frame === frameToRemove) {

      this.frame = null;

      this.isReady = false;

    }

  },


  /* ========================================================
     LIMPIAR TEMPORIZADOR DE RESPUESTA
     ======================================================== */

  clearResponseTimeout: function (activeRun) {

    if (
      !activeRun ||
      activeRun.responseTimeoutId === null ||
      activeRun.responseTimeoutId === undefined
    ) {

      return;

    }


    clearTimeout(activeRun.responseTimeoutId);

    activeRun.responseTimeoutId = null;

  },


  /* ========================================================
     RESOLVER O RECHAZAR CONFIRMACIÓN DE INPUT()
     ======================================================== */

  settleInputResponse: function (
    activeRun,
    success,
    value
  ) {

    if (

      !activeRun ||

      !activeRun.responsePending ||

      typeof activeRun.responseResolve !== "function" ||

      typeof activeRun.responseReject !== "function"

    ) {

      return false;

    }


    const resolve = activeRun.responseResolve;

    const reject = activeRun.responseReject;


    this.clearResponseTimeout(activeRun);


    activeRun.responseResolve = null;

    activeRun.responseReject = null;

    activeRun.responsePending = false;


    if (success) {

      resolve(value);

    } else {

      const error = value instanceof Error
        ? value
        : new Error(
            String(value || "No se pudo confirmar la respuesta de input().")
          );

      reject(error);

    }


    return true;

  },


  /* ========================================================
     ENVIAR RESPUESTA A INPUT()
     ======================================================== */

  sendInputResponse: function (
    requestId,
    value,
    executionId
  ) {

    const activeRun = this.activeRun;

    const numericId = Number(requestId);

    const expectedExecutionId =
      executionId ?? (
        activeRun ? activeRun.id : null
      );


    /*
     * El método siempre devuelve una Promise.
     * Los rechazos permiten que el editor gestione
     * todos los errores mediante await/catch.
     */

    if (

      !activeRun ||

      !this.isRunning ||

      !this.frame ||

      activeRun.id !== expectedExecutionId ||

      activeRun.pendingInputRequestId !== numericId ||

      activeRun.responsePending ||

      !activeRun.inputSession ||

      activeRun.inputSession.closed ||

      activeRun.inputSession.answered

    ) {

      return Promise.reject(
        new Error(
          "La solicitud de entrada ya no está disponible."
        )
      );

    }


    if (
      !Number.isSafeInteger(numericId) ||
      numericId <= 0
    ) {

      return Promise.reject(
        new Error(
          "El identificador de la solicitud de entrada no es válido."
        )
      );

    }


    const targetFrame = activeRun.frame;

    if (
      !targetFrame ||
      targetFrame !== this.frame ||
      !targetFrame.contentWindow
    ) {

      return Promise.reject(
        new Error(
          "El entorno Python ya no está disponible."
        )
      );

    }


    let resolveResponse;
    let rejectResponse;


    /*
     * La Promise se crea antes de enviar el mensaje.
     * Solo se resolverá cuando llegue input-accepted.
     */

    const responsePromise = new Promise((resolve, reject) => {

      resolveResponse = resolve;

      rejectResponse = reject;

    });


    try {

      /* ==========================================
         REGISTRAR ESTADO ANTES DEL ENVÍO
         ========================================== */

      activeRun.responsePending = true;

      activeRun.responseResolve = resolveResponse;

      activeRun.responseReject = rejectResponse;


      /* ==========================================
         TIEMPO MÁXIMO DE CONFIRMACIÓN
         ========================================== */

      activeRun.responseTimeoutId = setTimeout(() => {

        if (

          this.activeRun !== activeRun ||

          activeRun.id !== expectedExecutionId ||

          activeRun.pendingInputRequestId !== numericId ||

          !activeRun.responsePending

        ) {

          return;

        }


        const timeoutError = new Error(
          "No se pudo confirmar la respuesta de input()."
        );


        this.emitOutput(

          "No se recibió confirmación de la respuesta. Se interrumpió la ejecución.",

          "error"

        );


        /*
         * Rechazar la Promise antes de finalizar.
         */

        this.settleInputResponse(

          activeRun,

          false,

          timeoutError

        );


        activeRun.finish({

          success: false,

          message: timeoutError.message

        });

      }, this.responseTimeout);


      /* ==========================================
         ENVIAR RESPUESTA
         ========================================== */

      if (!activeRun.port) throw new Error("El canal privado de Python no está disponible.");
      activeRun.port.postMessage({
        type: "input-response",
        executionId: activeRun.id,
        requestId: numericId,
        value: String(value ?? "")
      });


      return responsePromise;

    } catch (error) {

      this.settleInputResponse(

        activeRun,

        false,

        error

      );


      this.emitOutput(

        "Error al enviar la respuesta: " +
        (error.message || String(error)),

        "error"

      );


      activeRun.finish({

        success: false,

        message:
          "No se pudo enviar la respuesta de input()."

      });


      return responsePromise;

    }

  },


  /* ========================================================
     EJECUTAR PROGRAMA
     ======================================================== */

  run: function (code) {

    if (this.isRunning) {

      return Promise.resolve({

        success: false,

        message: "Ya existe un programa en ejecución."

      });

    }


    if (
      typeof code !== "string" ||
      !code.trim()
    ) {

      return Promise.resolve({

        success: false,

        message: "No hay código Python para ejecutar."

      });

    }

    if (code.length > 65536) {
      return Promise.resolve({
        success: false,
        message: "El programa supera el límite permitido de 64 KB."
      });
    }

    if (!document.body) {

      return Promise.resolve({

        success: false,

        message: "No se encontró el documento principal."

      });

    }


    this.isRunning = true;

    this.isLoading = true;

    this.isReady = false;

    this.executionId++;


    const currentExecutionId = this.executionId;


    this.emitOutput(

      "Creando entorno Python aislado...",

      "system"

    );


    return new Promise((resolve) => {

      let frame = null;

      let settled = false;

      let readyReceived = false;

      let initializationTimeoutId = null;
      let executionTimeoutId = null;
      let inputWaitTimeoutId = null;
      let executionTimeRemaining = Math.max(1000, Number(this.executionTimeout) || 120000);
      let executionSegmentStartedAt = null;

      let inputSession = null;

      const clearExecutionTimeout = () => {
        if (executionTimeoutId !== null) {
          clearTimeout(executionTimeoutId);
          executionTimeoutId = null;
        }
        executionSegmentStartedAt = null;
      };

      const clearInputWaitTimeout = () => {
        if (inputWaitTimeoutId !== null) {
          clearTimeout(inputWaitTimeoutId);
          inputWaitTimeoutId = null;
        }
      };

      const finishExecutionTimeout = () => {
        if (settled || !this.activeRun || this.activeRun.id !== currentExecutionId) return;
        this.emitOutput(
          "La ejecución superó el tiempo máximo permitido y el entorno Python fue reiniciado.",
          "error"
        );
        finish({
          success: false,
          stopped: true,
          timedOut: true,
          message: "La ejecución superó el límite de tiempo permitido."
        });
      };

      const startExecutionTimeout = () => {
        if (settled || executionTimeoutId !== null || inputSession) return;
        if (executionTimeRemaining <= 0) {
          finishExecutionTimeout();
          return;
        }
        executionSegmentStartedAt = Date.now();
        executionTimeoutId = setTimeout(() => {
          executionTimeoutId = null;
          executionSegmentStartedAt = null;
          executionTimeRemaining = 0;
          finishExecutionTimeout();
        }, executionTimeRemaining);
      };

      const pauseExecutionTimeout = () => {
        if (executionTimeoutId === null) return;
        clearTimeout(executionTimeoutId);
        executionTimeoutId = null;
        if (executionSegmentStartedAt !== null) {
          executionTimeRemaining = Math.max(
            0,
            executionTimeRemaining - (Date.now() - executionSegmentStartedAt)
          );
        }
        executionSegmentStartedAt = null;
      };


      /* ==============================================
         LIMPIAR SESIÓN DE ENTRADA
         ============================================== */

      const clearInputSession = (
        session,
        notifyFrame = true,
        cleanupUI = true
      ) => {

        if (!session || session.closed) {

          return;

        }


        session.closed = true;
        clearInputWaitTimeout();


        const activeRun = this.activeRun;

        if (

          activeRun &&

          activeRun.id === currentExecutionId

        ) {

          /*
           * Si existe una respuesta enviada que todavía
           * espera input-accepted, rechazar su Promise
           * antes de limpiar el estado de la solicitud.
           */

          if (
            activeRun.pendingInputRequestId === session.requestId &&
            activeRun.responsePending
          ) {

            this.settleInputResponse(

              activeRun,

              false,

              new Error(
                "La solicitud de entrada fue cancelada antes de recibir confirmación."
              )

            );

          }


          if (
            activeRun.pendingInputRequestId === session.requestId
          ) {

            activeRun.waitingForInput = false;

            activeRun.pendingInputRequestId = null;

            activeRun.responsePending = false;

          }

          if (activeRun.inputSession === session) {

            activeRun.inputSession = null;

          }

        }


        if (inputSession === session) {

          inputSession = null;

        }

        if (!settled && this.activeRun && this.activeRun.id === currentExecutionId) {
          startExecutionTimeout();
        }


        if (notifyFrame && activeRun && activeRun.port) {
          try {
            activeRun.port.postMessage({
              type: "cancel-input",
              executionId: currentExecutionId,
              requestId: session.requestId
            });
          } catch (error) {
            // El canal puede estar finalizando.
          }
        }


        /*
         * La limpieza visual es independiente de la
         * liberación interna de la sesión.
         *
         * En input-accepted no se ejecuta cancelUI:
         * el editor debe continuar su submitHandler
         * después de recibir la confirmación.
         */

        if (
          cleanupUI &&
          typeof session.cancelUI === "function"
        ) {

          try {

            session.cancelUI();

          } catch (error) {

            console.warn(
              "[ACADEMIA PYTHON] Error al limpiar formulario:",
              error
            );

          }

        }

      };


      /* ==============================================
         FINALIZAR EJECUCIÓN
         ============================================== */

      const finish = (
        result,
        removeFrame = true
      ) => {

        if (settled) {

          return;

        }


        settled = true;


        /* ==========================================
           CANCELAR TIEMPO DE INICIALIZACIÓN
           ========================================== */

        if (initializationTimeoutId !== null) {

          clearTimeout(initializationTimeoutId);

          initializationTimeoutId = null;

        }

        clearExecutionTimeout();
        clearInputWaitTimeout();


        /* ==========================================
           RECHAZAR RESPUESTA PENDIENTE
           ========================================== */

        const currentRun = this.activeRun;

        if (
          currentRun &&
          currentRun.id === currentExecutionId
        ) {

          this.settleInputResponse(

            currentRun,

            false,

            new Error(
              result.message ||
              "La ejecución fue finalizada antes de confirmar la respuesta."
            )

          );

        }


        /* ==========================================
           LIMPIAR SESIÓN DE ENTRADA ACTIVA
           ========================================== */

        if (inputSession) {

          clearInputSession(
            inputSession,
            true
          );

        }


        /* ==========================================
           AVISAR AL IFRAME
           ========================================== */

        const targetFrame = frame || this.frame;
        if (activeRun && activeRun.port) {
          try {
            activeRun.port.postMessage({
              type: "cancel-all-inputs",
              executionId: currentExecutionId
            });
          } catch (error) {
            // El canal puede estar cerrado.
          }
          activeRun.port.onmessage = null;
          activeRun.port.close();
          activeRun.port = null;
        }


        /* ==========================================
           ELIMINAR IFRAME CORRECTO
           ========================================== */

        if (removeFrame) {

          this.removeFrame(targetFrame);

        }


        /* ==========================================
           LIBERAR ESTADO DEL MOTOR
           ========================================== */

        if (

          this.activeRun &&

          this.activeRun.id === currentExecutionId

        ) {

          this.activeRun = null;

        }


        if (
          this.executionId === currentExecutionId
        ) {

          this.isLoading = false;

          this.isRunning = false;

          this.isReady = false;

        }


        resolve(result);

      };


      /* ==============================================
         RECIBIR MENSAJES DEL IFRAME
         ============================================== */

      const messageHandler = (event) => {
        if (settled) return;
        const data = event.data;
        if (!data || data.executionId !== currentExecutionId) return;
        switch (data.type) {


          /* ========================================
             MENSAJE DEL SISTEMA
             ======================================== */

          case "system":

            this.emitOutput(

              data.message,

              "system"

            );

            break;


          /* ========================================
             PYODIDE LISTO
             ======================================== */

          case "ready":

            if (readyReceived) {

              break;

            }


            readyReceived = true;

            this.isLoading = false;

            this.isReady = true;


            this.emitOutput(

              data.message ||
              "Entorno Python preparado correctamente.",

              "system"

            );


            /* ==================================
               ENVIAR CÓDIGO AL IFRAME
               ================================== */

            try {

              if (
                !frame.contentWindow ||
                frame !== this.frame
              ) {

                throw new Error(
                  "El iframe de ejecución ya no está disponible."
                );

              }


              if (!activeRun.port) throw new Error("El canal privado de Python no está disponible.");
              startExecutionTimeout();
              activeRun.port.postMessage({
                type: "run",
                executionId: currentExecutionId,
                code
              });


              /* ==================================
                 CANCELAR TIEMPO DE INICIALIZACIÓN
                 ================================== */

              if (initializationTimeoutId !== null) {

                clearTimeout(initializationTimeoutId);

                initializationTimeoutId = null;

              }

            } catch (error) {

              this.emitOutput(

                "No fue posible iniciar el programa: " +
                (error.message || String(error)),

                "error"

              );


              finish({

                success: false,

                message:
                  "Error al enviar el código al entorno Python."

              });

            }

            break;


          /* ========================================
             SALIDA PYTHON
             ======================================== */

          case "output":

            this.emitOutput(

              data.message,

              data.outputType || "stdout"

            );

            break;


          /* ========================================
             SOLICITUD INPUT()
             ======================================== */

          case "input-request": {

            const requestId = Number(data.requestId);

            const promptText = String(
              data.prompt ?? ""
            );


            if (

              !Number.isSafeInteger(requestId) ||

              requestId <= 0

            ) {

              break;

            }


            const activeRun = this.activeRun;


            if (

              !activeRun ||

              activeRun.id !== currentExecutionId ||

              activeRun.frame !== frame

            ) {

              break;

            }


            /* ==================================
               VALIDAR SOLICITUD REPETIDA
               ================================== */

            if (

              activeRun.waitingForInput ||

              activeRun.pendingInputRequestId !== null ||

              inputSession !== null

            ) {

              this.emitOutput(

                "Se recibió una solicitud de entrada mientras otra estaba pendiente.",

                "error"

              );


              finish({

                success: false,

                message:
                  "Se detectó una solicitud de entrada duplicada."

              });

              break;

            }


            /* ==================================
               COMPROBAR INTERFAZ DE ENTRADA
               ================================== */

            if (!this.inputHandler) {

              const message =
                "No se encuentra disponible la interfaz para responder input().";


              this.emitOutput(
                message,
                "error"
              );


              finish({

                success: false,

                message: message

              });

              break;

            }


            activeRun.waitingForInput = true;

            activeRun.pendingInputRequestId =
              requestId;

            activeRun.responsePending = false;


            const session = {

              requestId: requestId,

              executionId: currentExecutionId,

              answered: false,

              closed: false,

              cancelUI: null,

              cancel: null

            };


            inputSession = session;

            activeRun.inputSession = session;
            pauseExecutionTimeout();
            inputWaitTimeoutId = setTimeout(() => {
              if (settled || inputSession !== session || session.closed) return;
              this.emitOutput(
                "La solicitud de input() expiró por inactividad. El entorno Python fue reiniciado.",
                "error"
              );
              finish({
                success: false,
                stopped: true,
                timedOut: true,
                message: "Se agotó el tiempo de espera para responder a input()."
              });
            }, Math.max(1000, Number(this.inputWaitTimeout) || 300000));


            /* ==================================
               RESPONDER AL PROGRAMA PYTHON
               ================================== */

            const respond = (value) => {

              if (

                session.closed ||

                session.answered ||

                settled ||

                this.activeRun !== activeRun ||

                activeRun.id !== currentExecutionId ||

                activeRun.inputSession !== session ||

                activeRun.frame !== frame

              ) {

                return Promise.reject(
                  new Error(
                    "La solicitud de entrada ya fue respondida o cancelada."
                  )
                );

              }


              const response = this.sendInputResponse(

                requestId,

                value,

                currentExecutionId

              );


              /*
               * sendInputResponse siempre devuelve una
               * Promise. Una respuesta rechazada será
               * gestionada por el catch del editor.
               */

              if (!response || typeof response.then !== "function") {

                return Promise.reject(
                  new Error(
                    "El motor no pudo iniciar la confirmación de input()."
                  )
                );

              }


              /*
               * Bloquear nuevos envíos mientras se espera
               * la confirmación del iframe.
               */

              session.answered = true;


              /*
               * La Promise se resuelve únicamente cuando
               * llega input-accepted.
               */

              return response;

            };


            /* ==================================
               CANCELAR SOLICITUD E INTERFAZ
               ================================== */

            const cancel = () => {

              if (
                session.closed ||
                settled
              ) {

                return false;

              }


              /*
               * La limpieza de la sesión rechaza primero
               * cualquier Promise de confirmación pendiente.
               */

              clearInputSession(
                session,
                true
              );


              finish({

                success: false,

                stopped: true,

                cancelled: true,

                message:
                  "La ejecución fue cancelada durante la entrada de datos."

              });


              return true;

            };


            session.cancel = cancel;


            /* ==================================
               MOSTRAR FORMULARIO
               ================================== */

            try {

              const cancelUI = this.inputHandler(

                promptText,

                respond

              );


              if (
                typeof cancelUI === "function"
              ) {

                session.cancelUI = cancelUI;

              }


              /*
               * Si el formulario se cerró durante
               * inputHandler, ejecutar su limpieza
               * inmediatamente al recibir el callback.
               */

              if (
                session.closed &&
                typeof session.cancelUI === "function"
              ) {

                session.cancelUI();

              }

            } catch (error) {

              this.emitOutput(

                error.message || String(error),

                "error"

              );


              finish({

                success: false,

                message:
                  "No fue posible mostrar el formulario de entrada."

              });

            }


            break;

          }


          /* ========================================
             CONFIRMACIÓN DE RESPUESTA INPUT()
             ======================================== */

          case "input-accepted": {

            const requestId = Number(data.requestId);

            const activeRun = this.activeRun;

            const session = inputSession;


            if (

              !Number.isSafeInteger(requestId) ||

              requestId <= 0 ||

              !activeRun ||

              activeRun.id !== currentExecutionId ||

              activeRun.pendingInputRequestId !== requestId ||

              !activeRun.responsePending ||

              !session ||

              session.closed ||

              session.requestId !== requestId ||

              !session.answered ||

              activeRun.inputSession !== session

            ) {

              break;

            }


            /*
             * La confirmación significa que el iframe
             * recibió y aceptó la respuesta.
             *
             * Resolver primero la Promise permite que
             * el await del editor continúe correctamente.
             */

            this.settleInputResponse(

              activeRun,

              true,

              true

            );


            /*
             * Liberar la sesión interna sin ejecutar
             * cancelUI.
             *
             * El editor debe continuar su submitHandler
             * y encargarse de limpiar el formulario,
             * registrar la respuesta y actualizar el estado.
             */

            clearInputSession(
              session,
              false,
              false
            );


            break;

          }


          /* ========================================
             EJECUCIÓN COMPLETADA
             ======================================== */

          case "completed":

            this.emitOutput(

              data.message ||
              "Ejecución finalizada correctamente.",

              "success"

            );


            finish({

              success: true,

              message:
                "Programa ejecutado correctamente."

            });

            break;


          /* ========================================
             ERROR DE INICIALIZACIÓN
             ======================================== */

          case "initialization-error":

            this.emitOutput(

              data.message,

              "error"

            );


            finish({

              success: false,

              message:
                data.message ||
                "Error al inicializar Python."

            });

            break;


          /* ========================================
             ERROR DE EJECUCIÓN
             ======================================== */

          case "execution-error":

          case "error":

            this.emitOutput(

              data.message,

              "stderr"

            );


            finish({

              success: false,

              message:
                data.message ||
                "Error durante la ejecución."

            });

            break;

        }

      };


      /* ==============================================
         REGISTRAR EJECUCIÓN ACTIVA
         ============================================== */

      const activeRun = {

        id: currentExecutionId,

        finish: finish,

        frame: null,

        waitingForInput: false,

        pendingInputRequestId: null,

        responsePending: false,

        responseTimeoutId: null,

        responseResolve: null,

        responseReject: null,

        inputSession: null,
        port: null
      };


      this.activeRun = activeRun;


      /* El listener se registra sobre el puerto privado al establecer el canal. */


      /* ==============================================
         TIEMPO MÁXIMO DE INICIALIZACIÓN
         ============================================== */

      initializationTimeoutId = setTimeout(() => {

        if (
          settled ||
          this.activeRun !== activeRun
        ) {

          return;

        }


        finish({

          success: false,

          message:
            "El entorno Python tardó demasiado en inicializarse. Comprueba tu conexión a internet."

        });

      }, this.initializationTimeout);


      /* ==============================================
         CREAR IFRAME CON CONTROL DE ERRORES
         ============================================== */

      try {

        frame = this.createFrame(
          currentExecutionId
        );


        activeRun.frame = frame;

        const channel = new MessageChannel();
        activeRun.port = channel.port1;
        activeRun.port.onmessage = messageHandler;
        activeRun.port.start();

        frame.addEventListener("load", function () {
          if (settled || this.activeRun !== activeRun || !frame.contentWindow || !activeRun.port) return;
          try {
            frame.contentWindow.postMessage({
              type: "ACADEMIA_CONNECT",
              executionId: currentExecutionId
            }, "*", [channel.port2]);
          } catch (error) {
            finish({
              success: false,
              message: "No se pudo establecer el canal privado del entorno Python."
            });
          }
        }.bind(this), { once: true });

      } catch (error) {

        this.emitOutput(

          "No fue posible crear el entorno Python: " +
          (error.message || String(error)),

          "error"

        );


        finish({

          success: false,

          message:
            "No fue posible crear el iframe de ejecución."

        });

        return;

      }


      this.emitOutput(

        "Cargando Pyodide...",

        "system"

      );

    });

  },


  /* ========================================================
     DETENER PROGRAMA
     ======================================================== */

  stop: function () {

    if (
      !this.isRunning ||
      !this.activeRun
    ) {

      return false;

    }


    this.emitOutput(

      "Deteniendo programa...",

      "warning"

    );


    const activeRun = this.activeRun;


    activeRun.finish({

      success: false,

      stopped: true,

      message:
        "El programa fue detenido por el usuario."

    });


    this.emitOutput(

      "Programa detenido. Entorno Python liberado.",

      "warning"

    );


    return true;

  },


  /* ========================================================
     ESTADO DEL MOTOR
     ======================================================== */

  getStatus: function () {

    const activeRun = this.activeRun;


    return {

      version: this.version,

      isolated: true,

      loaded: Boolean(

        this.isReady &&

        this.frame &&

        activeRun &&

        activeRun.frame === this.frame

      ),

      loading: this.isLoading,

      running: this.isRunning,

      waitingForInput: Boolean(

        activeRun &&

        activeRun.waitingForInput

      ),

      responsePending: Boolean(

        activeRun &&

        activeRun.responsePending

      ),

      executionId: this.executionId

    };

  },


  /* ========================================================
     LIBERAR RECURSOS
     ======================================================== */

  dispose: function () {

    if (this.isRunning && this.activeRun) {

      this.stop();

    } else {

      this.removeFrame();

    }


    this.isLoading = false;

    this.isRunning = false;

    this.isReady = false;

    this.activeRun = null;


    this.setInputHandler(null);

    this.setOutputHandler(null);

  }

};


/* ==========================================================
   FIN DEL MOTOR PYTHON INTERACTIVO
   ========================================================== */
