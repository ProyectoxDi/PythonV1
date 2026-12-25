/* Criterios, temas 16 a 18. */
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

  // Tema 16: break y continue
  const stop = word("break"), skip = word("continue");
  add(16, 1, loop, stop, rows(1, 2, 3, 4));
  add(16, 2, loop, skip, rows(1, 2, 4, 5));
  add(16, 3, loop, stop, rows(1, 2, 3, 4, 5, 6));
  add(16, 4, loop, skip, rows(1, 3, 5, 7, 9));
  add(16, 5, loop, stop, rows(1, 2, 3, 4, 5, 6, 7));
  add(16, 6, loop, skip, nums(50));
  add(16, 7, loop, stop, nums(6));
  add(16, 8, loop, skip, stop, nums(25));
  add(16, 9, loop, skip, stop, nums(7, 1));
  add(16, 10, loop, skip, stop, nums(49, 7));

  // Tema 17: textos
  add(17, 1, assigned("mensaje"), exact("Hola, estoy aprendiendo Python"));
  add(17, 2, exact("Hola mundo"));
  add(17, 3, assigned("palabra"), word("len"), nums(6));
  add(17, 4, call("upper"), exact("ACADEMIA PYTHON"));
  add(17, 5, call("lower"), exact("hola mundo"));
  add(17, 6, call("replace"), exact("Me gusta Python"));
  add(17, 7, call("split"), exact("['rojo', 'azul', 'verde']"));
  add(17, 8, when, word("in"), exact("Palabra encontrada"));
  add(17, 9, call("upper"), word("len"), word("in"), has_("ACADEMIA PYTHON"), nums(15));
  add(17, 10, assigned("nombre"), assigned("curso"), call("upper"), word("len"),
    has_("HOLA, SOY ANA Y ESTUDIO PYTHON"), nums(30));

  // Tema 18: listas
  add(18, 1, assigned("frutas"), exact("['manzana', 'pera', 'uva']"));
  add(18, 2, assigned("numeros"), exact("[10, 20, 30, 40, 50]"));
  add(18, 3, index, exact("perro"));
  add(18, 4, word("len"), nums(5));
  add(18, 5, call("append"), exact("['manzana', 'pera', 'naranja']"));
  add(18, 6, call("remove"), exact("['perro', 'gato', 'pez']"));
  add(18, 7, code("\\w\\[.*\\]\\s*=(?!=)"), exact("['rojo', 'amarillo', 'verde']"));
  add(18, 8, loop, rows("perro", "gato", "conejo", "pez"));
  add(18, 9, loop, nums(55));
  add(18, 10, call("append"), call("remove"), has_("['estudiar', 'practicar', 'programar']"), nums(3));
})();
