/* Criterios, temas 19 a 21. */
(function () {
  "use strict";
  const code = (pattern, min, keepStrings) => ({ type: "code_pattern", pattern, min, keepStrings });
  const assigned = (name, min) => code("^[ \\t]*" + name + "\\s*=(?!=|\\s*None\\b)", min);
  const vars = (...names) => names.flatMap(n => [assigned(n), code("print\\(.*\\b" + n + "\\b")]);
  const nums = (...expected) => ({ type: "output_numbers", expected });
  const exact = expected => ({ type: "output_exact", expected });
  const seq = (...expected) => ({ type: "output_sequence", expected });
  const lines = min => ({ type: "output_min_lines", min });

  const register = (topicId, challengeId, list) =>
    window.ACADEMIA.EVALUATION_REGISTRY.register({
      topicId,
      challengeId,
      criteria: [{ type: "execution_success" }, ...list]
        .map((c, i) => ({ id: c.type + "_" + i, ...c, required: true }))
    });
  const printing = { type: "block_role", role: "output" };
  const add = (t, c, ...list) => register(t, c, [printing, ...list]);

  const has = word => code("\\b" + word + "\\b");
  const loopFor = code("^[ \\t]*for\\b"), loopWhile = code("^[ \\t]*while\\b");
  const updates = n => code("^[ \\t]*(\\w+)\\s*=.*\\b\\1\\b.*[+]", n);
  const list = (from, to, step = 1) => {
    const out = [];
    for (let n = from; step > 0 ? n <= to : n >= to; n += step) out.push(n);
    return out;
  };
  const loop = code("^[ \\t]*(for|while)\\b"), when = code("^[ \\t]*if\\b");
  const word = w => code("\\b" + w + "\\b"), call = m => code("\\." + m + "\\(");
  const index = code("\\w\\[");
  const has_ = text => ({ type: "output_contains", expected: text });
  const rows = (...values) => exact(values.join("\n"));

  // Tema 19: índices y cortes
  add(19, 1, index, exact("Ana"));
  add(19, 2, index, exact("Uva"));
  add(19, 3, index, exact("20"));
  add(19, 4, index, rows("Rojo", "Verde", "Morado"));
  add(19, 5, index, exact("[5, 99, 15]"));
  add(19, 6, word("len"), nums(5));
  add(19, 7, index, seq("50", "40"));
  add(19, 8, code("\\[[^\\]]*:"), exact("[2, 4, 6]"));
  add(19, 9, index, word("len"), seq("lima", "piura", "4"));
  add(19, 10, index, has_("[3, 100, 9]"), has_("[3, 100, 9, 12, 15]"), nums(15));

  // Tema 20: métodos de listas
  add(20, 1, call("append"), exact("['Manzana', 'Pera', 'Uva']"));
  add(20, 2, call("remove"), exact("['Perro', 'Conejo']"));
  add(20, 3, call("append"), exact("[5, 10, 15]"));
  add(20, 4, call("insert"), exact("[10, 20, 30]"));
  add(20, 5, code("sort"), exact("[1, 3, 5, 8, 10]"));
  add(20, 6, code("revers"), exact("[5, 4, 3, 2, 1]"));
  add(20, 7, call("count"), nums(3));
  add(20, 8, assigned("grupo1"), assigned("grupo2"), has_("[1, 2, 3, 4, 5, 6]"));
  add(20, 9, call("append"), call("remove"), code("sort"), exact("['Arroz', 'Pan']"));
  add(20, 10, call("append"), call("remove"), code("sort"), call("count"), seq("[3, 6, 9, 12]", "1"));

  // Tema 21: recorrer listas
  add(21, 1, loop, rows("Perro", "Gato", "Conejo"));
  add(21, 2, loop, rows(2, 4, 6, 8));
  add(21, 3, loop, nums(30));
  add(21, 4, loop, updates(1), nums(4));
  add(21, 5, loop, when, rows(12, 20));
  add(21, 6, loop, when, nums(3));
  add(21, 7, loop, call("append"), has_("[2, 4, 6, 8, 10]"));
  add(21, 8, word("in"), has_("Número encontrado"));
  add(21, 9, loop, nums(75, 15, 3));
  add(21, 10, loop, when, nums(57, 3), has_("[11, 14, 17]"));
})();
