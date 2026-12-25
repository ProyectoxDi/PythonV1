/* Criterios, temas 13 a 15. */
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

  // Tema 13: contadores y acumuladores
  add(13, 1, assigned("contador", 2), nums(5));
  add(13, 2, assigned("contador", 2), nums(7));
  add(13, 3, assigned("acumulador", 2), nums(10));
  add(13, 4, updates(1), nums(10));
  add(13, 5, assigned("pasos", 2), nums(5));
  add(13, 6, assigned("acumulador", 2), nums(15));
  add(13, 7, updates(2), nums(5, 10));
  add(13, 8, updates(1), nums(35));
  add(13, 9, updates(1), nums(55));
  add(13, 10, updates(2), nums(5, 60));

  // Tema 14: ciclo for
  const rows = values => exact(values.join("\n"));
  add(14, 1, loopFor, rows(Array(5).fill("Hola, Python")));
  add(14, 2, loopFor, rows(list(1, 5)));
  add(14, 3, loopFor, rows(list(1, 10)));
  add(14, 4, loopFor, nums(...list(2, 10, 2)));
  add(14, 5, loopFor, rows(list(2, 10, 2)));
  add(14, 6, loopFor, updates(1), nums(15));
  add(14, 7, loopFor, nums(...list(7, 70, 7)));
  add(14, 8, loopFor, updates(1), nums(30));
  add(14, 9, loopFor, updates(1), nums(6));
  add(14, 10, loopFor, updates(2), nums(55, 5));

  // Tema 15: ciclo while
  add(15, 1, loopWhile, rows(Array(5).fill("Estoy aprendiendo Python")));
  add(15, 2, loopWhile, rows(list(1, 5)));
  add(15, 3, loopWhile, rows(list(2, 10, 2)));
  add(15, 4, loopWhile, rows([...list(5, 1, -1), "¡Despegue!"]));
  add(15, 5, loopWhile, nums(55));
  add(15, 6, loopWhile, updates(1), nums(5));
  add(15, 7, loopWhile, nums(4));
  add(15, 8, loopWhile, nums(7));
  add(15, 9, loopWhile, updates(2), nums(10, 55));
  add(15, 10, loopWhile, nums(...list(28, 60, 8)));
})();
