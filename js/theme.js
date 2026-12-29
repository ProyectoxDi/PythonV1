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
  function syncControls() {
    const dark = currentTheme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      const icon = button.querySelector("[data-theme-icon]");
      const iconName = dark ? "sun" : "moon";
      if (icon && icon.dataset.iconName !== iconName) {
        icon.innerHTML = window.ACADEMIA.ICONS.render(iconName);
        icon.dataset.iconName = iconName;
      }
      const label = dark ? "Activar modo día" : "Activar modo noche";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", String(dark));
    });
  }
  function apply(theme, persist) {
    currentTheme = validThemes.includes(theme) ? theme : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    syncControls();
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
    // Los encabezados se crean dinámicamente al navegar; sincroniza su icono
    // y atributos accesibles en cuanto cada control entra al documento.
    const observer = new MutationObserver(records => {
      if (records.some(record => record.addedNodes.length)) syncControls();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
  return { initialize, getTheme: () => currentTheme, setTheme: theme => apply(theme, true), syncControls };
})();
window.ACADEMIA.THEME.initialize();
