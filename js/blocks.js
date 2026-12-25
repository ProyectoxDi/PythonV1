
/* ==========================================================
   ACADEMIA PYTHON
   BLOQUES PERSONALIZADOS DE PROGRAMACIÓN
   BLOCKLY 10.4.3 + GENERADOR PYTHON

   RESPONSABILIDADES:
   - Registrar bloques personalizados.
   - Registrar sus generadores Python.
   - Proporcionar bloques de entrada interactiva.
   - Proporcionar bloques de diccionarios.
   - Mantener compatibilidad con PYTHON_RUNTIME D2.
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.BLOCKS = {

  version: "1.1.0",

  initialized: false,


  /* ========================================================
     COMPROBAR DEPENDENCIAS
     ======================================================== */

  checkDependencies: function () {

    const BlocklyLibrary = window.Blockly;

    const PythonLibrary = window.python;

    if (!BlocklyLibrary) {

      throw new Error(
        "No se encontró Blockly. No es posible registrar los bloques personalizados."
      );

    }

    if (
      !PythonLibrary ||
      !PythonLibrary.pythonGenerator
    ) {

      throw new Error(
        "No se encontró el generador Python de Blockly."
      );

    }

    if (
      !BlocklyLibrary.Blocks ||
      !PythonLibrary.pythonGenerator.forBlock
    ) {

      throw new Error(
        "La versión de Blockly no dispone de la estructura necesaria para registrar los bloques."
      );

    }

    if (
      typeof BlocklyLibrary.FieldTextInput !== "function"
    ) {

      throw new Error(
        "Blockly no dispone de FieldTextInput."
      );

    }

    return true;

  },


  /* ========================================================
     DEFINIR BLOQUES PERSONALIZADOS
     ======================================================== */

  registerBlocks: function () {

    const BlocklyLibrary = window.Blockly;


    /* ======================================================
       BLOQUES DE ENTRADA INTERACTIVA
       ====================================================== */


    /*
     * BLOQUE 1: ENTRADA DE TEXTO
     *
     * Código generado:
     * input()
     *
     * Con pregunta:
     * input("¿Cómo te llamas?")
     */

    if (!BlocklyLibrary.Blocks.academia_input) {

      BlocklyLibrary.Blocks.academia_input = {

        init: function () {

          this.appendDummyInput()

            .appendField("preguntar")

            .appendField(
              new BlocklyLibrary.FieldTextInput(""),
              "PROMPT"
            );

          this.setOutput(true, "String");

          this.setColour(160);

          this.setTooltip(
            "Solicita al estudiante que escriba una respuesta. El resultado es un texto."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 2: ENTRADA DE NÚMERO ENTERO
     *
     * Código generado:
     * int(input())
     */

    if (!BlocklyLibrary.Blocks.academia_input_int) {

      BlocklyLibrary.Blocks.academia_input_int = {

        init: function () {

          this.appendDummyInput()

            .appendField("preguntar número entero")

            .appendField(
              new BlocklyLibrary.FieldTextInput(""),
              "PROMPT"
            );

          this.setOutput(true, "Number");

          this.setColour(160);

          this.setTooltip(
            "Solicita un número entero y convierte la respuesta utilizando int()."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 3: ENTRADA DE NÚMERO DECIMAL
     *
     * Código generado:
     * float(input())
     */

    if (!BlocklyLibrary.Blocks.academia_input_float) {

      BlocklyLibrary.Blocks.academia_input_float = {

        init: function () {

          this.appendDummyInput()

            .appendField("preguntar número decimal")

            .appendField(
              new BlocklyLibrary.FieldTextInput(""),
              "PROMPT"
            );

          this.setOutput(true, "Number");

          this.setColour(160);

          this.setTooltip(
            "Solicita un número decimal y convierte la respuesta utilizando float()."
          );

          this.setHelpUrl("");

        }

      };

    }


    /* ======================================================
       BLOQUES DE DICCIONARIOS
       ====================================================== */


    /*
     * BLOQUE 4: CREAR DICCIONARIO
     *
     * Código generado:
     * {}
     *
     * Ejemplo:
     * estudiante = {}
     */

    if (!BlocklyLibrary.Blocks.academia_dict_create) {

      BlocklyLibrary.Blocks.academia_dict_create = {

        init: function () {

          this.appendDummyInput()

            .appendField("crear diccionario vacío");

          this.setOutput(true, "Dictionary");

          this.setColour(230);

          this.setTooltip(
            "Crea un diccionario vacío que puede almacenar elementos mediante claves y valores."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 5: CONSULTAR VALOR
     *
     * Código generado:
     * diccionario[clave]
     *
     * Ejemplo:
     * estudiante["nombre"]
     */

    if (!BlocklyLibrary.Blocks.academia_dict_get) {

      BlocklyLibrary.Blocks.academia_dict_get = {

        init: function () {

          this.appendValueInput("DICT")

            .appendField("consultar valor en");

          this.appendValueInput("KEY")

            .appendField("clave");

          this.setInputsInline(true);

          this.setOutput(true, null);

          this.setColour(230);

          this.setTooltip(
            "Obtiene el valor asociado a una clave del diccionario."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 6: AGREGAR O MODIFICAR ELEMENTO
     *
     * Código generado:
     * diccionario[clave] = valor
     *
     * Ejemplo:
     * estudiante["nombre"] = "Ana"
     */

    if (!BlocklyLibrary.Blocks.academia_dict_set) {

      BlocklyLibrary.Blocks.academia_dict_set = {

        init: function () {

          this.appendValueInput("DICT")

            .appendField("guardar en");

          this.appendValueInput("KEY")

            .appendField("clave");

          this.appendValueInput("VALUE")

            .appendField("valor");

          this.setInputsInline(true);

          this.setPreviousStatement(true, null);

          this.setNextStatement(true, null);

          this.setColour(230);

          this.setTooltip(
            "Agrega un elemento al diccionario o modifica el valor de una clave existente."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 7: ELIMINAR ELEMENTO
     *
     * Código generado:
     * diccionario.pop(clave, None)
     *
     * Ejemplo:
     * estudiante.pop("edad", None)
     *
     * No produce error si la clave no existe.
     */

    if (!BlocklyLibrary.Blocks.academia_dict_remove) {

      BlocklyLibrary.Blocks.academia_dict_remove = {

        init: function () {

          this.appendValueInput("DICT")

            .appendField("eliminar de");

          this.appendValueInput("KEY")

            .appendField("clave");

          this.setInputsInline(true);

          this.setPreviousStatement(true, null);

          this.setNextStatement(true, null);

          this.setColour(230);

          this.setTooltip(
            "Elimina una clave y su valor del diccionario. No produce error si la clave no existe."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 8: CONTAR ELEMENTOS
     *
     * Código generado:
     * len(diccionario)
     */

    if (!BlocklyLibrary.Blocks.academia_dict_length) {

      BlocklyLibrary.Blocks.academia_dict_length = {

        init: function () {

          this.appendValueInput("DICT")

            .appendField("cantidad de elementos en");

          this.setInputsInline(true);

          this.setOutput(true, "Number");

          this.setColour(230);

          this.setTooltip(
            "Devuelve la cantidad de elementos almacenados en el diccionario."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 9: COMPROBAR SI EXISTE UNA CLAVE
     *
     * Código generado:
     * clave in diccionario
     *
     * Ejemplo:
     * "nombre" in estudiante
     */

    if (!BlocklyLibrary.Blocks.academia_dict_contains) {

      BlocklyLibrary.Blocks.academia_dict_contains = {

        init: function () {

          this.appendValueInput("KEY")

            .appendField("comprobar si existe la clave");

          this.appendValueInput("DICT")

            .appendField("en");

          this.setInputsInline(true);

          this.setOutput(true, "Boolean");

          this.setColour(230);

          this.setTooltip(
            "Comprueba si una clave existe en el diccionario. Devuelve verdadero o falso."
          );

          this.setHelpUrl("");

        }

      };

    }


    /*
     * BLOQUE 10: OBTENER CLAVES
     *
     * Código generado:
     * list(diccionario.keys())
     *
     * Devuelve una lista que puede utilizarse
     * en un bloque de repetición para recorrer
     * las claves del diccionario.
     */

    if (!BlocklyLibrary.Blocks.academia_dict_keys) {

      BlocklyLibrary.Blocks.academia_dict_keys = {

        init: function () {

          this.appendValueInput("DICT")

            .appendField("obtener claves de");

          this.setInputsInline(true);

          this.setOutput(true, "Array");

          this.setColour(230);

          this.setTooltip(
            "Obtiene una lista con todas las claves del diccionario."
          );

          this.setHelpUrl("");

        }

      };

    }

  },


  /* ========================================================
     REGISTRAR GENERADORES PYTHON
     ======================================================== */

  registerPythonGenerators: function () {

    const generator =
      window.python.pythonGenerator;


    /* ======================================================
       GENERADORES DE ENTRADA INTERACTIVA
       ====================================================== */


    /*
     * ENTRADA DE TEXTO
     */

    generator.forBlock.academia_input = function (block) {

      const prompt =
        block.getFieldValue("PROMPT") || "";

      const pythonCode = prompt
        ? "input(" + JSON.stringify(prompt) + ")"
        : "input()";

      return [
        pythonCode,
        generator.ORDER_FUNCTION_CALL
      ];

    };


    /*
     * ENTRADA DE NÚMERO ENTERO
     */

    generator.forBlock.academia_input_int = function (block) {

      const prompt =
        block.getFieldValue("PROMPT") || "";

      const inputCode = prompt
        ? "input(" + JSON.stringify(prompt) + ")"
        : "input()";

      return [
        "int(" + inputCode + ")",
        generator.ORDER_FUNCTION_CALL
      ];

    };


    /*
     * ENTRADA DE NÚMERO DECIMAL
     */

    generator.forBlock.academia_input_float = function (block) {

      const prompt =
        block.getFieldValue("PROMPT") || "";

      const inputCode = prompt
        ? "input(" + JSON.stringify(prompt) + ")"
        : "input()";

      return [
        "float(" + inputCode + ")",
        generator.ORDER_FUNCTION_CALL
      ];

    };


    /* ======================================================
       GENERADORES DE DICCIONARIOS
       ====================================================== */


    /*
     * CREAR DICCIONARIO VACÍO
     *
     * Resultado:
     * {}
     */

    generator.forBlock.academia_dict_create = function () {

      return [
        "{}",
        generator.ORDER_ATOMIC
      ];

    };


    /*
     * CONSULTAR VALOR
     *
     * Resultado:
     * diccionario[clave]
     */

    generator.forBlock.academia_dict_get = function (block) {

      const dictionary =
        generator.valueToCode(
          block,
          "DICT",
          generator.ORDER_NONE
        ) || "{}";

      const key =
        generator.valueToCode(
          block,
          "KEY",
          generator.ORDER_NONE
        ) || '""';

      return [
        dictionary + "[" + key + "]",
        generator.ORDER_MEMBER
      ];

    };


    /*
     * AGREGAR O MODIFICAR ELEMENTO
     *
     * Resultado:
     * diccionario[clave] = valor
     */

    generator.forBlock.academia_dict_set = function (block) {

      const dictionary =
        generator.valueToCode(
          block,
          "DICT",
          generator.ORDER_NONE
        ) || "{}";

      const key =
        generator.valueToCode(
          block,
          "KEY",
          generator.ORDER_NONE
        ) || '""';

      const value =
        generator.valueToCode(
          block,
          "VALUE",
          generator.ORDER_NONE
        ) || "None";

      return (
        dictionary +
        "[" + key + "] = " +
        value +
        "\n"
      );

    };


    /*
     * ELIMINAR ELEMENTO
     *
     * Resultado:
     * diccionario.pop(clave, None)
     */

    generator.forBlock.academia_dict_remove = function (block) {

      const dictionary =
        generator.valueToCode(
          block,
          "DICT",
          generator.ORDER_NONE
        ) || "{}";

      const key =
        generator.valueToCode(
          block,
          "KEY",
          generator.ORDER_NONE
        ) || '""';

      return (
        dictionary +
        ".pop(" + key + ", None)\n"
      );

    };


    /*
     * CONTAR ELEMENTOS
     *
     * Resultado:
     * len(diccionario)
     */

    generator.forBlock.academia_dict_length = function (block) {

      const dictionary =
        generator.valueToCode(
          block,
          "DICT",
          generator.ORDER_NONE
        ) || "{}";

      return [
        "len(" + dictionary + ")",
        generator.ORDER_FUNCTION_CALL
      ];

    };


    /*
     * COMPROBAR SI EXISTE UNA CLAVE
     *
     * Resultado:
     * clave in diccionario
     */

    generator.forBlock.academia_dict_contains = function (block) {

      const key =
        generator.valueToCode(
          block,
          "KEY",
          generator.ORDER_NONE
        ) || '""';

      const dictionary =
        generator.valueToCode(
          block,
          "DICT",
          generator.ORDER_NONE
        ) || "{}";

      return [
        key + " in " + dictionary,
        generator.ORDER_RELATIONAL
      ];

    };


    /*
     * OBTENER CLAVES
     *
     * Resultado:
     * list(diccionario.keys())
     */

    generator.forBlock.academia_dict_keys = function (block) {

      const dictionary =
        generator.valueToCode(
          block,
          "DICT",
          generator.ORDER_NONE
        ) || "{}";

      return [
        "list(" + dictionary + ".keys())",
        generator.ORDER_FUNCTION_CALL
      ];

    };

  },


  /* ========================================================
     INICIALIZAR REGISTRO DE BLOQUES
     ======================================================== */

  initialize: function () {

    if (this.initialized) {
      return true;
    }

    try {

      this.checkDependencies();

      this.registerBlocks();

      this.registerPythonGenerators();

      this.initialized = true;

      console.info(
        "ACADEMIA PYTHON: bloques personalizados registrados correctamente.",
        {
          version: this.version,

          blocks: [

            "academia_input",
            "academia_input_int",
            "academia_input_float",

            "academia_dict_create",
            "academia_dict_get",
            "academia_dict_set",
            "academia_dict_remove",
            "academia_dict_length",
            "academia_dict_contains",
            "academia_dict_keys"

          ]

        }
      );

      return true;

    } catch (error) {

      this.initialized = false;

      console.error(
        "ERROR AL REGISTRAR LOS BLOQUES PERSONALIZADOS:",
        error
      );

      throw error;

    }

  }

};


/* ==========================================================
   REGISTRO AUTOMÁTICO
   ========================================================== */

window.ACADEMIA.BLOCKS.initialize();


/* ==========================================================
   FIN DE BLOCKS.JS
   ========================================================== */
