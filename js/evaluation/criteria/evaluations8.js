/* Criterios, temas 22. */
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

  // Tema 22: análisis de datos
  const data = code("\\[[^\\]]*,");
  add(22, 1, data, word("len"), nums(5));
  add(22, 2, data, nums(50));
  add(22, 3, data, nums(15));
  add(22, 4, data, nums(15, 3));
  add(22, 5, data, nums(3));
  add(22, 6, data, nums(12));
  add(22, 7, data, loop, has_("[2, 4, 6, 8]"), has_("[1, 3, 5, 7]"));
  add(22, 8, data, code("sort"), seq("[1, 3, 5, 7, 9]", "5"));
  add(22, 9, data, nums(90, 15, 20, 10, 4));
  add(22, 10, data, nums(64, 9.142857, 16, 4, 7, 2));
})();
