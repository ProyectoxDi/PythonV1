/* Criterios, temas 4 a 6. */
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

  // Tema 4: variables
  add(4, 1, ...vars("nombre"));
  add(4, 2, ...vars("edad"), code("^\\s*edad\\s*=\\s*(\\d|int\\(|float\\()"));
  add(4, 3, ...vars("nombre", "ciudad"));
  add(4, 4, ...vars("cuadernos", "lapices", "libros"));
  add(4, 5, assigned("puntos", 2), ...vars("puntos"), nums(25));
  add(4, 6, assigned("numero1"), assigned("numero2"), ...vars("resultado"), code("[+]"), nums(20));
  add(4, 7, assigned("ahorros", 2), ...vars("ahorros"), nums(50));
  add(4, 8, ...vars("producto", "precio", "cantidad"));
  add(4, 9, ...vars("nombre", "grado", "edad", "seccion", "cursos"));
  add(4, 10, assigned("puntos", 2), ...vars("puntos"), nums(130));

  // Tema 5: operaciones
  const sum = code("[+]"), sub = code("-"), mul = code("\\*"), div = code("/");
  add(5, 1, sum, nums(8));
  add(5, 2, sub, nums(8));
  add(5, 3, mul, nums(24));
  add(5, 4, div, nums(4));
  add(5, 5, sum, nums(11));
  add(5, 6, mul, nums(32));
  add(5, 7, sub, nums(23));
  add(5, 8, mul, sub, nums(120, 105));
  add(5, 9, sum, div, nums(16));
  add(5, 10, sum, sub, mul, div, nums(26, 7, 30, 8.67));

  // Tema 6: entradas
  const reads = n => code("=\\s*(int\\(|float\\()?input\\(", n);
  const asks = text => code("input\\([\"']" + text.replace("?", "\\?"), 1, true);
  register(6, 1, [asks("¿Cómo te llamas?")]);
  register(6, 2, [asks("¿Cuál es tu color favorito?")]);
  add(6, 3, reads(1), ...vars("nombre"));
  add(6, 4, reads(1), ...vars("ciudad"));
  add(6, 5, reads(2), ...vars("nombre", "ciudad"));
  add(6, 6, reads(2), ...vars("nombre_mascota", "tipo_mascota"));
  add(6, 7, reads(3), lines(1));
  add(6, 8, reads(3), lines(1));
  add(6, 9, reads(4), lines(1));
  add(6, 10, reads(6), lines(1));
})();
