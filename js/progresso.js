/* Acompanhamento local do progresso de estudos — sem conta ou servidor. */
(() => {
  "use strict";

  const STORAGE_KEY = "n3elemar-study-progress-v1";
  const sections = Array.from(document.querySelectorAll("main#main-content > section"))
    .filter(section => section.id !== "s11"); // Avaliações avançadas têm histórico próprio e não contam como leitura de conteúdo; os novos módulos entram automaticamente.
  const TOTALS = { reading: sections.length, activities: 5, quiz: 33, objective: 6, discursive: 12 };
  const emptyState = () => ({ version: 1, reading: [], activities: [], quiz: [], objective: [], discursive: [] });

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!parsed || parsed.version !== 1) return emptyState();
      const clean = emptyState();
      for (const key of Object.keys(clean)) {
        if (key === "version") continue;
        const limit = TOTALS[key];
        clean[key] = Array.isArray(parsed[key])
          ? [...new Set(parsed[key].filter(n => Number.isInteger(n) && n >= 0 && n < limit))].sort((a, b) => a - b)
          : [];
      }
      return clean;
    } catch (error) {
      return emptyState();
    }
  }

  let state = loadState();
  const panel = document.getElementById("performance-panel");
  if (!panel) return;

  const ring = panel.querySelector(".performance-ring");
  const percent = panel.querySelector("[data-progress-percent]");
  const summary = panel.querySelector("[data-progress-summary]");
  const resetButton = panel.querySelector("[data-progress-reset]");

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { /* O painel continua funcional durante a sessão. */ }
  }

  function add(key, value) {
    if (!Object.prototype.hasOwnProperty.call(TOTALS, key)) return;
    if (!Number.isInteger(value) || value < 0 || value >= TOTALS[key]) return;
    if (state[key].includes(value)) return;
    state[key].push(value);
    state[key].sort((a, b) => a - b);
    save();
    render();
  }

  function ratio(key) {
    return TOTALS[key] ? state[key].length / TOTALS[key] : 0;
  }

  function overall() {
    const reading = ratio("reading");
    const activities = ratio("activities");
    const assessments = (state.quiz.length + state.objective.length + state.discursive.length) /
      (TOTALS.quiz + TOTALS.objective + TOTALS.discursive);
    return Math.round(((reading + activities + assessments) / 3) * 100);
  }

  function setCount(selector, done, total) {
    const node = panel.querySelector(selector);
    if (node) node.textContent = done + " de " + total;
  }

  function render() {
    const value = overall();
    ring.style.setProperty("--progress", value + "%");
    ring.setAttribute("aria-valuenow", String(value));
    percent.textContent = value + "%";
    summary.textContent = value === 100
      ? "Parabéns! Você concluiu todas as etapas de estudo."
      : "Seu progresso é salvo automaticamente neste navegador.";
    setCount("[data-reading-count]", state.reading.length, TOTALS.reading);
    setCount("[data-activities-count]", state.activities.length, TOTALS.activities);
    setCount("[data-assessments-count]", state.quiz.length + state.objective.length + state.discursive.length,
      TOTALS.quiz + TOTALS.objective + TOTALS.discursive);
    setCount("[data-quiz-count]", state.quiz.length, TOTALS.quiz);
    setCount("[data-objective-count]", state.objective.length, TOTALS.objective);
    setCount("[data-discursive-count]", state.discursive.length, TOTALS.discursive);
  }

  function checkReading() {
    const active = sections.find(section => section.classList.contains("on"));
    if (!active) return;
    const index = sections.indexOf(active);
    const rect = active.getBoundingClientRect();
    const pageTop = window.scrollY + rect.top;
    const pageBottom = pageTop + active.scrollHeight;
    const visibleBottom = window.scrollY + window.innerHeight;
    const progress = active.scrollHeight <= window.innerHeight
      ? 1
      : Math.max(0, Math.min(1, (visibleBottom - pageTop) / (pageBottom - pageTop)));
    if (progress >= 0.9) add("reading", index);
  }

  window.addEventListener("scroll", checkReading, { passive: true });
  window.addEventListener("resize", checkReading);
  const sectionObserver = new MutationObserver(checkReading);
  sections.forEach(section => sectionObserver.observe(section, { attributes: true, attributeFilter: ["class"] }));
  checkReading();

  document.addEventListener("input", event => {
    const target = event.target;
    if (target.id === "jsonIn") {
      try { JSON.parse(target.value); add("activities", 0); } catch (error) {}
    }
    if (target.id === "rpath") add("activities", 2);
  });

  document.addEventListener("change", event => {
    if (event.target.id === "rlsWho") add("activities", 3);
  });

  document.addEventListener("click", event => {
    const target = event.target;
    if (target.closest("#send")) add("activities", 1);
    if (target.closest("#rbtns")) add("activities", 2);
    if (target.closest("#fsend")) add("activities", 4);

    const quizOption = target.closest("#quiz .o");
    if (quizOption) {
      const label = document.querySelector("#quiz .exp");
      const match = label && label.textContent.match(/Pergunta\s+(\d+)\s+de\s+33/i);
      if (match) add("quiz", Number(match[1]) - 1);
    }

    const objectiveOption = target.closest("#pobj .q .o");
    if (objectiveOption) {
      const question = objectiveOption.closest(".q");
      const index = Array.from(document.querySelectorAll("#pobj .q")).indexOf(question);
      if (index >= 0) add("objective", index);
    }

    const summaryElement = target.closest("#r4 details summary");
    if (summaryElement) {
      const detail = summaryElement.parentElement;
      const index = Array.from(document.querySelectorAll("#r4 details")).indexOf(detail);
      if (index >= 0) add("discursive", index);
    }
  });

  resetButton.addEventListener("click", () => {
    if (!window.confirm("Deseja realmente apagar todo o seu progresso neste navegador?")) return;
    state = emptyState();
    save();
    render();
  });

  render();
})();