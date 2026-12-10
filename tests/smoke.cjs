const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const requested = pathname === "/" ? "/index.html" : pathname;
  const file = path.resolve(root, "." + requested);

  if (!file.startsWith(root + path.sep) && file !== path.join(root, "index.html")) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(file, (error, data) => {
    if (error) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});

function log(message) {
  process.stdout.write("✓ " + message + "\n");
}

async function openTopic(page, category, topic) {
  const back = page.locator("#back-categories");
  if (await back.isVisible()) await back.click();
  await page.getByRole("button", { name: new RegExp(category, "i") }).first().click();
  await page.getByRole("button", { name: new RegExp(topic, "i") }).first().click();
}

(async () => {
  let browser;
  const errors = [];

  try {
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(4173, "127.0.0.1", resolve);
    });

    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    page.on("pageerror", error => errors.push(error.message));

    await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
    const githubMenuLink = page.locator(".github-rating-menu-link");
    assert.equal(await githubMenuLink.count(), 1, "menu principal deve oferecer avaliação do repositório");
    assert.equal(await githubMenuLink.getAttribute("href"), "https://github.com/julio-cezar-s/n3elemar");
    assert.equal(await githubMenuLink.getAttribute("target"), "_blank", "repositório deve abrir em nova aba");
    assert.equal(await page.locator(".footer-github-rating").getAttribute("href"), "https://github.com/julio-cezar-s/n3elemar", "rodapé deve apontar para o repositório correto");
    await page.getByRole("button", { name: /Fundamentos/i }).click();
    assert.equal(await page.locator(".github-rating-menu-link").isVisible(), true, "atalho de avaliação deve permanecer disponível ao navegar pelas etapas");
    await page.locator("#back-home").click();
    const siteSearch = page.locator("#site-search-input");
    assert.equal(await siteSearch.count(), 1, "barra de pesquisa global deve existir");
    assert.equal(await page.locator(".site-search").evaluate(el => el.parentElement.tagName), "BODY", "pesquisa deve ficar fora das seções e do conteúdo principal");
    assert.equal(await page.locator(".site-search").evaluate(el => el.tagName), "DIV", "pesquisa deve usar contêiner independente das regras globais de seção");
    assert.equal(await page.locator('link[href*="components/search.css"]').count(), 1, "estilos da pesquisa devem estar carregados");
    assert.equal(await page.locator("#site-search-clear").isVisible(), false, "botão limpar deve iniciar oculto");
    await siteSearch.fill("API");
    const apiResults = page.locator(".site-search-result");
    assert.ok(await apiResults.count() >= 10, "pesquisa deve localizar ocorrências em várias partes do portal");
    assert.ok(await page.locator('.site-search-result[data-search-section="s0"]').count() > 0, "pesquisa deve localizar texto na primeira seção");
    assert.ok(await page.locator('.site-search-result[data-search-section="s4"]').count() > 0, "pesquisa deve encontrar conteúdo em seções que estão ocultas");
    await page.locator('.site-search-result[data-search-section="s0"]').first().click();
    assert.equal(await page.locator("#s0").evaluate(el => el.classList.contains("on")), true, "clicar no resultado deve abrir a seção correspondente");
    await page.locator("#back-categories").click();
    await siteSearch.fill("autenticacao");
    assert.ok(await page.locator(".site-search-result").count() >= 2, "pesquisa deve ignorar acentos");
    await siteSearch.fill("user");
    const userResults = page.locator(".site-search-result");
    assert.ok(await userResults.count() > 0, "pesquisa deve localizar palavras em qualquer matéria, não apenas API");
    assert.ok(await page.locator('.site-search-result[data-search-section="r2"]').count() > 0, "pesquisa por user deve localizar exemplos de user_id na matéria de autenticação");
    assert.ok((await userResults.allInnerTexts()).some(text => /user/i.test(text)), "o trecho exibido deve mostrar a ocorrência pesquisada");
    await siteSearch.fill("z");
    assert.ok(await page.locator(".site-search-result").count() > 0, "pesquisa deve aceitar uma única letra");
    await siteSearch.fill("palavra-que-nao-existe-987");
    assert.match(await page.locator(".site-search-summary").innerText(), /Nenhum resultado encontrado/i);
    assert.equal(await page.locator(".site-search-empty").isVisible(), true, "pesquisa sem resultados deve orientar o usuário");
    await page.locator("#site-search-clear").click();
    assert.equal(await siteSearch.inputValue(), "");
    assert.equal(await page.locator("#site-search-results").isVisible(), false, "limpar deve recolher os resultados");
    await siteSearch.fill("React");
    await siteSearch.press("Escape");
    assert.equal(await siteSearch.inputValue(), "", "Escape deve limpar a pesquisa");
    log("pesquisa global encontra termos em seções ocultas, ignora acentos, abre o local e limpa resultados");
    const themeToggle = page.locator("#theme-toggle");
    assert.equal(await themeToggle.count(), 1, "controle de tema deve existir");
    assert.equal(await themeToggle.isVisible(), true, "controle de tema deve estar visível");
    const togglePosition = await themeToggle.boundingBox();
    const headerPosition = await page.locator("header.site-header").boundingBox();
    assert.ok(togglePosition.x > headerPosition.x + headerPosition.width / 2, "controle deve ficar no lado direito do cabeçalho");
    assert.equal(await themeToggle.locator(".theme-toggle-label").innerText(), "Modo escuro", "no tema claro deve oferecer ativação do modo escuro");
    const lightColors = await page.locator("body").evaluate(el => ({
      background: getComputedStyle(el).backgroundColor,
      text: getComputedStyle(el).color,
      card: getComputedStyle(document.querySelector(".category-card")).backgroundColor
    }));
    await themeToggle.click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(await themeToggle.locator(".theme-toggle-label").innerText(), "Modo claro");
    const darkColors = await page.locator("body").evaluate(el => ({
      background: getComputedStyle(el).backgroundColor,
      text: getComputedStyle(el).color,
      card: getComputedStyle(document.querySelector(".category-card")).backgroundColor
    }));
    assert.notDeepEqual(darkColors, lightColors, "o tema escuro deve alterar a aparência global");
    assert.equal(await themeToggle.getAttribute("aria-pressed"), "true");
    await page.reload({ waitUntil: "networkidle" });
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark", "preferência escura deve persistir após recarregar");
    await page.locator("#theme-toggle").click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
    assert.equal(await page.locator("#theme-toggle .theme-toggle-label").innerText(), "Modo escuro");
    assert.equal(await page.locator("#theme-toggle").getAttribute("aria-pressed"), "false");
    log("alternância clara/escura muda a aparência global, é acessível e persiste após recarregar");
    const accessInfo = page.locator("details.access-info");
    assert.equal(await accessInfo.evaluate(el => el.open), false, "aviso deve iniciar recolhido");
    await accessInfo.locator("summary").click();
    assert.equal(await accessInfo.evaluate(el => el.open), true, "aviso deve abrir ao clicar na caixa");
    const accessText = await accessInfo.innerText();
    assert.match(accessText, /portal público de estudos, desenvolvido para oferecer acesso livre ao conhecimento/i);
    assert.match(accessText, /sem cobranças, mensalidades, planos pagos ou limites de créditos e utilização/i);
    assert.match(accessText, /pratique com os questionários à vontade, sem restrições de acesso/i);
    await accessInfo.locator("summary").click();
    assert.equal(await accessInfo.evaluate(el => el.open), false, "aviso deve poder ser recolhido novamente");
    log("aviso de acesso livre fica em uma caixa expansível e só mostra o texto ao abrir");
    assert.equal(await page.locator(".skip-link").getAttribute("href"), "#main-content");
    assert.equal(await page.locator("main#main-content").count(), 1);
    await page.locator(".skip-link").focus();
    assert.equal(await page.locator(".skip-link").evaluate(el => el === document.activeElement), true);
    assert.equal(await page.locator(".skip-link").evaluate(el => { const rect = el.getBoundingClientRect(); return rect.top >= 0 && rect.bottom <= innerHeight; }), true, "atalho precisa ficar visível ao receber foco");
    log("atalho de teclado permite pular diretamente ao conteúdo principal");
    assert.equal(await page.locator("header.site-header h1").innerText(), "Frameworks Front-end");
    assert.equal((await page.locator(".brand-name").innerText()).includes("N3ELEMAR"), true);
    assert.equal(await page.locator("footer.site-footer").count(), 1);
    assert.equal(await page.locator(".footer-nav a[href='#page-top']").count(), 1);
    assert.equal(await page.locator(".footer-nav a[href='#main-content']").count(), 1);
    assert.equal((await page.locator("footer").innerText()).includes("Acesso livre e gratuito."), true);
    assert.equal(await page.locator("#footer-projects-title").innerText(), "Outros projetos");
    assert.equal(await page.locator(".projects-section").evaluate(el => el.tagName), "DIV");
    assert.equal(await page.locator(".projects-section").isVisible(), true);
    assert.equal(await page.locator(".projects-section").evaluate(el => el.previousElementSibling.matches(".performance-section")), true, "painel de desempenho deve ficar imediatamente antes de Outros projetos");
    assert.equal(await page.locator(".performance-section").evaluate(el => el.previousElementSibling.tagName), "MAIN", "painel deve ficar logo após o conteúdo principal");
    assert.equal(await page.locator(".projects-section").evaluate(el => el.nextElementSibling.matches("footer.site-footer")), true);
    assert.equal(await page.locator("footer.site-footer .project-link").count(), 0);
    const miniBlocosLink = page.locator(".project-link").filter({ hasText: "Mini-Blocos" });
    const racerLink = page.locator(".project-link").filter({ hasText: "Retro Turbo Racer" });
    assert.equal(await page.locator(".project-link").count(), 2);
    for (const [link, href, label] of [
      [miniBlocosLink, "https://julio-cezar-s.github.io/Mini-Blocos/", "Mini-Blocos"],
      [racerLink, "https://julio-cezar-s.github.io/RETRO-TURBO-RACER/", "Retro Turbo Racer"],
    ]) {
      assert.equal(await link.isVisible(), true);
      assert.equal(await link.getAttribute("href"), href);
      assert.equal(await link.getAttribute("target"), "_blank");
      assert.equal(await link.getAttribute("rel"), "noopener noreferrer");
      assert.equal(await link.innerText().then(text => text.includes(label)), true);
    }
    assert.equal(await page.locator(".category-card").count(), 6);
    await page.keyboard.press("Tab");
    assert.equal(await page.locator("#theme-toggle").evaluate(el => el === document.activeElement), true, "o controle de tema deve seguir o atalho de acessibilidade na ordem de foco");
    await page.keyboard.press("Tab");
    assert.equal(await page.locator("#site-search-input").evaluate(el => el === document.activeElement), true, "a barra de pesquisa deve fazer parte da navegação por teclado");
    await page.keyboard.press("Tab");
    assert.equal(await page.locator("details.access-info summary").evaluate(el => el === document.activeElement), true);
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(".category-card").first().evaluate(el => el === document.activeElement), true);
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#home-screen h2").evaluate(el => el === document.activeElement), true);
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(".topic-card").first().evaluate(el => el === document.activeElement), true);
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("main > section.on h2").evaluate(el => el === document.activeElement), true);
    await page.locator("#back-categories").click();
    assert.equal(await page.locator("#home-screen h2").evaluate(el => el === document.activeElement), true);
    log("cabeçalho, rodapé, links de navegação e percurso por teclado estão estruturados corretamente");
    const tableSemantics = await page.locator("table").evaluateAll(tables => tables.map(table => ({
      rowHeaders: [...table.querySelectorAll('th[scope="row"]')].map(header => header.parentElement.cells[0] === header),
      headers: [...table.querySelectorAll("tr:first-child th[scope=col]")].map(header => header.getAttribute("scope"))
    })));
    assert.ok(tableSemantics.length >= 20, "tabelas de estudo ausentes");
    for (const table of tableSemantics) {
      for (const isFirstCell of table.rowHeaders) assert.equal(isFirstCell, true, "cabeçalho de linha precisa identificar a primeira célula da linha");
      for (const scope of table.headers) assert.equal(scope, "col", "cabeçalho de coluna precisa de scope=col");
    }
    assert.ok(await page.locator("table th[scope=\"row\"]").count() >= 30, "cabeçalhos de linha semânticos ausentes");
    log("tabelas usam cabeçalhos de linha e coluna acessíveis");
    log("a tela inicial apresenta as seis categorias");
    const polishStylesheet = await page.locator('link[rel="stylesheet"][href*="components/polish.css"]').count();
    assert.equal(polishStylesheet, 1, "folha de refinamento visual deve estar carregada");
    const visualTokens = await page.locator("html").evaluate(el => {
      const styles = getComputedStyle(el);
      return { background: styles.getPropertyValue("--bg").trim(), primary: styles.getPropertyValue("--pri").trim(), text: styles.getPropertyValue("--ink").trim() };
    });
    assert.equal(visualTokens.background, "#eef2f7", "cor de fundo original não deve mudar");
    assert.equal(visualTokens.primary, "#1d4ed8", "cor primária original não deve mudar");
    assert.equal(visualTokens.text, "#14213d", "cor de texto original não deve mudar");
    const categoryVisual = await page.locator(".category-card").first().evaluate(el => {
      const styles = getComputedStyle(el);
      return { radius: parseFloat(styles.borderRadius), shadow: styles.boxShadow, padding: parseFloat(styles.paddingTop) };
    });
    assert.ok(categoryVisual.radius >= 16, "cartões devem ter acabamento arredondado");
    assert.notEqual(categoryVisual.shadow, "none", "cartões devem ter profundidade visual");
    assert.ok(categoryVisual.padding >= 16, "cartões devem ter espaçamento interno confortável");
    log("refinamento visual carregado, com paleta original preservada e cartões aprimorados");

    await openTopic(page, "Ferramentas de aprendizagem", "Glossário");
    assert.equal(await page.locator("#s10").isVisible(), true, "glossário deve abrir pela categoria Ferramentas de aprendizagem");
    assert.equal(await page.locator("#glossary-list .glossary-item").count(), 41, "glossário deve apresentar os 40 termos previstos");
    await page.locator("#glossary-search").fill("jwt");
    assert.equal(await page.locator("#glossary-list .glossary-item:visible").count(), 1, "pesquisa deve filtrar pelo nome do termo");
    const jwtTerm = page.locator("#glossary-list .glossary-item").filter({ has: page.locator("summary", { hasText: /^JWT$/ }) });
    assert.equal(await jwtTerm.count(), 1, "termo JWT deve estar disponível no resultado");
    await jwtTerm.locator("summary").click();
    assert.match(await jwtTerm.innerText(), /JSON Web Token/i, "a definição deve aparecer ao expandir o termo");
    await page.locator("#glossary-search").fill("autenticacao");
    assert.ok(await page.locator("#glossary-list .glossary-item:visible").count() >= 2, "pesquisa deve ignorar acentos e localizar significados");
    await page.locator("#glossary-search").fill("termo inexistente");
    assert.equal(await page.locator("#glossary-empty").isVisible(), true, "pesquisa sem resultados deve exibir orientação");
    await page.locator("#glossary-clear").click();
    assert.equal(await page.locator("#glossary-list .glossary-item:visible").count(), 41, "limpar pesquisa deve restaurar todos os termos");
    log("glossário reúne 41 termos, exemplos e pesquisa por nome ou significado sem diferenciar acentos");

    await openTopic(page, "Fundamentos", "JSON");
    await page.locator("#jsonIn").fill("{invalido}");
    assert.match(await page.locator("#jsonOut").innerText(), /JSON inválido/i);
    await page.locator("#jsonIn").fill('{"nome":"Julio","periodo":2}');
    assert.match(await page.locator("#jsonOut").innerText(), /JSON válido/i);
    log("o validador de JSON identifica conteúdo válido e inválido");

    await openTopic(page, "Fundamentos", "Laboratório");
    await page.locator("#send").click();
    assert.match(await page.locator("#st").innerText(), /200 OK/);
    await page.locator("#met").selectOption("POST");
    await page.locator("#url").fill("/alunos");
    await page.locator("#body").fill('{"nome":"Beatriz","curso":"ADS"}');
    await page.locator("#send").click();
    assert.match(await page.locator("#st").innerText(), /201 Created/);
    await page.locator("#met").selectOption("GET");
    await page.locator("#url").fill("/alunos/3");
    await page.locator("#send").click();
    assert.match(await page.locator("#res").innerText(), /Beatriz/);
    await page.locator("#met").selectOption("PUT");
    await page.locator("#body").fill('{"nome":"Beatriz Souza","curso":"ADS"}');
    await page.locator("#send").click();
    assert.match(await page.locator("#res").innerText(), /Beatriz Souza/);
    assert.doesNotMatch(await page.locator("#res").innerText(), /Beatriz Silva/);
    await page.locator("#met").selectOption("PATCH");
    await page.locator("#body").fill('{"nome":"Beatriz Silva"}');
    await page.locator("#send").click();
    assert.match(await page.locator("#res").innerText(), /Beatriz Silva/);
    await page.locator("#met").selectOption("DELETE");
    await page.locator("#send").click();
    assert.match(await page.locator("#st").innerText(), /200 OK/);
    await page.locator("#met").selectOption("GET");
    await page.locator("#send").click();
    assert.match(await page.locator("#st").innerText(), /404 Not Found/);
    await page.locator("#reset").click();
    assert.match(await page.locator("#st").innerText(), /Dados reiniciados/);
    log("o laboratório executa GET, POST, PATCH, DELETE, 404 e reinicialização");

    await openTopic(page, "React", "Rotas");
    await page.locator("#rpath").fill("/produto/402");
    assert.match(await page.locator("#rres").innerText(), /id = "402"/);
    await page.getByRole("button", { name: "/dashboard/relatorios" }).click();
    assert.match(await page.locator("#rres").innerText(), /Relatorios/);
    log("o simulador de React Router reconhece parâmetros e rotas aninhadas");

    await openTopic(page, "Integração e dados", "Auth");
    await page.locator("#rlsWho").selectOption("Ana");
    assert.match(await page.locator("#rlsOut").innerText(), /Lista de compras/);
    assert.doesNotMatch(await page.locator("#rlsOut").innerText(), /Senha do wi-fi/);
    await page.locator("#rlsWho").selectOption("");
    assert.match(await page.locator("#rlsOut").innerText(), /0 linhas/);
    log("o simulador de RLS separa dados por usuário e estado anônimo");

    await openTopic(page, "Qualidade e boas práticas", "TypeScript no React");
    assert.equal(await page.locator("#s12").isVisible(), true);
    for (const term of ["interface", "useState", "unknown", "ChangeEvent"]) {
      assert.ok((await page.locator("#s12").innerText()).includes(term), "módulo TypeScript sem o conceito: " + term);
    }
    await openTopic(page, "Qualidade e boas práticas", "Estado compartilhado");
    assert.equal(await page.locator("#s13").isVisible(), true);
    for (const term of ["Context API", "useReducer", "useContext", "hook personalizado"]) {
      assert.ok((await page.locator("#s13").innerText()).toLowerCase().includes(term.toLowerCase()), "módulo de estado sem o conceito: " + term);
    }
    await openTopic(page, "Qualidade e boas práticas", "Testes automatizados");
    assert.equal(await page.locator("#s14").isVisible(), true);
    for (const term of ["Vitest", "Testing Library", "getByRole", "findByRole"]) {
      assert.ok((await page.locator("#s14").innerText()).includes(term), "módulo de testes sem o conceito: " + term);
    }
    await openTopic(page, "Qualidade e boas práticas", "Acessibilidade");
    assert.equal(await page.locator("#s15").isVisible(), true);
    for (const term of ["HTML semântico", "teclado", "aria-live", "contraste"]) {
      assert.ok((await page.locator("#s15").innerText()).toLowerCase().includes(term.toLowerCase()), "módulo de acessibilidade sem o conceito: " + term);
    }
    log("quatro módulos complementares carregam TypeScript, estado compartilhado, testes e acessibilidade");
    await openTopic(page, "Integração e dados", "Auth");
    const authContent = await page.locator("#r2").innerText();
    const normalizedAuthContent = authContent.toLocaleLowerCase("pt-BR");
    for (const concept of ["GoTrue", "Passkeys", "PKCE", "JWT", "MFA", "AAL2", "Custom Access Token Hook"]) {
      assert.ok(normalizedAuthContent.includes(concept.toLocaleLowerCase("pt-BR")), "conteúdo de autenticação sem o tópico: " + concept);
    }
    log("o material de autenticação cobre GoTrue, métodos de login, PKCE, JWT, MFA e hooks de token");

    await openTopic(page, "Integração e dados", "Formulários");
    await page.locator("#fsend").click();
    assert.match(await page.locator("#fres").innerText(), /Corrija os campos/);
    await page.locator("#fnome").fill("Julio");
    await page.locator("#femail").fill("julio@example.com");
    await page.locator("#fsenha").fill("estudo123");
    await page.locator("#fconf").fill("estudo123");
    await page.locator("#fsend").click();
    assert.match(await page.locator("#fres").innerText(), /Válido!/);
    log("o formulário bloqueia dados inválidos e aceita dados válidos");

    await openTopic(page, "Avaliação", "Prova");
    assert.equal(await page.locator("#pobj .q").count(), 6);
    assert.equal(await page.locator("#r4 details").count(), 12);
    await page.locator("#pobj .q").first().getByRole("button", { name: /npm install; npm run dev/ }).click();
    assert.match(await page.locator("#pobj .q").first().innerText(), /Correto/);
    log("a revisão apresenta seis objetivas e seis discursivas com feedback");

    await openTopic(page, "Avaliação", "Quiz");
    assert.match(await page.locator("#quiz").innerText(), /Pergunta 1 de 33/);
    await page.locator("#quiz").getByRole("button", { name: "POST" }).click();
    assert.match(await page.locator("#quiz").innerText(), /Correto/);
    await page.locator("#quiz").getByRole("button", { name: "Próxima" }).click();
    assert.match(await page.locator("#quiz").innerText(), /Pergunta 2 de 33/);
    for (let i = 0; i < 31; i++) {
      await page.locator("#quiz .o").first().click();
      await page.locator("#quiz .btn").click();
    }
    assert.match(await page.locator("#quiz").innerText(), /Pergunta 33 de 33/);
    assert.match(await page.locator("#quiz").innerText(), /Custom Access Token Hook/);
    await page.locator("#quiz .o").first().click();
    await page.locator("#quiz .btn").click();
    assert.match(await page.locator("#quiz").innerText(), /Você acertou .* de 33/);
    log("o quiz percorre e corrige as 33 perguntas, incluindo os tópicos avançados de autenticação");

    await openTopic(page, "Avaliação", "Avaliação avançada");
    assert.equal(await page.locator("#advanced-assessment").getAttribute("data-ready"), "true");
    assert.equal(await page.locator("#advanced-total").innerText(), "12");
    assert.equal(await page.locator("#advanced-category option").count(), 7);
    assert.match(await page.locator("#advanced-available").innerText(), /12 questões disponíveis/);
    await page.locator("#advanced-category").selectOption("React e Hooks");
    assert.match(await page.locator("#advanced-available").innerText(), /2 questões disponíveis/);
    assert.equal(await page.locator("#advanced-amount option").count(), 1, "quantidade deve respeitar o total disponível na categoria");
    await page.locator("#advanced-start").click();
    assert.equal(await page.locator("#advanced-stage").isVisible(), true);
    assert.equal(await page.locator(".advanced-question-card").count(), 1);
    assert.equal(await page.locator(".advanced-option").count(), 4);
    const advancedQuestion = await page.locator(".advanced-question-prompt").innerText();
    assert.ok(advancedQuestion.length > 180, "enunciado avançado deve apresentar contexto extenso");
    await page.locator(".advanced-option").first().click();
    assert.equal(await page.locator(".advanced-option-feedback").count(), 4, "todas as alternativas devem receber justificativa");
    assert.equal(await page.locator("#advanced-next").isVisible(), true);
    await page.locator("#advanced-next").click();
    assert.match(await page.locator("#advanced-progress").innerText(), /Questão 2 de 2/);
    await page.locator(".advanced-option").first().click();
    await page.locator("#advanced-next").click();
    assert.equal(await page.locator("#advanced-result").isVisible(), true);
    assert.match(await page.locator("#advanced-score").innerText(), /2 de 2|1 de 2|0 de 2/);
    const advancedLocalData = await page.evaluate(() => JSON.parse(localStorage.getItem("n3elemar-advanced-assessments-v1") || "null"));
    assert.equal(advancedLocalData.attempts, 1, "histórico deve ser salvo localmente ao concluir");
    assert.equal(typeof advancedLocalData.best, "number");
    await page.locator("#advanced-review-toggle").click();
    assert.equal(await page.locator("#advanced-review").isVisible(), true);
    log("avaliação avançada filtra por categoria, corrige respostas, calcula resultado e salva histórico local");
    await page.locator("#advanced-restart").click();
    await page.locator("#back-categories").click();
    assert.equal(await page.locator("#quiz").count(), 1, "quiz original deve continuar presente");

    const progressPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    progressPage.on("pageerror", error => errors.push(error.message));
    await progressPage.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
    assert.equal(await progressPage.locator("#performance-panel").count(), 1);
    assert.equal(await progressPage.locator("#performance-panel").evaluate(el => el.tagName), "DIV");
    assert.equal(await progressPage.locator("#performance-panel").isVisible(), true, "painel deve estar visível apesar das regras globais de seção");
    assert.equal(await progressPage.locator("#performance-panel").evaluate(el => el.nextElementSibling.matches(".projects-section")), true, "painel deve ficar antes de Outros projetos");
    assert.equal(await progressPage.locator("[data-progress-percent]").innerText(), "0%");
    const studyTopics = [
      ["Fundamentos", "O que é"], ["Fundamentos", "Requisição"],
      ["Fundamentos", "JSON"], ["Fundamentos", "Laboratório"],
      ["React", "React"], ["React", "Rotas"],
      ["Integração e dados", "Auth"], ["Integração e dados", "Formulários"],
      ["Avaliação", "Prova"], ["Avaliação", "Quiz"],
      ["Ferramentas de aprendizagem", "Glossário"],
      ["Qualidade e boas práticas", "TypeScript no React"],
      ["Qualidade e boas práticas", "Estado compartilhado"],
      ["Qualidade e boas práticas", "Testes automatizados"],
      ["Qualidade e boas práticas", "Acessibilidade"],
    ];
    for (let i = 0; i < studyTopics.length; i++) {
      await openTopic(progressPage, studyTopics[i][0], studyTopics[i][1]);
      await progressPage.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await progressPage.waitForFunction(index => {
        const state = JSON.parse(localStorage.getItem("n3elemar-study-progress-v1") || "{}");
        return Array.isArray(state.reading) && state.reading.includes(index);
      }, i);
    }
    await openTopic(progressPage, "Fundamentos", "JSON");
    await progressPage.locator("#jsonIn").fill('{"nome":"Teste"}');
    await openTopic(progressPage, "Fundamentos", "Laboratório");
    await progressPage.locator("#send").click();
    await openTopic(progressPage, "React", "Rotas");
    await progressPage.locator("#rpath").fill("/produto/123");
    await openTopic(progressPage, "Integração e dados", "Auth");
    await progressPage.locator("#rlsWho").selectOption("Ana");
    await openTopic(progressPage, "Integração e dados", "Formulários");
    await progressPage.locator("#fnome").fill("Julio");
    await progressPage.locator("#femail").fill("julio@example.com");
    await progressPage.locator("#fsenha").fill("estudo123");
    await progressPage.locator("#fconf").fill("estudo123");
    await progressPage.locator("#fsend").click();
    await openTopic(progressPage, "Avaliação", "Prova");
    for (const question of await progressPage.locator("#pobj .q").all()) {
      await question.locator(".o").first().click();
    }
    for (const detail of await progressPage.locator("#r4 details").all()) {
      await detail.locator("summary").click();
    }
    await openTopic(progressPage, "Avaliação", "Quiz");
    for (let i = 0; i < 33; i++) {
      await progressPage.locator("#quiz .o").first().click();
      if (i < 32) await progressPage.locator("#quiz .btn").click();
    }
    assert.equal(await progressPage.locator("[data-reading-count]").innerText(), "15 de 15");
    assert.equal(await progressPage.locator("[data-activities-count]").innerText(), "5 de 5");
    assert.equal(await progressPage.locator("[data-quiz-count]").innerText(), "33 de 33");
    assert.equal(await progressPage.locator("[data-objective-count]").innerText(), "6 de 6");
    assert.equal(await progressPage.locator("[data-discursive-count]").innerText(), "12 de 12");
    assert.equal(await progressPage.locator("[data-progress-percent]").innerText(), "100%", "progresso deve chegar a 100% independentemente dos acertos");
    await progressPage.reload({ waitUntil: "networkidle" });
    assert.equal(await progressPage.locator("[data-progress-percent]").innerText(), "100%", "progresso deve persistir após recarregar");
    progressPage.once("dialog", dialog => dialog.accept());
    await progressPage.locator("[data-progress-reset]").click();
    assert.equal(await progressPage.locator("[data-progress-percent]").innerText(), "0%", "reiniciar deve limpar o progresso");
    await progressPage.close();
    log("painel de desempenho registra leitura, atividades e questões, persiste localmente e permite reiniciar");

    for (const viewport of [
      { width: 360, height: 800, label: "celular pequeno" },
      { width: 390, height: 844, label: "celular" },
      { width: 768, height: 1024, label: "tablet" },
      { width: 1365, height: 900, label: "desktop" },
    ]) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
      }));
      assert.ok(
        dimensions.document <= dimensions.viewport + 1,
        "overflow horizontal em " + viewport.label + ": " + JSON.stringify(dimensions)
      );
    }
    log("layout sem rolagem horizontal indevida em celular, tablet e desktop");

    const hashPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    hashPage.on("pageerror", error => errors.push(error.message));
    await hashPage.goto("http://127.0.0.1:4173/#t2", { waitUntil: "networkidle" });
    assert.equal(await hashPage.locator("#s2").evaluate(el => el.classList.contains("on")), true);
    await hashPage.close();
    log("o acesso direto por hash abre a seção correta em uma nova sessão");

    const updatePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    updatePage.on("pageerror", error => errors.push(error.message));
    await updatePage.route("**/version.json*", route => route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ version: "nova-versao-de-teste", build: 999 })
    }));
    await updatePage.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
    const detectedUpdateButton = updatePage.locator("#site-update-button");
    assert.equal(await detectedUpdateButton.isDisabled(), true, "botão de atualização deve iniciar inativo");
    assert.equal(await updatePage.locator("#site-update-label").innerText(), "Site atualizado");
    await updatePage.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await updatePage.waitForFunction(() => {
      const button = document.getElementById("site-update-button");
      return button && !button.disabled && button.classList.contains("is-available");
    });
    assert.equal(await updatePage.locator("#site-update-label").innerText(), "ATUALIZAR");
    assert.match(await detectedUpdateButton.getAttribute("aria-label"), /Nova versão disponível/i);
    await detectedUpdateButton.click();
    await updatePage.waitForURL(url => url.searchParams.has("atualizacao"), { timeout: 6000 });
    assert.ok(new URL(updatePage.url()).searchParams.has("atualizacao"), "clicar em atualizar deve recarregar a página com cache-buster");
    log("botão de atualização detecta nova versão, ativa e recarrega o portal");
    await updatePage.close();

    assert.deepEqual(errors, [], "erros JavaScript no navegador: " + errors.join("; "));
    log("nenhum erro JavaScript não tratado durante os testes");

    process.stdout.write("\nTodos os testes funcionais passaram.\n");
  } catch (error) {
    process.stderr.write("\nFALHA NOS TESTES: " + (error.stack || error.message) + "\n");
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    server.close();
  }
})();
