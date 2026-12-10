window.N3ELEMAR_COMPLEMENTARY = window.N3ELEMAR_COMPLEMENTARY || [];
window.N3ELEMAR_COMPLEMENTARY.push({
  id:"s13",
  title:"Estado compartilhado: Context API e useReducer",
  description:"Organize dados compartilhados sem encadear props por muitos níveis.",
  html:`
    <div class="complementary-module">
      <h3>1. Quando o estado precisa ser compartilhado?</h3>
      <p>Quando componentes distantes precisam consultar ou alterar a mesma informação — por exemplo, preferências de interface, idioma ou carrinho — passar props por muitos níveis pode tornar a árvore difícil de manter. Esse encadeamento é chamado de <em>prop drilling</em>.</p>
      <p>Context API permite disponibilizar um valor a componentes descendentes sem repassar manualmente a prop em cada nível. Ela não é um banco global automático: deve ser usada quando o compartilhamento realmente simplifica a arquitetura.</p>
      <h4>2. Criando um contexto</h4>
      <pre>import { createContext, useContext, useState } from "react";

type Tema = "claro" | "escuro";
const TemaContext = createContext&lt;Tema | null&gt;(null);

function TemaProvider({ children }: { children: React.ReactNode }) {
  const [tema] = useState&lt;Tema&gt;("claro");
  return (
    &lt;TemaContext.Provider value={tema}&gt;
      {children}
    &lt;/TemaContext.Provider&gt;
  );
}

function useTema() {
  const valor = useContext(TemaContext);
  if (valor === null) throw new Error("useTema deve estar dentro de TemaProvider");
  return valor;
}</pre>
      <p>O Provider delimita quais componentes recebem o valor. Um hook personalizado pode centralizar a leitura e oferecer uma mensagem clara se for usado fora do Provider.</p>
      <h4>3. useReducer para transições mais organizadas</h4>
      <pre>type EstadoCarrinho = { quantidade: number };
type Acao =
  | { type: "adicionar" }
  | { type: "remover" }
  | { type: "limpar" };

function reducer(estado: EstadoCarrinho, acao: Acao): EstadoCarrinho {
  switch (acao.type) {
    case "adicionar":
      return { quantidade: estado.quantidade + 1 };
    case "remover":
      return { quantidade: Math.max(0, estado.quantidade - 1) };
    case "limpar":
      return { quantidade: 0 };
    default:
      return estado;
  }
}</pre>
      <p><code>useReducer</code> recebe o estado atual e uma ação e devolve o próximo estado. O reducer deve ser puro: não faz requisições, não altera o estado original e não produz efeitos colaterais.</p>
      <h4>4. Escolhendo entre useState, useReducer e Context</h4>
      <table><tr><th>Recurso</th><th>Quando considerar</th></tr>
      <tr><td>useState</td><td>Estado local e transições simples.</td></tr>
      <tr><td>useReducer</td><td>Várias ações relacionadas e regras de transição centralizadas.</td></tr>
      <tr><td>Context</td><td>Disponibilizar um valor para vários níveis descendentes.</td></tr>
      <tr><td>Context + useReducer</td><td>Estado compartilhado com conjunto explícito de ações.</td></tr></table>
      <div class="complementary-note"><strong>Desempenho:</strong> quando o valor do Context muda, consumidores daquele contexto podem renderizar novamente. Divida contextos por responsabilidade e evite colocar todo o estado da aplicação em um único Provider.</div>
      <h4>5. Hooks personalizados</h4>
      <p>Um hook personalizado é uma função cujo nome começa com <code>use</code> e que pode reutilizar lógica baseada em hooks. Ele compartilha lógica, não uma instância de estado automaticamente: cada chamada mantém seu próprio estado, a menos que leia um Context ou outra fonte compartilhada.</p>
      <pre>function useContadorInicial(inicial = 0) {
  const [valor, setValor] = useState(inicial);
  const incrementar = () => setValor(atual => atual + 1);
  return { valor, incrementar };
}</pre>
      <ul><li>Extraia lógica reutilizável, não apenas JSX.</li><li>Chame hooks somente no topo de componentes ou de outros hooks.</li><li>Não use hooks dentro de loops, condições ou funções comuns.</li></ul>
    </div>`
});
