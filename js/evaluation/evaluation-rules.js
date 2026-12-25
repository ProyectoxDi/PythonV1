/* ACADEMIA PYTHON · Comprobaciones reutilizables.
   Cada regla devuelve true, false o null (no hay datos para evaluar). */
(function () {
  "use strict";
  const ACADEMIA = (window.ACADEMIA = window.ACADEMIA || {});
  const rules = Object.create(null);

  // Solo unifica finales de línea y quita el último salto que añade print().
  const normalize = text =>
    String(text).replace(/\r\n?/g, "\n").replace(/\n$/, "");

  const stdout = input =>
    typeof input.execution.stdout === "string" ? normalize(input.execution.stdout) : null;

  const workspace = input =>
    input.workspace && input.workspace.available ? input.workspace : null;

  ACADEMIA.EVALUATION_RULES = {
    register: function (type, check) {
      if (rules[type]) throw new Error("Regla ya registrada: " + type);
      rules[type] = check;
    },
    get: type => rules[type] || null
  };

  const add = ACADEMIA.EVALUATION_RULES.register;

  add("execution_success", (criterion, input) => input.execution.status === "completed");

  add("output_exact", (criterion, input) => {
    const out = stdout(input);
    if (out === null) return null;
    const expected = normalize(criterion.expected);
    return out === expected || (criterion.optionalPeriod === true && out + "." === expected);
  });

  add("output_contains", (criterion, input) => {
    const out = stdout(input);
    return out === null ? null : out.includes(normalize(criterion.expected));
  });

  add("output_lines", (criterion, input) => {
    const out = stdout(input);
    return out === null ? null : (out === "" ? 0 : out.split("\n").length) === criterion.expected;
  });

  // Sin distinguir mayúsculas ni tildes: solo para textos de redacción libre.
  const plain = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const filled = out => out.split("\n").map(line => plain(line.trim())).filter(Boolean);

  add("output_min_lines", (criterion, input) => {
    const out = stdout(input);
    if (out === null) return null;
    const lines = filled(out);
    return (criterion.distinct ? new Set(lines).size : lines.length) >= criterion.min;
  });

  // Cada palabra clave debe aparecer en una línea posterior a la anterior.
  add("output_sequence", (criterion, input) => {
    const out = stdout(input);
    if (out === null) return null;
    let next = 0;
    filled(out).forEach(line => {
      if (next < criterion.expected.length && line.includes(plain(criterion.expected[next]))) next++;
    });
    return next === criterion.expected.length;
  });

  add("block_value_kinds", (criterion, input) => {
    const ws = workspace(input);
    if (!ws || !Array.isArray(ws.printedKinds)) return null;
    const count = kind => ws.printedKinds.filter(k => k === kind).length;
    return count("number") >= criterion.number && count("text") >= criterion.text;
  });

  // Números presentes en la salida, en cualquier orden.
  add("output_numbers", (criterion, input) => {
    const out = stdout(input);
    if (out === null) return null;
    const found = (out.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    return criterion.expected.every(n => {
      const i = found.findIndex(f => Math.abs(f - n) < 0.01);
      if (i >= 0) found.splice(i, 1);
      return i >= 0;
    });
  });

  // Estructura del código, ignorando comentarios y el contenido de los textos.
  add("code_pattern", (criterion, input) => {
    if (!input.source || typeof input.source.code !== "string") return null;
    const code = input.source.code.replace(
      /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#.*$/gm,
      (match, text) => !text ? "" : criterion.keepStrings ? match : '""');
    return (code.match(new RegExp(criterion.pattern, "gm")) || []).length >= (criterion.min || 1);
  });

  // Condicionales: todos los mensajes deben estar en el código y la salida
  // solo puede contener esos mensajes.
  add("output_branches", (criterion, input) => {
    const out = stdout(input);
    if (out === null || !input.source) return null;
    const shown = out.split("\n").filter(Boolean);
    return shown.length > 0 && shown.every(line => criterion.expected.includes(line)) &&
      criterion.expected.every(message => input.source.code.includes(message));
  });

  add("block_count", (criterion, input) => {
    const ws = workspace(input);
    return ws ? ws.blockCount >= criterion.min : null;
  });

  add("block_role", (criterion, input) => {
    const ws = workspace(input);
    return ws ? ws.blockRoles.includes(criterion.role) : null;
  });
})();
