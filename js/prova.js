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
