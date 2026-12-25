/* ACADEMIA PYTHON · Mensajes de orientación. No revelan la solución. */
(function () {
  "use strict";
  const ACADEMIA = (window.ACADEMIA = window.ACADEMIA || {});
  // Se muestra la orientación del primer criterio incumplido, por tipo.
  const guidance = {
    block_role: "Usa el bloque que permite mostrar un mensaje.",
    block_count: "Revisa cuántos bloques pide el reto.",
    block_value_kinds: "Usa bloques de número para las cantidades y bloques de texto para las palabras.",
    code_pattern: "Revisa que uses las variables, operaciones o instrucciones que pide el reto.",
    output_numbers: "Revisa tus cálculos y los valores que muestras.",
    output_min_lines: "Revisa cuántos mensajes pide el reto y que no estén vacíos ni repetidos.",
    output_sequence: "Revisa que estén todos los pasos y en el orden que pide el reto.",
    output_exact: "Revisa el texto y vuelve a intentarlo.",
    output_contains: "Revisa qué debe mostrar tu programa.",
    output_lines: "Revisa cuántos mensajes debe mostrar tu programa."
  };
  const summary = {
    block_role: "Tu programa se ejecutó correctamente, pero falta un bloque que pide el reto.",
    output_exact: "Tu programa se ejecutó correctamente, pero el mensaje mostrado no coincide con lo solicitado."
  };

  ACADEMIA.EVALUATION_MESSAGES = {
    build: function (status, failedType) {
      if (status === "passed") {
        return { title: "¡RETO SUPERADO!", message: "Tu solución cumple correctamente con lo solicitado.", guidance: null };
      }
      if (status === "failed") {
        return {
          title: "RETO AÚN NO SUPERADO",
          message: summary[failedType] || "Tu programa se ejecutó correctamente, pero todavía no cumple todo lo solicitado.",
          guidance: guidance[failedType] || "Vuelve a leer el reto e inténtalo nuevamente."
        };
      }
      if (status === "error") {
        return { title: "ERROR DE EJECUCIÓN", message: "Tu programa contiene un error y no pudo finalizar correctamente. Revisa el código e inténtalo nuevamente.", guidance: null };
      }
      return { title: "RETO SIN EVALUAR", message: "No hay información suficiente para evaluar esta ejecución.", guidance: null };
    }
  };
})();
