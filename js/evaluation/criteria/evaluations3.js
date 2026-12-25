/* Criterios, temas 8 y 9. */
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
  const compares = n => code("==|!=|>=|<=|>|<", n);
  const when = code("^[ \\t]*if\\b");

  // Tema 8: comparaciones (el tema 7 queda pendiente: no hay bloques de conversión)
  ["True", "False", "True", "True", "False", "True"]
    .forEach((value, i) => add(8, i + 1, compares(1), exact(value)));
  add(8, 7, compares(3), seq("true", "false", "true"));
  add(8, 8, compares(1), exact("True"));
  add(8, 9, compares(3), seq("true", "true", "true"));
  add(8, 10, compares(3), seq("true", "false", "false"));

  // Tema 9: condicional simple
  const si = (c, n, result, ...extra) => add(9, c, when, compares(n), ...extra, result);
  si(1, 1, exact("¡La condición se cumple!"));
  si(2, 1, exact("Los números son iguales"));
  si(3, 1, exact("Puedes participar"));
  si(4, 1, exact("¡Buen trabajo!"));
  si(5, 1, exact("Puedes realizar la compra"));
  si(6, 1, exact("El número es positivo"), assigned("numero"));
  si(7, 1, lines(1));
  si(8, 2, exact("Puedes ingresar al juego"));
  si(9, 1, exact("Resultado: aprobado"));
  si(10, 2, exact("¡Participación autorizada!"));
})();
