/* Criterios, temas 23 a 26. */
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

  // Tema 23: funciones
  add(23, 1, ...fn("saludar"), exact("Hola, estudiante."));
  add(23, 2, ...fn("bienvenida", 2), rows(...Array(2).fill("Bienvenido a Academia Python")));
  add(23, 3, ...fn("presentacion"), rows("Mi nombre es Ana", "Tengo 10 años", "Me gusta programar"));
  add(23, 4, ...fn("mostrar_reglas"), lines(3));
  add(23, 5, ...fn("mostrar_numeros"), loop, rows(1, 2, 3, 4, 5));
  add(23, 6, ...fn("revisar_edad"), when, lines(1), seq("12"));
  add(23, 7, ...fn("mostrar_mensaje", 4), rows(...Array(4).fill("Estoy aprendiendo Python")));
  add(23, 8, ...fn("mostrar_frutas"), loop, rows("Manzana", "Pera", "Uva"));
  add(23, 9, ...fn("calcular_suma"), loop, nums(15));
  add(23, 10, ...fn("mostrar_titulo"), ...fn("mostrar_consejo"), rows("Academia Python", "Practica todos los días"));

  // Tema 24: parámetros
  add(24, 1, ...fn("saludar"), seq("hola"), ...has_("Ana"));
  add(24, 2, ...fn("mostrar_edad"), nums(10));
  add(24, 3, ...fn("bienvenida"), ...has_("Bienvenido a Academia Python", "Luis"));
  add(24, 4, ...fn("mostrar_doble"), code("\\*|[+]"), nums(14));
  add(24, 5, ...fn("sumar"), code("[+]"), nums(13));
  add(24, 6, ...fn("calcular_area"), code("\\*"), nums(32));
  add(24, 7, ...fn("comparar"), when, nums(15));
  add(24, 8, ...fn("revisar_nota"), when, ...has_("Aprobado"));
  add(24, 9, ...fn("analizar_numeros"), nums(100, 25));
  add(24, 10, ...fn("analizar_notas"), loop, nums(15, 3));

  // Tema 25: valores devueltos
  const back = (c, name, ...extra) => add(25, c, ...fn(name), returns(1), ...extra);
  back(1, "obtener_mensaje", ...has_("Hola, Python"));
  back(2, "obtener_numero", nums(25));
  back(3, "sumar", nums(15));
  back(4, "calcular_doble", nums(24));
  back(5, "mayor", when, nums(25));
  back(6, "calcular_area", nums(36));
  back(7, "clasificar_nota", when, ...has_("Aprobado"));
  back(8, "sumar_lista", nums(40));
  back(9, "calcular_promedio", nums(15));
  back(10, "calculadora", when, nums(25));

  // Tema 26: programas con varias funciones
  const many = (c, n, ...extra) => add(26, c, def("", n), ...extra);
  many(1, 2, rows("Academia Python", "Estoy aprendiendo"));
  many(2, 2, ...fn("saludar"), ...fn("iniciar"), exact("Hola, estudiante."));
  many(3, 3, ...fn("saludar"), ...fn("despedir"), ...fn("iniciar"), rows("Buenos días", "Hasta pronto"));
  many(4, 2, ...fn("obtener_suma"), ...fn("mostrar_resultado"), returns(1), nums(15));
  many(5, 2, returns(1), when, ...has_("Aprobado"));
  many(6, 3, returns(2), nums(8, 12));
  many(7, 3, returns(2), nums(100, 25));
  many(8, 2, returns(1), ...has_("Número encontrado"));
  many(9, 4, returns(3), nums(75, 15, 3));
  many(10, 3, returns(2), loop, nums(2, 4, 6, 4, 8, 12, 6, 12, 18));
})();
