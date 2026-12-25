/* ==========================================================
   ACADEMIA PYTHON
   PUNTO DE ENTRADA
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
  if (window.ACADEMIA && window.ACADEMIA.AUTH &&
      typeof window.ACADEMIA.AUTH.initialize === "function") {
    window.ACADEMIA.AUTH.initialize();
  }

  if (window.ACADEMIA && window.ACADEMIA.APP) {
    window.ACADEMIA.APP.initialize();
  } else {
    console.error("No se pudieron cargar los módulos de Academia Python.");
  }
});
