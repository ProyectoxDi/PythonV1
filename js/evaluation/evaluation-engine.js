/* ACADEMIA PYTHON · Motor de evaluación.
   No ejecuta código, no toca el editor, ni Blockly, ni el DOM. */
(function () {
  "use strict";
  const ACADEMIA = (window.ACADEMIA = window.ACADEMIA || {});

  ACADEMIA.EVALUATION_ENGINE = {
    hasCriteria: (topicId, challengeId) =>
      Boolean(ACADEMIA.EVALUATION_REGISTRY.get(topicId, challengeId)),

    evaluate: function (input) {
      const { topicId, challengeId } = input.challenge;
      const execution = input.execution;
      const config = ACADEMIA.EVALUATION_REGISTRY.get(topicId, challengeId);
      const completed = execution.status === "completed";

      const checks = (config ? config.criteria : []).map(criterion => {
        const rule = ACADEMIA.EVALUATION_RULES.get(criterion.type);
        let value = null;
        if (rule) {
          try { value = rule(criterion, input); } catch (error) { console.error(error); }
        }
        // Si la ejecución no terminó bien, ningún criterio se da por cumplido.
        return { id: criterion.id, type: criterion.type, required: criterion.required,
                 known: value !== null, passed: completed && value === true };
      });

      const required = checks.filter(c => c.required);
      let status;
      if (!config || execution.status === "cancelled") status = "not_evaluable";
      else if (execution.status === "error" || execution.status === "timeout") status = "error";
      else if (!completed || required.some(c => !c.known)) status = "not_evaluable";
      else status = required.every(c => c.passed) ? "passed" : "failed";

      // La orientación prioriza los bloques y luego la salida.
      const failed = required.filter(c => !c.passed);
      const first = failed.find(c => c.type.startsWith("block_")) || failed[0];
      const passed = checks.filter(c => c.passed).length;
      const text = ACADEMIA.EVALUATION_MESSAGES.build(status, first && first.type);

      return {
        topicId: Number(topicId),
        challengeId: Number(challengeId),
        executionId: execution.executionId,
        status: status,
        executionStatus: execution.status,
        passed: status === "passed",
        criteria: checks.map(c => ({ id: c.id, passed: c.passed })),
        summary: { total: checks.length, passed: passed, failed: checks.length - passed },
        feedback: text
      };
    }
  };
})();
