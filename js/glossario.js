/* Pesquisa acessível do glossário técnico. */
(() => {
  "use strict";
  const input = document.getElementById("glossary-search");
  const list = document.getElementById("glossary-list");
  const count = document.getElementById("glossary-count");
  const empty = document.getElementById("glossary-empty");
  const clear = document.getElementById("glossary-clear");
  if (!input || !list || !count || !empty || !clear) return;
  const items = Array.from(list.querySelectorAll(".glossary-item"));
  function normalize(value) {
    return value.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function filter() {
    const query = normalize(input.value.trim());
    let visible = 0;
    items.forEach(item => {
      const match = !query || normalize(item.dataset.search || item.textContent).includes(query);
      item.hidden = !match;
      if (match) visible++;
    });
    list.querySelectorAll(".glossary-letter-group").forEach(group => {
      group.hidden = !group.querySelector(".glossary-item:not([hidden])");
    });
    count.textContent = visible + (visible === 1 ? " termo encontrado" : " termos encontrados");
    empty.hidden = visible !== 0;
  }
  input.addEventListener("input", filter);
  clear.addEventListener("click", () => {
    input.value = "";
    filter();
    input.focus();
  });
  filter();
})();
