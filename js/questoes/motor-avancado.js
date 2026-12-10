/* Motor independente de avaliações avançadas. Não usa serviços externos nem coleta dados pessoais. */
(() => {
  "use strict";
  const STORAGE_KEY = "n3elemar-advanced-assessments-v1";
  const categories = [
    "Fundamentos e APIs",
    "React e Hooks",
    "React Router",
    "Supabase e RLS",
    "Segurança e autenticação",
    "Formulários e validação"
  ];
  const root = document.getElementById("advanced-assessment");
  if (!root) return;
  const bank = Array.isArray(window.N3_ADVANCED_QUESTIONS) ? window.N3_ADVANCED_QUESTIONS : [];
  const $ = (selector) => root.querySelector(selector);
  const state = { questions: [], index: 0, score: 0, answers: [], started: false };
  const categorySelect = $("#advanced-category");
  const amountSelect = $("#advanced-amount");
  const startButton = $("#advanced-start");
  const setup = $("#advanced-setup");
  const stage = $("#advanced-stage");
  const result = $("#advanced-result");
  const feedback = $("#advanced-feedback");
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));
  const shuffle = (items) => {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  function readHistory() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return value && typeof value === "object" ? value : {};
    } catch { return {}; }
  }
  function writeHistory() {
    const history = readHistory();
    const attempts = Number(history.attempts) || 0;
    const best = Number(history.best) || 0;
    const percent = Math.round((state.score / state.questions.length) * 100);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        attempts: attempts + 1,
        best: Math.max(best, percent),
        last: percent,
        completedAt: new Date().toISOString()
      }));
    } catch { /* O navegador pode bloquear armazenamento; a avaliação continua funcionando. */ }
    renderHistory();
  }
  function renderHistory() {
    const history = readHistory();
    $("#advanced-history").textContent = history.attempts
      ? "Tentativas neste dispositivo: " + history.attempts + " · Melhor resultado: " + (history.best || 0) + "%"
      : "Seu desempenho será salvo somente neste dispositivo.";
  }
  function updateAmountOptions() {
    const selected = categorySelect.value;
    const available = bank.filter((q) => selected === "all" || q.topic === selected).length;
    const options = [5, 10, 15, 20, 30].filter((n) => n < available);
    options.push(available);
    const unique = [...new Set(options.filter((n) => n > 0))].sort((a,b) => a-b);
    amountSelect.innerHTML = unique.map((n) => '<option value="' + n + '">' + n + " questões</option>").join("");
    amountSelect.disabled = unique.length <= 1;
    startButton.disabled = available === 0;
    $("#advanced-available").textContent = available + (available === 1 ? " questão disponível" : " questões disponíveis");
  }
  function buildQuestionCard(question, index) {
    const options = shuffle(question.options.map((option, originalIndex) => ({ ...option, originalIndex })));
    const card = document.createElement("article");
    card.className = "advanced-question-card";
    const heading = document.createElement("div");
    heading.className = "advanced-question-heading";
    const meta = document.createElement("p");
    meta.className = "advanced-question-meta";
    meta.textContent = question.topic + " · " + question.difficulty + " · Questão " + (index + 1) + " de " + state.questions.length;
    const prompt = document.createElement("p");
    prompt.className = "advanced-question-prompt";
    prompt.textContent = question.prompt;
    heading.append(meta, prompt);
    const list = document.createElement("div");
    list.className = "advanced-options";
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", "Alternativas da questão " + (index + 1));
    options.forEach((option, position) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "advanced-option";
      button.dataset.option = String(option.originalIndex);
      const letter = document.createElement("span");
      letter.className = "advanced-option-letter";
      letter.textContent = String.fromCharCode(65 + position);
      const copy = document.createElement("span");
      copy.className = "advanced-option-copy";
      copy.textContent = option.text;
      button.append(letter, copy);
      button.addEventListener("click", () => answerQuestion(question, option.originalIndex, list, button));
      list.appendChild(button);
    });
    card.append(heading, list);
    return card;
  }
  function answerQuestion(question, selectedIndex, list, selectedButton) {
    if (list.dataset.answered === "true") return;
    list.dataset.answered = "true";
    const correct = selectedIndex === question.answer;
    if (correct) state.score++;
    state.answers.push({ question, selectedIndex, correct });
    list.querySelectorAll("button").forEach((button) => {
      const option = question.options[Number(button.dataset.option)];
      button.disabled = true;
      if (Number(button.dataset.option) === question.answer) button.classList.add("is-correct");
      if (button === selectedButton && !correct) button.classList.add("is-wrong");
      const detail = document.createElement("span");
      detail.className = "advanced-option-feedback";
      detail.textContent = option.feedback;
      button.appendChild(detail);
    });
    feedback.hidden = false;
    feedback.textContent = correct
      ? "Resposta correta. Leia as justificativas das alternativas para consolidar o raciocínio."
      : "Resposta incorreta. A alternativa correta está destacada. Analise as justificativas antes de continuar.";
    const next = $("#advanced-next");
    next.hidden = false;
    next.textContent = state.index === state.questions.length - 1 ? "Ver resultado" : "Próxima questão";
    next.focus();
  }
  function showQuestion() {
    stage.hidden = false;
    result.hidden = true;
    feedback.hidden = true;
    $("#advanced-next").hidden = true;
    $("#advanced-question-host").replaceChildren(buildQuestionCard(state.questions[state.index], state.index));
    $("#advanced-progress").textContent = "Questão " + (state.index + 1) + " de " + state.questions.length;
    $("#advanced-progress-bar").style.width = (((state.index + 1) / state.questions.length) * 100) + "%";
    $("#advanced-progress-track").setAttribute("aria-valuenow", String(Math.round(((state.index + 1) / state.questions.length) * 100)));
  }
  function finish() {
    stage.hidden = true;
    result.hidden = false;
    const total = state.questions.length;
    const percent = Math.round((state.score / total) * 100);
    $("#advanced-score").textContent = state.score + " de " + total + " (" + percent + "%)";
    $("#advanced-result-message").textContent = percent >= 80
      ? "Excelente desempenho. Você demonstrou domínio consistente dos assuntos selecionados."
      : percent >= 60
        ? "Bom progresso. Revise os pontos em que houve erro e tente novamente."
        : "Use a revisão detalhada para identificar lacunas conceituais e refaça o simulado após estudar.";
    const review = $("#advanced-review");
    review.replaceChildren();
    state.answers.filter((item) => !item.correct).forEach((item) => {
      const section = document.createElement("article");
      section.className = "advanced-review-item";
      const title = document.createElement("h4");
      title.textContent = item.question.topic + " · " + item.question.id;
      const prompt = document.createElement("p");
      prompt.textContent = item.question.prompt;
      const explanation = document.createElement("p");
      explanation.textContent = item.question.explanation;
      section.append(title, prompt, explanation);
      review.appendChild(section);
    });
    if (!review.children.length) {
      const success = document.createElement("p");
      success.textContent = "Você acertou todas as questões desta tentativa. Continue praticando para manter o domínio.";
      review.appendChild(success);
    }
    writeHistory();
  }
  function start() {
    const topic = categorySelect.value;
    const available = bank.filter((q) => topic === "all" || q.topic === topic);
    if (!available.length) return;
    const requested = Number(amountSelect.value) || available.length;
    state.questions = shuffle(available).slice(0, Math.min(requested, available.length));
    state.index = 0;
    state.score = 0;
    state.answers = [];
    state.started = true;
    setup.hidden = true;
    showQuestion();
  }
  categorySelect.addEventListener("change", updateAmountOptions);
  startButton.addEventListener("click", start);
  $("#advanced-next").addEventListener("click", () => {
    if (state.index < state.questions.length - 1) {
      state.index++;
      showQuestion();
    } else finish();
  });
  $("#advanced-restart").addEventListener("click", () => {
    result.hidden = true;
    setup.hidden = false;
    state.started = false;
    renderHistory();
  });
  $("#advanced-review-toggle").addEventListener("click", () => {
    const review = $("#advanced-review");
    const open = review.hidden;
    review.hidden = !open;
    $("#advanced-review-toggle").setAttribute("aria-expanded", String(open));
    $("#advanced-review-toggle").textContent = open ? "Ocultar revisão" : "Revisar respostas incorretas";
  });
  categories.forEach((topic) => {
    if (bank.some((question) => question.topic === topic)) {
      const option = document.createElement("option");
      option.value = topic;
      option.textContent = topic;
      categorySelect.appendChild(option);
    }
  });
  $("#advanced-total").textContent = String(bank.length);
  updateAmountOptions();
  renderHistory();
  if (!bank.length) {
    startButton.disabled = true;
    $("#advanced-availability-warning").hidden = false;
  }
  root.dataset.ready = "true";
})();