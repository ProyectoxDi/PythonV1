/* Criterios, temas 7 y 10 a 12. */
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

  // Tema 7: conversión de tipos
  const toInt = n => code("\\bint\\(", n), toFloat = n => code("\\bfloat\\(", n);
  add(7, 1, toInt(1), nums(15));
  add(7, 2, toFloat(1), nums(8.5));
  add(7, 3, toInt(2), nums(20));
  add(7, 4, toInt(1), nums(24));
  add(7, 5, toInt(1), nums(45));
  add(7, 6, toFloat(2), nums(17));
  add(7, 7, toFloat(1), nums(42.5));
  add(7, 8, toInt(1), toFloat(1), nums(25.5));
  add(7, 9, code("\\b(int|float)\\(", 2), nums(43.5));
  add(7, 10, toInt(1), toFloat(1), nums(29.5, 112.5));

  // Temas 10 a 12: condicionales con varios caminos
  const when = code("^[ \\t]*if\\b");
  const branch = (t, c, messages, ...extra) =>
    add(t, c, when, ...extra, { type: "output_branches", expected: messages });
  branch(10, 1, ["Es mayor o igual que 10","Es menor que 10"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 2, ["Número positivo","Número cero o negativo"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 3, ["Puede ingresar","No puede ingresar"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 4, ["Aprobado","Desaprobado"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 5, ["Hace frío","Temperatura agradable"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 6, ["Tiene descuento","No tiene descuento"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 7, ["Excelente","Aprobado","Desaprobado"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 8, ["Niño","Adolescente","Adulto"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 9, ["Nivel A","Nivel B","Nivel C","Nivel D"], code("^[ \\t]*(else|elif)\\b"));
  branch(10, 10, ["AD","A","B","C"], code("^[ \\t]*(else|elif)\\b"));
  branch(11, 1, ["Puede ingresar"], has("and"));
  branch(11, 2, ["Puede participar"], has("or"));
  branch(11, 3, ["Acceso permitido","Acceso denegado"], has("and"));
  branch(11, 4, ["Descuento disponible","Sin descuento"], has("or"));
  branch(11, 5, ["La puerta está abierta","La puerta está cerrada"]);
  branch(11, 6, ["Biblioteca abierta","Biblioteca cerrada"], code("\\b(and|or)\\b"));
  branch(11, 7, ["Puede participar","No puede participar"], has("or"));
  branch(11, 8, ["Alerta de temperatura","Temperatura normal"], code("\\b(and|or)\\b"));
  branch(11, 9, ["Acceso permitido","Acceso denegado"], has("not"));
  branch(11, 10, ["Puede participar","No puede participar"], has("or"));
  branch(12, 1, ["Excelente","Aprobado"]);
  branch(12, 2, ["Está dentro del rango","Está fuera del rango"]);
  branch(12, 3, ["Negativo","Positivo","Es cero"]);
  branch(12, 4, ["Frío","Templado","Caluroso"]);
  branch(12, 5, ["Bienvenido","Cuenta inactiva","Debe registrarse"]);
  branch(12, 6, ["Descuento básico","Descuento especial","Sin descuento"]);
  branch(12, 7, ["Beca aprobada","Revisar asistencia","Beca no aprobada"]);
  branch(12, 8, ["Oro","Plata","Bronce","Sin medalla","Puntaje perfecto"]);
  branch(12, 9, ["Código incorrecto","Acceso bloqueado","Puerta abierta"]);
  branch(12, 10, ["Desaprobado","Excelente desempeño","Aprobado con observación","Aprobado"]);
})();
