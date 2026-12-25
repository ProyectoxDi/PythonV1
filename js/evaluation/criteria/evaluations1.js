/* ACADEMIA PYTHON · Criterios de evaluación, archivo 1 de 10 (temas 1 a 3). */
(function () {
  "use strict";

  const exact = (expected, extra) => ({ id: "correct_output", type: "output_exact", expected, ...extra });
  const lines = (min, distinct) => ({ id: "enough_lines", type: "output_min_lines", min, distinct: Boolean(distinct) });
  const steps = (...expected) => ({ id: "ordered_steps", type: "output_sequence", expected });
  const kinds = (number, text) => ({ id: "value_kinds", type: "block_value_kinds", number, text });

  const add = (topicId, challengeId, ...specific) =>
    window.ACADEMIA.EVALUATION_REGISTRY.register({
      topicId,
      challengeId,
      criteria: [
        { id: "valid_execution", type: "execution_success" },
        { id: "output_block", type: "block_role", role: "output" },
        ...specific
      ].map(criterion => ({ ...criterion, required: true }))
    });

  // Tema 1: secuencias
  add(1, 1, exact("¡Hola, mundo!"));
  add(1, 2, exact("¡Buenos días!\n¡Bienvenido a clase!"));
  add(1, 3, lines(3, true));
  add(1, 4, steps("pan", "relleno", "cerr"));
  add(1, 5, lines(5, true));
  add(1, 6, steps("traje", "casco", "nave", "control", "viaje"));
  add(1, 7, steps("moja", "jab", "frot", "enjuag", "sec"));
  add(1, 8, steps("colegio", "aula", "clase", "actividad", "material", "casa"));
  add(1, 9, lines(6, true));
  add(1, 10, lines(7, true));

  // Tema 2: mostrar información
  add(2, 1, exact("Estoy aprendiendo Python.", { optionalPeriod: true }));
  add(2, 2, lines(1));
  add(2, 3, exact("BIENVENIDOS\nA MI ESPACIO DE APRENDIZAJE\n¡COMENCEMOS!"));
  add(2, 4, lines(3, true));
  add(2, 5, lines(5, true));
  add(2, 6, lines(4, true));
  add(2, 7, lines(4, true));
  add(2, 8, lines(5, true));
  add(2, 9, lines(5, true));
  add(2, 10, lines(7, true));

  // Tema 3: datos y valores
  add(3, 1, exact("8\n15\n20"), kinds(3, 0));
  add(3, 2, exact("Python\nComputación\nAprendizaje"));
  add(3, 3, lines(2), kinds(1, 1));
  add(3, 4, lines(4), kinds(2, 2));
  add(3, 5, lines(4), kinds(2, 1));
  add(3, 6, exact("25\nPerú\n2026\nComputadora\n100\nProgramación"), kinds(3, 3));
  add(3, 7, lines(5), kinds(2, 3));
  add(3, 8, lines(4), kinds(2, 2));
  add(3, 9, lines(7), kinds(3, 4));
  add(3, 10, lines(7), kinds(3, 3));
})();
