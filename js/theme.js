/* Preferencia visual día/noche de PythonV1. */
window.ACADEMIA = window.ACADEMIA || {};
window.ACADEMIA.THEME = (function () {
  "use strict";
  const STORAGE_KEY = "pythonv1-theme";
  const validThemes = ["light", "dark"];
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (validThemes.includes(saved)) return saved;
    } catch (error) { console.warn("No se pudo leer la preferencia de tema.", error); }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  let currentTheme = getSavedTheme();
  function apply(theme, persist) {
    currentTheme = validThemes.includes(theme) ? theme : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      const dark = currentTheme === "dark";
      const icon = button.querySelector("[data-theme-icon]");
      const label = button.querySelector("[data-theme-label]");
      if (icon) icon.innerHTML = window.ACADEMIA.ICONS.render(dark ? "sun" : "moon");
      if (label) label.textContent = dark ? "Modo día" : "Modo noche";
      button.setAttribute("aria-label", dark ? "Activar modo día" : "Activar modo noche");
      button.title = dark ? "Activar modo día" : "Activar modo noche";
      button.setAttribute("aria-pressed", String(dark));
    });
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, currentTheme); }
      catch (error) { console.warn("No se pudo guardar la preferencia de tema.", error); }
    }
  }
  function initialize() {
    apply(currentTheme, false);
    if (document.documentElement.dataset.themeToggleReady === "true") return;
    document.documentElement.dataset.themeToggleReady = "true";
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-theme-toggle]");
      if (!button) return;
      apply(currentTheme === "dark" ? "light" : "dark", true);
    });
  }
  return { initialize, getTheme: () => currentTheme, setTheme: theme => apply(theme, true) };
})();

window.ACADEMIA.THEME.initialize();
