/* ACADEMIA PYTHON · Localiza los criterios por topicId + challengeId. */
(function () {
  "use strict";
  const ACADEMIA = (window.ACADEMIA = window.ACADEMIA || {});
  const configs = new Map();
  const key = (topicId, challengeId) => Number(topicId) + ":" + Number(challengeId);

  ACADEMIA.EVALUATION_REGISTRY = {
    register: function (config) {
      const id = key(config.topicId, config.challengeId);
      if (configs.has(id)) throw new Error("Criterios duplicados para el reto " + id);
      if (!Array.isArray(config.criteria) || !config.criteria.some(c => c.required)) {
        throw new Error("El reto " + id + " necesita al menos un criterio obligatorio.");
      }
      configs.set(id, config);
    },
    get: (topicId, challengeId) => configs.get(key(topicId, challengeId)) || null
  };
})();
