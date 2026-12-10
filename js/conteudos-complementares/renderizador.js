(() => {
  "use strict";
  const main = document.getElementById("main-content");
  const modules = window.N3ELEMAR_COMPLEMENTARY || [];
  if (!main || !modules.length) return;

  const intro = document.createElement("section");
  intro.id = "s12";
  intro.innerHTML = '<div class="complementary-intro"><span class="complementary-kicker">Trilha complementar</span><h2>Novos conteúdos de Frameworks Front-end</h2><p>Materiais adicionais para ampliar sua formação além dos assuntos cobrados na prova enviada. Eles complementam o conteúdo original, que continua preservado.</p><p><strong>Como estudar:</strong> leia a explicação, compare os exemplos e tente explicar cada decisão com suas próprias palavras.</p></div>';
  main.appendChild(intro);

  modules.forEach((module, index) => {
    const section = document.createElement("section");
    section.id = "s" + (13 + index);
    section.dataset.complementary = module.id;
    section.innerHTML = '<h2>' + module.title + '</h2><p>' + module.description + '</p>' + module.html;
    main.appendChild(section);
  });
})();
