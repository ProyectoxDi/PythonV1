/* ACADEMIA PYTHON · Bloques de conversión de tipos: int() y float(). */
(function () {
  "use strict";
  const generator = window.python.pythonGenerator;
  [["academia_to_int", "int", "convertir a entero"],
   ["academia_to_float", "float", "convertir a decimal"]].forEach(([type, fn, label]) => {
    window.Blockly.Blocks[type] = {
      init: function () {
        this.appendValueInput("VALUE").appendField(label);
        this.setOutput(true, "Number");
        this.setColour(160);
        this.setTooltip("Convierte un valor utilizando " + fn + "().");
      }
    };
    generator.forBlock[type] = block =>
      [fn + "(" + (generator.valueToCode(block, "VALUE", generator.ORDER_NONE) || "0") + ")",
       generator.ORDER_FUNCTION_CALL];
  });
  const value = (block, name, empty) => generator.valueToCode(block, name, generator.ORDER_NONE) || empty;
  const define = (type, a, labelA, b, labelB, output) => {
    window.Blockly.Blocks[type] = {
      init: function () {
        this.appendValueInput(a).appendField(labelA);
        this.appendValueInput(b).appendField(labelB);
        this.setInputsInline(true);
        if (output) this.setOutput(true, output);
        else { this.setPreviousStatement(true); this.setNextStatement(true); }
        this.setColour(260);
      }
    };
  };
  define("academia_contains", "TEXT", "en el texto", "FIND", "aparece", "Boolean");
  define("academia_list_remove", "LIST", "de la lista", "ITEM", "eliminar", null);
  define("academia_list_count", "LIST", "en la lista", "ITEM", "contar", "Number");
  generator.forBlock.academia_contains = block =>
    ["(" + value(block, "FIND", "''") + " in " + value(block, "TEXT", "''") + ")", generator.ORDER_ATOMIC];
  generator.forBlock.academia_list_remove = block =>
    value(block, "LIST", "[]") + ".remove(" + value(block, "ITEM", "None") + ")\n";
  generator.forBlock.academia_list_count = block =>
    [value(block, "LIST", "[]") + ".count(" + value(block, "ITEM", "None") + ")", generator.ORDER_FUNCTION_CALL];
})();
