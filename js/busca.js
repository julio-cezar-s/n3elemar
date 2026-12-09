/* Pesquisa local em todo o conteúdo textual do portal, inclusive blocos não padronizados. Sem API, banco ou armazenamento. */
(() => {
  "use strict";

  const input = document.getElementById("site-search-input");
  const clearButton = document.getElementById("site-search-clear");
  const results = document.getElementById("site-search-results");
  if (!input || !clearButton || !results) return;

  const BLOCK_SELECTOR = "p,h1,h2,h3,h4,h5,h6,li,td,th,pre,code,summary,label,button,figcaption,blockquote,article,aside,.glossary-item,.card";
  const EXCLUDED_SELECTOR = ".site-search,script,style,noscript,template";
  const MAX_RESULTS = 100;
  let activeTarget = null;

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR")
      .replace(/\s+/g, " ")
      .trim();
  }

  function searchableText(element) {
    return [
      element.textContent,
      element.getAttribute("data-search"),
      element.getAttribute("aria-label"),
      element.getAttribute("title"),
      element.getAttribute("placeholder"),
      element.getAttribute("alt"),
      element.value
    ].filter(Boolean).join(" ");
  }

  function collectMatches(query) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    const candidates = new Set();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;

    // Percorre todos os nós de texto, não apenas tags predefinidas.
    // Assim, textos dentro de divs, spans, exemplos e blocos novos também entram.
    while ((node = walker.nextNode())) {
      if (!node.nodeValue.trim()) continue;
      const parent = node.parentElement;
      if (!parent || parent.closest(EXCLUDED_SELECTOR)) continue;
      const block = parent.closest(BLOCK_SELECTOR) || parent;
      if (normalize(searchableText(block)).includes(normalizedQuery)) candidates.add(block);
    }

    // Inclui metadados e textos acessíveis que não aparecem como nós de texto.
    document.querySelectorAll("[data-search],[aria-label],[title],[placeholder],[alt]").forEach(element => {
      if (!element.closest(EXCLUDED_SELECTOR) && normalize(searchableText(element)).includes(normalizedQuery)) {
        candidates.add(element);
      }
    });

    // Mantém o menor bloco correspondente para evitar duplicar um cartão inteiro
    // quando o termo já aparece em um parágrafo, código ou item interno.
    const all = [...candidates];
    const matches = all.filter(element =>
      !all.some(other => other !== element && element.contains(other))
    );

    return matches.map(element => {
      const section = element.closest("main > section");
      const heading = section?.querySelector("h2");
      const title = heading?.textContent.trim()
        || (element.closest(".projects-section") ? "Outros projetos"
        : element.closest(".performance-section") ? "Meu desempenho"
        : element.closest("footer") ? "Rodapé"
        : element.closest("header") ? "Cabeçalho"
        : "Início do portal");
      const text = (element.innerText || element.textContent || searchableText(element)).replace(/\s+/g, " ").trim();
      const normalizedText = normalize(text);
      const position = normalizedText.indexOf(normalizedQuery);
      const excerpt = text.length <= 240 ? text
        : position >= 0
          ? text.slice(Math.max(0, position - 75), Math.min(text.length, position + normalizedQuery.length + 125))
          : text.slice(0, 220) + "…";
      return { element, section, title, text: excerpt || "Correspondência encontrada no conteúdo deste bloco." };
    });
  }

  function makeResult(match) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "site-search-result";
    button.setAttribute("aria-label", "Abrir resultado em " + match.title + ": " + match.text.slice(0, 140));
    if (match.section) button.dataset.searchSection = match.section.id;

    const title = document.createElement("span");
    title.className = "site-search-result-title";
    title.textContent = match.title;

    const excerpt = document.createElement("span");
    excerpt.className = "site-search-result-text";
    excerpt.textContent = match.text;

    button.append(title, excerpt);
    button.addEventListener("click", () => {
      if (activeTarget) activeTarget.classList.remove("search-match-active");

      for (let parent = match.element; parent; parent = parent.parentElement) {
        if (parent.tagName === "DETAILS") parent.open = true;
      }

      if (match.section && /^s\d+$/.test(match.section.id)) {
        const index = Number(match.section.id.slice(1));
        if (typeof window.go === "function") window.go(index);
      }

      activeTarget = match.element;
      activeTarget.classList.add("search-match-active");
      requestAnimationFrame(() => {
        activeTarget?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "center"
        });
      });
    });
    return button;
  }

  function render() {
    const query = input.value.trim();
    clearButton.hidden = !query;
    results.replaceChildren();

    if (!query) {
      results.hidden = true;
      return;
    }

    results.hidden = false;
    const matches = collectMatches(query);
    const summary = document.createElement("p");
    summary.className = "site-search-summary";
    summary.textContent = matches.length
      ? matches.length > MAX_RESULTS
        ? "Exibindo " + MAX_RESULTS + " de " + matches.length + " trechos encontrados em todo o portal"
        : matches.length + (matches.length === 1 ? " trecho encontrado" : " trechos encontrados") + " em todo o portal"
      : "Nenhum resultado encontrado para “" + query + "”.";
    results.appendChild(summary);

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "site-search-empty";
      empty.textContent = "Tente outra palavra ou letra. A pesquisa percorre todo o texto do portal, incluindo matérias, códigos, exemplos, simuladores, revisões e glossário, ignorando maiúsculas e acentos.";
      results.appendChild(empty);
      return;
    }

    const list = document.createElement("div");
    list.className = "site-search-list";
    list.setAttribute("role", "list");
    matches.slice(0, MAX_RESULTS).forEach(match => {
      const item = document.createElement("div");
      item.setAttribute("role", "listitem");
      item.appendChild(makeResult(match));
      list.appendChild(item);
    });
    results.appendChild(list);
  }

  input.addEventListener("input", render);
  input.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      input.value = "";
      render();
    }
  });
  clearButton.addEventListener("click", () => {
    input.value = "";
    render();
    input.focus();
  });
})();
