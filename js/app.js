const $=s=>document.querySelector(s);
const TABS=["O que é","Requisição","JSON","Laboratório","React","Rotas","Auth","Formulários","Prova","Quiz","Glossário","Avaliação avançada","TypeScript no React","Estado compartilhado","Testes automatizados","Acessibilidade"];
const TAB_DESCRIPTIONS=[
  "Entenda o que é uma API e para que ela serve.",
  "Métodos HTTP, requisições, respostas e status.",
  "Aprenda a ler, montar e validar dados JSON.",
  "Pratique enviando requisições em um laboratório.",
  "Componentes, JSX, hooks e consumo de APIs.",
  "Navegação, parâmetros e rotas protegidas.",
  "Login, sessão e segurança com Supabase.",
  "Validação de formulários com React Hook Form e Zod.",
  "Revise as questões da avaliação.",
  "Teste seus conhecimentos com perguntas interativas.",
  "Consulte definições e exemplos de termos técnicos da matéria.",
  "Resolva questões extensas e tecnicamente exigentes, com correção comentada.",
  "Tipagem de props, eventos, estados e respostas de API com TypeScript.",
  "Compartilhe estado com Context API, useReducer e hooks personalizados.",
  "Teste componentes por comportamento com Vitest e Testing Library.",
  "Construa interfaces semânticas, navegáveis por teclado e acessíveis."
];
const TAB_GROUPS=[
  {title:"Fundamentos",subtitle:"Comece pelos conceitos essenciais",description:"Aprenda a base das APIs, HTTP, JSON e pratique requisições.",items:[0,1,2,3]},
  {title:"React",subtitle:"Componentes e navegação",description:"Estude React, hooks, consumo de APIs e React Router.",items:[4,5]},
  {title:"Integração e dados",subtitle:"Autenticação e formulários",description:"Veja autenticação com Supabase e validação de formulários.",items:[6,7]},
  {title:"Avaliação",subtitle:"Prepare-se para a prova",description:"Revise as questões e teste o que aprendeu no quiz.",items:[8,9,11]},
  {title:"Ferramentas de aprendizagem",subtitle:"Consulte conceitos rapidamente",description:"Pesquise termos técnicos, definições e exemplos práticos.",items:[10]},
  {title:"Qualidade e boas práticas",subtitle:"Amplie sua formação em front-end",description:"Estude TypeScript, arquitetura de estado, testes e acessibilidade — assuntos complementares à prova enviada.",items:[12,13,14,15]}
];
const home=$("#home-screen");
const studyNav=$("#study-nav");
function createGitHubRatingCallout(){
  const wrapper=document.createElement("div");
  wrapper.className="github-rating-menu";

  const link=document.createElement("a");
  link.className="github-rating-menu-link";
  link.href="https://github.com/julio-cezar-s/n3elemar";
  link.target="_blank";
  link.rel="noopener noreferrer";
  link.setAttribute("aria-label","Avalie o N3ELEMAR no GitHub. Abra o repositório para deixar uma estrela.");

  const icon=document.createElement("span");
  icon.className="github-rating-menu-icon";
  icon.setAttribute("aria-hidden","true");
  icon.textContent="★";

  const copy=document.createElement("span");
  copy.className="github-rating-menu-copy";
  const title=document.createElement("strong");
  title.textContent="Avalie este projeto no GitHub";
  const description=document.createElement("small");
  description.textContent="Gostou do portal? Deixe sua estrela no repositório.";
  copy.append(title,description);

  const arrow=document.createElement("span");
  arrow.className="github-rating-menu-arrow";
  arrow.setAttribute("aria-hidden","true");
  arrow.textContent="↗";

  link.append(icon,copy,arrow);
  wrapper.appendChild(link);
  return wrapper;
}

function focusHeading(container){
  const heading=container.querySelector("h2");
  if(!heading)return;
  heading.setAttribute("tabindex","-1");
  heading.focus({preventScroll:true});
}
function showHome(){
  document.querySelectorAll("main > section").forEach(s=>s.classList.remove("on"));
  studyNav.hidden=true;
  home.hidden=false;
  home.innerHTML="<div class='home-intro'><span class='home-kicker'>SEU GUIA DE ESTUDOS</span><h2>Escolha uma seção</h2><p>O conteúdo está dividido em seis etapas para facilitar sua revisão.</p></div>";
  const grid=document.createElement("div");grid.className="category-grid";
  TAB_GROUPS.forEach((group,index)=>{
    const card=document.createElement("button");card.type="button";card.className="category-card";
    card.setAttribute("aria-label",group.title+". "+group.description);
    const top=document.createElement("span");top.className="category-card-top";
    const number=document.createElement("span");number.className="category-number";number.textContent=String(index+1).padStart(2,"0");
    const arrow=document.createElement("span");arrow.className="category-arrow";arrow.textContent="↗";
    top.append(number,arrow);
    const title=document.createElement("strong");title.textContent=group.title;
    const desc=document.createElement("span");desc.className="category-description";desc.textContent=group.description;
    const count=document.createElement("span");count.className="category-count";count.textContent=group.items.length+" assuntos";
    card.append(top,title,desc,count);
    card.onclick=()=>showGroup(index);
    grid.appendChild(card);
  });
  home.appendChild(grid);
  home.appendChild(createGitHubRatingCallout());
  focusHeading(home);
  try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
  window.scrollTo(0,0);
}
function showGroup(index){
  const group=TAB_GROUPS[index];
  home.hidden=false;
  home.innerHTML="<div class='home-intro'><button class='ghost' id='back-home' type='button'>← Todas as seções</button><span class='home-kicker'>ETAPA "+String(index+1).padStart(2,"0")+"</span><h2>"+group.title+"</h2><p>"+group.subtitle+". Escolha um assunto para estudar.</p></div>";
  $("#back-home").onclick=showHome;
  const grid=document.createElement("div");grid.className="topic-grid";
  group.items.forEach(i=>{
    const card=document.createElement("button");card.type="button";card.className="topic-card";
    const num=document.createElement("span");num.className="topic-number";num.textContent=String(i+1).padStart(2,"0");
    const copy=document.createElement("span");copy.className="topic-copy";
    const title=document.createElement("strong");title.textContent=TABS[i];
    const desc=document.createElement("small");desc.textContent=TAB_DESCRIPTIONS[i];
    copy.append(title,desc);
    const arrow=document.createElement("span");arrow.className="category-arrow";arrow.textContent="›";
    card.append(num,copy,arrow);card.onclick=()=>go(i);
    grid.appendChild(card);
  });
  home.appendChild(grid);
  home.appendChild(createGitHubRatingCallout());
  focusHeading(home);
  try{history.replaceState(null,"",location.pathname+location.search+"#grupo"+index)}catch(e){}
  window.scrollTo(0,0);
}
function go(i){
  home.hidden=true;
  studyNav.hidden=false;
  document.querySelectorAll("main > section").forEach((s,k)=>s.classList.toggle("on",k===i));
  focusHeading(document.querySelectorAll("main > section")[i]);
  try{location.hash="t"+i}catch(e){}
  window.scrollTo(0,0);
}
$("#back-categories").onclick=showHome;
