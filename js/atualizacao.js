(() => {
  "use strict";

  const VERSION_URL = "version.json";
  const CHECK_INTERVAL = 180000;
  const INITIAL_DELAY = 1200;

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("site-update-button");
    const label = document.getElementById("site-update-label");
    const versionMeta = document.querySelector('meta[name="site-version"]');
    if (!button || !label || !versionMeta) return;

    const loadedVersion = versionMeta.content;
    let updateAvailable = false;
    let checking = false;

    function setAvailable(version) {
      if (!version || version === loadedVersion || version === "__SITE_VERSION__") return;
      updateAvailable = true;
      button.disabled = false;
      button.classList.add("is-available");
      button.setAttribute("aria-label", "Nova versão disponível. Atualizar o portal");
      button.title = "Uma nova versão foi publicada. Clique para atualizar.";
      button.setAttribute("aria-live", "polite");
      label.textContent = "ATUALIZAR";
    }

    async function checkVersion() {
      if (checking || document.visibilityState !== "visible") return;
      checking = true;
      try {
        const response = await fetch(VERSION_URL + "?check=" + Date.now(), {
          cache: "no-store",
          headers: { "Accept": "application/json" }
        });
        if (!response.ok) return;
        const data = await response.json();
        if (typeof data.version === "string") setAvailable(data.version);
      } catch {
        // Falhas temporárias de rede não afetam o uso normal do portal.
      } finally {
        checking = false;
      }
    }

    button.addEventListener("click", () => {
      if (!updateAvailable) return;
      button.disabled = true;
      label.textContent = "ATUALIZANDO…";
      const url = new URL(window.location.href);
      url.searchParams.set("atualizacao", String(Date.now()));
      window.location.replace(url.toString());
    });

    window.setTimeout(checkVersion, INITIAL_DELAY);
    window.setInterval(checkVersion, CHECK_INTERVAL);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") checkVersion();
    });
  });
})();
