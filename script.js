const $=s=>document.querySelector(s);
const TABS=["O que é","Requisição","JSON","Laboratório","React","Rotas","Auth","Formulários","Prova","Quiz"];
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
  "Teste seus conhecimentos com perguntas interativas."
];
const TAB_GROUPS=[
  {title:"Fundamentos",subtitle:"Comece pelos conceitos essenciais",description:"Aprenda a base das APIs, HTTP, JSON e pratique requisições.",items:[0,1,2,3]},
  {title:"React",subtitle:"Componentes e navegação",description:"Estude React, hooks, consumo de APIs e React Router.",items:[4,5]},
  {title:"Integração e dados",subtitle:"Autenticação e formulários",description:"Veja autenticação com Supabase e validação de formulários.",items:[6,7]},
  {title:"Avaliação",subtitle:"Prepare-se para a prova",description:"Revise as questões e teste o que aprendeu no quiz.",items:[8,9]}
];
const home=$("#home-screen");
const studyNav=$("#study-nav");
function showHome(){
  document.querySelectorAll("main > section").forEach(s=>s.classList.remove("on"));
  studyNav.hidden=true;
  home.hidden=false;
  home.innerHTML="<div class='home-intro'><span class='home-kicker'>SEU GUIA DE ESTUDOS</span><h2>Escolha uma seção</h2><p>O conteúdo está dividido em quatro etapas para facilitar sua revisão.</p></div>";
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
  try{history.replaceState(null,"",location.pathname+location.search+"#grupo"+index)}catch(e){}
  window.scrollTo(0,0);
}
function go(i){
  home.hidden=true;
  studyNav.hidden=false;
  document.querySelectorAll("main > section").forEach((s,k)=>s.classList.toggle("on",k===i));
  try{location.hash="t"+i}catch(e){}
  window.scrollTo(0,0);
}
$("#back-categories").onclick=showHome;
/* restaurante */
const R=[["1. Você faz o pedido","O front-end envia uma requisição: “quero a lista de alunos”."],
["2. O garçom leva à cozinha","A API recebe o pedido, confere se ele é válido e repassa ao servidor."],
["3. A cozinha prepara","O servidor busca no banco de dados e monta o resultado."],
["4. O garçom volta com o prato","A API devolve a resposta em JSON, com um código de status."]];
const rb=$("#resto");
R.forEach((r,i)=>{const b=document.createElement("button");b.className="step";b.setAttribute("aria-pressed","false");b.innerHTML="<div><b>"+r[0]+"</b><span class='t' hidden>"+r[1]+"</span></div>";
b.onclick=()=>{const on=b.getAttribute("aria-pressed")==="true";b.setAttribute("aria-pressed",!on);b.querySelector(".t").hidden=on};rb.appendChild(b)});

/* json */
function chkJson(){const v=$("#jsonIn").value,o=$("#jsonOut");
try{const x=JSON.parse(v);o.className="status g";o.textContent="JSON válido. Chaves: "+(typeof x==="object"&&x?Object.keys(x).join(", ")||"nenhuma":"valor simples")}
catch(e){o.className="status r";o.textContent="JSON inválido: "+e.message}}
$("#jsonIn").oninput=chkJson;chkJson();

/* API simulada */
const SEED=()=>[{id:1,nome:"Marina",curso:"ADS"},{id:2,nome:"Carlos",curso:"ADS"}];
let db=SEED(),nextId=3;
function api(method,url,bodyTxt){
  const m=url.match(/^\/alunos(?:\/(\d+))?\/?$/);
  if(!m)return[404,{erro:"Rota não existe. Tente /alunos ou /alunos/1"}];
  const id=m[1]?+m[1]:null;
  const item=id!=null?db.find(a=>a.id===id):null;
  if(method==="GET")return id==null?[200,db]:item?[200,item]:[404,{erro:"Aluno "+id+" não encontrado"}];
  if(method==="POST"){
    if(id!=null)return[405,{erro:"POST vai em /alunos, sem id"}];
    let b;try{b=JSON.parse(bodyTxt)}catch(e){return[400,{erro:"Corpo não é um JSON válido"}]}
    if(!b||typeof b!=="object"||Array.isArray(b))return[400,{erro:"O corpo deve ser um objeto JSON"}];
    if(typeof b.nome!=="string"||!b.nome.trim())return[400,{erro:"O campo nome é obrigatório e deve ser um texto"}];
    const n={...b,nome:b.nome.trim(),id:nextId++};db.push(n);return[201,n]}
  if(method==="PUT"){
    if(id==null)return[405,{erro:"PUT precisa de id: /alunos/1"}];
    if(!item)return[404,{erro:"Aluno "+id+" não encontrado"}];
    let b;try{b=JSON.parse(bodyTxt)}catch(e){return[400,{erro:"Corpo não é um JSON válido"}]}
    if(!b||typeof b!=="object"||Array.isArray(b))return[400,{erro:"O corpo deve ser um objeto JSON"}];
    const index=db.findIndex(a=>a.id===id);db[index]={...b,id};return[200,db[index]]}
  if(method==="PATCH"){
    if(id==null)return[405,{erro:"PATCH precisa de id: /alunos/1"}];
    if(!item)return[404,{erro:"Aluno "+id+" não encontrado"}];
    let b;try{b=JSON.parse(bodyTxt)}catch(e){return[400,{erro:"Corpo não é um JSON válido"}]}
    if(!b||typeof b!=="object"||Array.isArray(b))return[400,{erro:"O corpo deve ser um objeto JSON"}];
    if(Object.hasOwn(b,"nome")&&(typeof b.nome!=="string"||!b.nome.trim()))return[400,{erro:"Se informado, nome deve ser um texto não vazio"}];
    const index=db.findIndex(a=>a.id===id);
    db[index]={...item,...b,id};
    if(typeof db[index].nome==="string")db[index].nome=db[index].nome.trim();
    return[200,db[index]]}
  if(method==="DELETE"){
    if(id==null)return[405,{erro:"DELETE precisa de id: /alunos/1"}];
    if(!item)return[404,{erro:"Aluno "+id+" não encontrado"}];
    db=db.filter(a=>a.id!==id);return[200,{mensagem:"Aluno "+id+" removido"}]}
}
const NAMES={200:"OK",201:"Created",400:"Bad Request",404:"Not Found",405:"Method Not Allowed"};
function send(){
  const met=$("#met").value,url=$("#url").value.trim();
  const [code,data]=api(met,url,$("#body").value);
  const st=$("#st");st.textContent=met+" "+url+"  →  "+code+" "+NAMES[code];
  st.className="status "+(code<300?"g":"w");
  $("#res").textContent=JSON.stringify(data,null,2);
}
$("#send").onclick=send;
$("#reset").onclick=()=>{db=SEED();nextId=3;$("#st").textContent="Dados reiniciados";$("#st").className="status";$("#res").textContent="Lista voltou ao início."};
[["Listar todos","GET","/alunos"],["Buscar o 1","GET","/alunos/1"],["Criar","POST","/alunos"],["Atualizar o 1","PUT","/alunos/1"],["Apagar o 2","DELETE","/alunos/2"],["Rota errada","GET","/professores"]]
.forEach(p=>{const b=document.createElement("button");b.className="ghost";b.textContent=p[0];b.onclick=()=>{$("#met").value=p[1];$("#url").value=p[2];if(p[1]==="PUT")$("#body").value='{"nome": "Marina Souza", "curso": "ADS"}';send()};$("#presets").appendChild(b)});

/* quiz */
const Q=[
["Qual método HTTP você usa para cadastrar um novo aluno?",["GET","POST","DELETE"],1,"POST cria um recurso novo. GET só busca e DELETE apaga."],
["A API respondeu 404. O que isso significa?",["O servidor quebrou","Você não tem permissão","O recurso não foi encontrado"],2,"404 é “não encontrado”. Erro do servidor seria 500 e falta de permissão seria 401 ou 403."],
["Qual formato as APIs web mais usam para trocar dados?",["JSON","PDF","DOCX"],0,"JSON é texto leve e fácil de ler tanto por pessoas quanto por programas."],
["No React, onde é comum chamar a API quando o componente aparece na tela?",["Dentro do JSX direto","No useEffect","No arquivo CSS"],1,"O useEffect com [] executa após a montagem; em desenvolvimento, o StrictMode pode repetir o ciclo de configuração e limpeza para detectar efeitos inseguros."],
["O que o await faz em await fetch(url)?",["Apaga a resposta","Espera a resposta chegar sem travar a página","Envia o dado duas vezes"],1,"await suspende a continuação daquela função assíncrona até a Promise ser resolvida ou rejeitada; não bloqueia a thread da interface."],
["No React, por que guardamos a resposta da API em useState?",["Para a tela atualizar quando os dados chegarem","Para o JSON ficar mais rápido","Porque o fetch exige"],0,"Quando o estado muda, o React redesenha o componente com os dados novos."],
["O que significa o [] no final do useEffect?",["A lista de alunos","Rodar uma vez, quando o componente aparece","Rodar a cada clique"],1,"[] significa que o efeito não depende de props ou estado; ele roda após a montagem. No StrictMode de desenvolvimento, React pode executar um ciclo extra de setup e cleanup. Não use isso como garantia de execução global única."],
["Para que serve o e.preventDefault() no onSubmit de um formulário?",["Enviar o POST","Validar o JSON","Impedir que a página recarregue"],2,"Sem ele o navegador recarrega a página e você perde o estado do React."],
["Qual componente do React Router é o espaço onde a rota filha aparece dentro do layout?",["Link","Outlet","Routes"],1,"O Outlet é o espaço reservado: a rota filha (como Relatorios) é desenhada ali."],
["Qual hook lê o :id de uma URL como /produto/402?",["useNavigate","useLocation","useParams"],2,"useParams devolve os parâmetros da rota. O valor chega sempre como texto."],
["Onde deve ficar a rota path=\"*\" (página 404)?",["No começo","No final","Dentro de um Link"],1,"Ela captura qualquer URL não mapeada, então por organização fica por último."],
["Por que a chave anônima do Supabase pode ficar no front-end?",["Porque ela é criptografada no navegador","Porque a proteção real vem das políticas RLS no banco","Porque ela nunca expira"],1,"A chave publishable (ou a antiga anon) pode estar no cliente; ela identifica o projeto, mas não é uma senha de administrador. O acesso aos dados deve ser protegido por RLS e permissões adequadas. Nunca exponha secret ou service_role no front-end."],
["Por que usar (select auth.uid()) em vez de auth.uid() direto numa política RLS?",["A função é avaliada uma vez por instrução, em vez de ser recalculada para cada linha","O token fica maior","Para desligar o RLS"],0,"O formato (select auth.uid()) permite ao PostgreSQL tratar o resultado como um initPlan e reutilizá-lo na instrução. Isso pode melhorar o desempenho em políticas avaliadas para muitas linhas; não significa que a função cria ou usa índices automaticamente."],
["Onde gravar papéis (roles) de usuário com segurança?",["raw_user_meta_data","raw_app_meta_data","No localStorage"],1,"raw_user_meta_data pode ser alterado pelo próprio usuário e não deve definir permissões. app_metadata é controlado pelo servidor e pode guardar claims/roles, desde que a aplicação os valide corretamente."],
["Para que serve o zodResolver no useForm?",["Ligar o schema Zod à validação do React Hook Form","Enviar o formulário ao Supabase","Criptografar a senha"],0,"Ele faz o React Hook Form usar as regras do schema e preenche os erros por campo."],
["Qual modo de validação é recomendado para formulário de cadastro?",["onSubmit","onTouched","all"],1,"No material da disciplina, onTouched é recomendado para cadastro: valida ao sair do campo e, depois, a cada alteração. A escolha depende da experiência desejada."],
["Por que o banco também precisa validar (constraints e RLS)?",["Porque o Zod não funciona","Porque alguém pode ignorar o front-end e chamar a API direto","Porque o React é lento"],1,"Zod melhora a experiência no front-end; constraints garantem integridade dos dados e RLS controla quais linhas cada usuário pode acessar ou alterar. São proteções diferentes e complementares."],
["No React, quando useReducer costuma ser uma boa escolha?",["Quando o componente não possui estado","Quando o estado tem transições complexas ou relacionadas, centralizadas em um reducer","Para substituir qualquer chamada de API"],1,"useReducer organiza atualizações por meio de um reducer (estado atual + ação → novo estado) e dispatch. É útil quando várias ações alteram o mesmo estado de forma relacionada; não é obrigatório para todo estado."],
["Qual é a diferença entre useMemo e useCallback?",["useMemo memoriza o resultado de um cálculo; useCallback memoriza a referência de uma função","Os dois sempre memorizam componentes inteiros","useCallback memoriza valores primitivos e useMemo memoriza eventos"],0,"useMemo(() => cálculo, dependências) guarda um valor calculado. useCallback(() => função, dependências) guarda a referência da função. Ambos dependem da lista de dependências e são otimizações, não requisitos de funcionamento."],
["Um componente filho precisa solicitar ao pai que adicione um aluno. Qual padrão React é adequado?",["O filho altera diretamente o estado interno do pai","O filho acessa uma variável global","O pai passa uma função por props e o filho a chama"],2,"O estado deve ser atualizado pelo componente que o possui. O pai passa, por props, uma função como onAdicionar; o filho chama essa função com os dados. Para listas, atualize imutavelmente, por exemplo setAlunos(prev => [...prev, novo])."],
["Em uma rota pai com layout e rotas filhas no React Router, para que serve Outlet?",["Para renderizar o componente correspondente à rota filha no ponto definido pelo layout","Para apagar o histórico do navegador","Para obter o token do Supabase"],0,"O layout pai permanece e <Outlet /> marca onde a rota filha correspondente será renderizada. Uma rota index representa o conteúdo padrão da rota pai, sem segmento adicional na URL."],
["Ao criar um contexto de autenticação com Supabase, qual é uma responsabilidade de onAuthStateChange?",["Criar automaticamente tabelas no banco","Notificar a aplicação sobre mudanças na sessão/estado de autenticação","Aplicar validação Zod aos formulários"],1,"onAuthStateChange permite reagir a eventos de autenticação e atualizar o contexto com a sessão/usuário. Também é importante tratar a sessão inicial, controlar um estado de carregamento e cancelar a inscrição (unsubscribe) quando o provider desmontar."],
["Em um schema Zod, quando refine() é útil?",["Para navegar entre rotas","Para executar uma consulta SQL","Para criar uma regra personalizada, como confirmar que duas senhas são iguais"],2,"refine() adiciona uma validação personalizada ao schema. A opção path pode apontar o erro para um campo específico, como confirmação de senha, facilitando a exibição junto ao campo correto."],
["Se uma validação assíncrona ou regra de negócio detectar um erro que deve aparecer em um campo do React Hook Form, qual função pode registrar esse erro?",["setError","useNavigate","Outlet"],0,"setError('email', { type: 'server', message: 'E-mail já cadastrado' }) registra um erro no formulário para ser mostrado no campo. O erro também deve ser tratado de forma coerente com o resultado do servidor."],
["Por que criar uma restrição UNIQUE no banco para um e-mail que não pode se repetir?",["Porque impede que o usuário edite o próprio perfil","Porque garante a unicidade no banco mesmo se duas requisições simultâneas tentarem inserir o mesmo valor","Porque substitui a autenticação"],1,"A validação no front-end melhora a experiência, mas não impede chamadas diretas nem concorrência. UNIQUE é a garantia de integridade no banco; a aplicação deve tratar a violação e mostrar uma mensagem adequada."],
["Em uma política RLS de INSERT, qual cláusula verifica se a nova linha pode ser gravada?",["USING","ORDER BY","WITH CHECK"],2,"WITH CHECK avalia a linha que será inserida (por exemplo, user_id = (select auth.uid())). Em políticas UPDATE, USING restringe quais linhas existentes podem ser selecionadas/alteradas e WITH CHECK valida o estado novo após a atualização."]
];
let qi=0,pts=0;
function showQ(){
  const box=$("#quiz");
  if(qi>=Q.length){box.innerHTML="<div class='card'><h3>Você acertou "+pts+" de "+Q.length+" ("+Math.round(pts/Q.length*100)+"%)</h3><p>"+(pts>=Math.ceil(Q.length*0.7)?"Muito bem: você atingiu pelo menos 70% neste treino. Agora teste uma API de verdade no seu computador.":"Releia as abas e use o laboratório, depois tente de novo. Meta de estudo sugerida: 70% ou mais.")+"</p><button class='btn' id='again'>Refazer quiz</button></div>";$("#again").onclick=()=>{qi=0;pts=0;showQ()};return}
  const q=Q[qi];
  box.innerHTML="<p class='exp'>Pergunta "+(qi+1)+" de "+Q.length+"</p><div class='q'><b>"+q[0]+"</b></div>";
  const wrap=box.querySelector(".q");
  q[1].forEach((o,k)=>{const b=document.createElement("button");b.className="o";b.textContent=o;
    b.onclick=()=>{wrap.querySelectorAll(".o").forEach((x,j)=>{x.disabled=true;if(j===q[2])x.classList.add("c")});
      if(k===q[2])pts++;else b.classList.add("x");
      const e=document.createElement("p");e.className="exp";e.textContent=(k===q[2]?"Correto. ":"Quase. ")+q[3];wrap.appendChild(e);
      const n=document.createElement("button");n.className="btn";n.textContent=qi<Q.length-1?"Próxima":"Ver resultado";n.onclick=()=>{qi++;showQ()};wrap.appendChild(n)};
    wrap.appendChild(b)});
}
showQ();
/* simulador de rotas */
function matchRoute(p){
  p=p.trim();if(!p.startsWith("/"))p="/"+p;
  p=p.replace(/\/+$/,"")||"/";
  if(p==="/")return"Rota <Home />";
  if(p==="/sobre")return"Rota <Sobre />";
  let m=p.match(/^\/produto\/([^/]+)$/);
  if(m)return"Rota <Produto /> com useParams: id = \""+m[1]+"\"";
  if(p==="/dashboard")return"Layout <DashboardLayout />, com <VisaoGeral /> no Outlet (rota index)";
  if(p==="/dashboard/relatorios")return"Layout <DashboardLayout />, com <Relatorios /> no Outlet";
  return"Nenhuma rota combina, então cai no path=\"*\" e mostra <NotFoundPage />";
}
function rshow(){const r=matchRoute($("#rpath").value);const el=$("#rres");el.textContent=r;el.className="status "+(r.startsWith("Nenhuma")?"w":"g")}
$("#rpath").oninput=rshow;
["/","/sobre","/produto/402","/dashboard","/dashboard/relatorios","/contato"].forEach(p=>{const b=document.createElement("button");b.className="ghost";b.textContent=p;b.onclick=()=>{$("#rpath").value=p;rshow()};$("#rbtns").appendChild(b)});
rshow();

/* simulador de RLS */
const NOTAS=[[1,"Ana","Lista de compras"],[2,"Bruno","Senha do wi-fi"],[3,"Ana","Prova de Frameworks"],[4,"Bruno","Ideia de app"]];
function rls(){
  const w=$("#rlsWho").value;
  $("#rlsHead").textContent=w?"Papel: authenticated (usuário simulado: "+w+")":"Papel: anon (sem Authorization: Bearer)";
  const rows=w?NOTAS.filter(r=>r[1]===w):[];
  $("#rlsOut").textContent="SELECT * FROM notas;\n\nid | user_id | texto\n"+(rows.length?rows.map(r=>r[0]+"  | "+r[1]+"   | "+r[2]).join("\n"):"(0 linhas: a política só libera para authenticated)");
}
$("#rlsWho").onchange=rls;rls();

/* formulário de cadastro */
const FV={nome:v=>v.trim().length<2?"Informe seu nome":"",
  email:v=>/^\S+@\S+\.\S+$/.test(v)?"":"E-mail inválido",
  senha:v=>v.length<8?"Mínimo de 8 caracteres":!/[0-9]/.test(v)?"Inclua um número":"",
  conf:v=>v!==$("#fsenha").value?"As senhas não conferem":""};
let touched={},submitted=false;
function fval(k){const e=FV[k]($("#f"+k).value);const p=$("#e"+k);p.textContent=e;p.className="exp "+(e?"r":"");$("#f"+k).setAttribute("aria-invalid",!!e)}
Object.keys(FV).forEach(k=>{
  $("#f"+k).addEventListener("input",()=>{const m=$("#fmode").value;if(submitted||m==="onChange"||(m==="onTouched"&&touched[k]))fval(k);if(k==="senha"&&(submitted||touched.conf))fval("conf")});
  $("#f"+k).addEventListener("blur",()=>{const m=$("#fmode").value;touched[k]=true;if(submitted||m!=="onSubmit"&&m!=="onChange")fval(k);else if(m==="onChange")fval(k)});
});
$("#fmode").onchange=()=>{touched={};submitted=false;Object.keys(FV).forEach(k=>{$("#e"+k).textContent=""});$("#fres").textContent=""};
$("#fsend").onclick=()=>{submitted=true;let ok=true;Object.keys(FV).forEach(k=>{fval(k);if(FV[k]($("#f"+k).value))ok=false});
  const r=$("#fres");r.className="status "+(ok?"g":"w");r.textContent=ok?"Válido! Agora o app chamaria supabase.auth.signUp(...)":"Corrija os campos marcados antes de enviar."};

/* prova: objetivas */
const PROVA=[
["01","0,5",`Uma equipe precisa iniciar um projeto React com Vite após cloná-lo, sem as dependências instaladas. Qual sequência permite instalar as dependências e iniciar o servidor de desenvolvimento?`,
["npm run build; npm run preview.","npm install; npm run dev.","npm run dev; npm uninstall.","npm run preview; npm install."],1,
"Depois de clonar, a pasta node_modules não existe. O npm install lê o package.json e instala as dependências. Aí o npm run dev sobe o servidor de desenvolvimento do Vite. O build gera a versão de produção, o preview serve esse build e o uninstall remove pacotes."],
["02","0,5",`Um componente Botao recebe a propriedade cor com valor padrão azul e é chamado com <Botao {...config} cor="verde" />, sendo config = { cor: "vermelho" }. Qual cor será recebida?`,
["Azul, pois o valor padrão tem prioridade.","Vermelho, pois o objeto é expandido primeiro.","Nenhuma, pois há duas propriedades com o mesmo nome.","Verde, pois a propriedade explícita posterior sobrescreve a anterior."],3,
"No JSX a ordem importa: a prop que vem depois sobrescreve a anterior. O {...config} entra primeiro (cor vermelho) e o cor=\"verde\" depois substitui. O valor padrão só vale quando a prop não é passada."],
["03","0,5",`Uma aplicação precisa posicionar o cursor em um campo de pesquisa após um clique, sem criar um estado para armazenar o elemento HTML. Qual recurso atende a essa necessidade?`,
["useRef associado ao atributo ref do campo.","useMemo associado ao atributo value.","useReducer associado ao atributo onChange.","useContext associado ao atributo className."],0,
"O useRef guarda uma referência ao elemento do DOM sem causar re-renderização: <input ref={inputRef} /> e, no clique, inputRef.current.focus(). Os outros hooks servem para memorizar valores, organizar estado e compartilhar dados, não para apontar para um elemento."],
["04","0,5",`Um cliente envia uma requisição para cadastrar um produto na coleção /produtos, com representação JSON. Qual combinação corresponde à criação bem-sucedida de um recurso?`,
["GET, cabeçalho Accept e status 404.","PATCH, parâmetro de consulta e status 401.","POST, corpo JSON e status 201.","DELETE, corpo JSON e status 403."],2,
"Criar é POST, com os dados no corpo em JSON, e a resposta de sucesso é 201 (Created). GET lê, PATCH atualiza em parte, DELETE apaga. 404 é não encontrado, 401 é sem autenticação e 403 é proibido."],
["05","0,5",`Uma aplicação React possui uma rota /pedidos/:id. Ao acessar /pedidos/25, qual recurso do React Router permite recuperar o identificador 25 dentro do componente?`,
["useNavigate.","useParams.","Outlet.","Link."],1,
"const { id } = useParams() devolve o valor do :id da URL (aqui, \"25\", sempre como texto). useNavigate redireciona por código, Outlet mostra a rota filha e Link navega por clique."],
["06","0,5",`Em um formulário com React Hook Form, o botão de envio precisa ficar desabilitado enquanto a função assíncrona de cadastro estiver em andamento. Qual propriedade de formState é adequada?`,
["isDirty.","touchedFields.","isValid.","isSubmitting."],3,
"O isSubmitting fica true enquanto a função do handleSubmit (async) está rodando: <button disabled={isSubmitting}>. O isDirty indica que o usuário alterou valores, o touchedFields lista campos que perderam o foco e o isValid diz se os campos passam nas regras, sem indicar envio em andamento."]
];
(function(){
  const box=$("#pobj");
  PROVA.forEach(q=>{
    const c=document.createElement("div");c.className="card q";
    const h=document.createElement("div");
    const b=document.createElement("b");b.textContent="Questão "+q[0]+" ";
    const v=document.createElement("span");v.className="exp";v.textContent="Valor: "+q[1];
    h.append(b,v);c.appendChild(h);
    const p=document.createElement("p");p.textContent=q[2];c.appendChild(p);
    const L="ABCD";
    q[3].forEach((o,k)=>{
      const x=document.createElement("button");x.className="o";x.textContent=L[k]+") "+o;
      x.onclick=()=>{
        if(c.dataset.done)return;c.dataset.done="1";
        c.querySelectorAll(".o").forEach((y,j)=>{y.disabled=true;if(j===q[4])y.classList.add("c")});
        if(k!==q[4])x.classList.add("x");
        const e=document.createElement("p");e.className="exp";
        e.textContent=(k===q[4]?"Correto. ":"Resposta certa: "+L[q[4]]+". ")+q[5];
        c.appendChild(e);
      };
      c.appendChild(x);
    });
    box.appendChild(c);
  });
})();

const initialHash=location.hash||"";
const initialTab=initialHash.match(/^#t(\\d+)$/);
if(initialTab&&Number(initialTab[1])<TABS.length)go(Number(initialTab[1]));
else if(initialHash.startsWith("#grupo"))showGroup(Math.min(3,Math.max(0,Number(initialHash.replace("#grupo",""))||0)));
else showHome();
