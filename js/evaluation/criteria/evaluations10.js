/* Criterios, temas 27 a 30. */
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
  const def = (name, n) => code("^[ \\t]*def " + (name || "\\w+") + "\\(", n);
  const calls = (name, n = 1) => code("^(?![ \\t]*def ).*\\b" + name + "\\(", n);
  const fn = (name, n) => [def(name), calls(name, n)];
  const returns = n => code("^[ \\t]*return\\b", n);
  const has_ = (...texts) => texts.map(text => ({ type: "output_contains", expected: text }));
  const rows = (...values) => exact(values.join("\n"));

  // Tema 27: diccionarios
  const dict = code("\\{"), key = code("\\w\\["), pop = code("\\.pop\\(");
  const pairs = (...texts) => has_(...texts);
  add(27, 1, dict, ...pairs("'nombre': 'Ana'", "'edad': 10"));
  add(27, 2, dict, key, exact("Perro"));
  add(27, 3, dict, key, ...has_("Luis", "Lima"));
  add(27, 4, dict, key, ...pairs("'nombre': 'Cuaderno'", "'precio': 10"));
  add(27, 5, dict, key, ...pairs("'nombre': 'Ana'", "'edad': 10", "'curso': 'Python'"));
  add(27, 6, dict, pop, ...pairs("'nombre': 'Lápiz'", "'precio': 2"));
  add(27, 7, dict, code("\\blen\\("), nums(4));
  add(27, 8, dict, loop, rows("primero", "segundo", "tercero"));
  add(27, 9, dict, key, ...has_("Carlos", "Cusco"), nums(13));
  add(27, 10, dict, pop, ...pairs("'nombre': 'Mochila'", "'precio': 50", "'color': 'Negro'"));

  // Tema 28: retos integradores
  add(28, 1, rows("Academia Python", "Estoy aprendiendo a programar", "Hasta pronto"));
  add(28, 2, code("\\*"), nums(15));
  add(28, 3, assigned("edad"), when, exact("No puede ingresar"));
  add(28, 4, when, exact("Excelente"));
  add(28, 5, loop, updates(1), nums(15));
  add(28, 6, loop, when, nums(5));
  add(28, 7, loop, when, nums(38, 3));
  add(28, 8, def("", 2), returns(2), nums(100, 25));
  add(28, 9, dict, def(), ...has_("Lucía", "Aprobado"), nums(16));
  add(28, 10, ...fn("analizar_numeros"), returns(1), nums(40, 2));

  // Tema 29: depuración de programas
  add(29, 1, exact("Hola, estudiante."));
  add(29, 2, code("print\\(.*\\bnombre\\b"), exact("Ana"));
  add(29, 3, exact("Bienvenido a Python."));
  add(29, 4, code("=="), when, { type: "output_exact", expected: "Tienes 10 años.", optionalPeriod: true });
  add(29, 5, code("^[ \\t]*if\\b.*\\n[ \\t]+print\\("), exact("Aprobado"));
  add(29, 6, loop, rows(1, 2, 3, 4, 5));
  add(29, 7, loop, updates(1), nums(15));
  add(29, 8, code("\\w\\["), exact("Uva"));
  register(29, 9, [...fn("doble"), returns(1), code("^[ \\t]*resultado\\s*=.*\\bdoble\\(")]);
  add(29, 10, loop, updates(1), nums(9));

  // Tema 30: proyectos finales
  add(30, 1, ...has_("Ana", "10", "Me gusta aprender Python"));
  add(30, 2, code("[+]"), code("-"), code("\\*"), code("/"), nums(25, 15, 100, 4));
  add(30, 3, when, exact("Aprobado"));
  add(30, 4, loop, nums(...list(4, 40, 4)));
  add(30, 5, code("\\["), ...has_("Leer", "Dibujar", "Programar", "Jugar"), nums(4));
  add(30, 6, code("\\["), loop, nums(14, 4));
  add(30, 7, dict, key, loop, ...has_("Pedro", "Arequipa", "Python"), nums(13));
  add(30, 8, dict, pop, ...has_("Lápiz", "Cuaderno"), nums(13, 5));
  add(30, 9, def("", 2), returns(2), ...has_("Evaluación completada"), nums(14.75, 3));
  add(30, 10, def(), returns(1), loop, dict, ...has_("Ana", "Luis", "Marta", "Necesita practicar"),
    nums(16, 10.33, 18));
})();
