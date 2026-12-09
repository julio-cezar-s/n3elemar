(() => {
  const storageKey = "n3elemar-theme";
  const validThemes = ["light", "dark"];

  function readSavedTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      return validThemes.includes(saved) ? saved : null;
    } catch {
      return null;
    }
  }

  const savedTheme = readSavedTheme();
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    const icon = toggle.querySelector(".theme-toggle-icon");
    const label = toggle.querySelector(".theme-toggle-label");

    function currentTheme() {
      const explicit = document.documentElement.dataset.theme;
      if (validThemes.includes(explicit)) return explicit;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    function renderThemeControl() {
      const darkActive = currentTheme() === "dark";
      const nextLabel = darkActive ? "Modo claro" : "Modo escuro";
      toggle.setAttribute("aria-label", "Ativar " + nextLabel.toLowerCase());
      toggle.setAttribute("title", "Ativar " + nextLabel.toLowerCase());
      toggle.setAttribute("aria-pressed", String(darkActive));
      icon.textContent = darkActive ? "☀" : "☾";
      label.textContent = nextLabel;
    }

    toggle.addEventListener("click", () => {
      const nextTheme = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      try {
        localStorage.setItem(storageKey, nextTheme);
      } catch {
        // O tema continua funcionando nesta sessão mesmo sem armazenamento disponível.
      }
      renderThemeControl();
    });

    renderThemeControl();
  });
})();
