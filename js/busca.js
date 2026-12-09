/* Pesquisa local em todo o texto já renderizado no portal. Sem API, banco ou armazenamento. */
(() => {
  "use strict";

  const input = document.getElementById("site-search-input");
  const clearButton = document.getElementById("site-search-clear");
  const results = document.getElementById("site-search-results");
  if (!input || !clearButton || !results) return;

  const BLOCK_SELECTOR = "p,h1,h2,h3,h4,h5,li,td,th,pre,summary,label,button,figcaption,blockquote,.glossary-item,.card";
  const EXCLUDED_SELECTOR = ".site-search,script,style,noscript,template";
  let activeTarget = null;

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR")
      .replace(/\s+/g, " ")
      .trim();
  }

  function collectMatches(query) {
    const normalizedQuery = normalize(query);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const blocks = new Set();
    let node;

    while ((node = walker.nextNode())) {
      if (!node.nodeValue.trim()) continue;
      const parent = node.parentElement;
      if (!parent || parent.closest(EXCLUDED_SELECTOR)) continue;
      const block = parent.closest(BLOCK_SELECTOR) || parent;
      if (block.closest(EXCLUDED_SELECTOR)) continue;
      if (normalize(block.textContent).includes(normalizedQuery)) blocks.add(block);
    }

    return [...blocks].map(element => {
      const section = element.closest("main > section");
      const heading = section?.querySelector("h2");
      const title = heading?.textContent.trim()
        || (element.closest(".projects-section") ? "Outros projetos"
        : element.closest(".performance-section") ? "Meu desempenho"
        : element.closest("footer") ? "Rodapé"
        : element.closest("header") ? "Cabeçalho"
        : "Início do portal");
      const text = element.textContent.replace(/\s+/g, " ").trim();
      return { element, section, title, text };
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
      ? matches.length + (matches.length === 1 ? " trecho encontrado" : " trechos encontrados") + " em todo o portal"
      : "Nenhum resultado encontrado para “" + query + "”.";
    results.appendChild(summary);

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "site-search-empty";
      empty.textContent = "Tente outra palavra-chave ou confira a escrita. A pesquisa também ignora diferenças entre letras maiúsculas e acentos.";
      results.appendChild(empty);
      return;
    }

    const list = document.createElement("div");
    list.className = "site-search-list";
    list.setAttribute("role", "list");
    matches.forEach(match => {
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
