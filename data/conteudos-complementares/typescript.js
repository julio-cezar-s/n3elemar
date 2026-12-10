window.N3ELEMAR_COMPLEMENTARY = window.N3ELEMAR_COMPLEMENTARY || [];
window.N3ELEMAR_COMPLEMENTARY.push({
  id:"s12",
  title:"TypeScript aplicado ao React",
  description:"Tipagem de componentes, props, eventos e dados externos.",
  html:`
    <div class="complementary-module">
      <h3>1. Por que usar TypeScript?</h3>
      <p>TypeScript adiciona tipos estáticos ao JavaScript. O objetivo é detectar incompatibilidades durante o desenvolvimento, melhorar o autocomplete e documentar os contratos entre componentes. Os tipos são removidos na compilação: eles não validam dados recebidos em tempo de execução.</p>
      <div class="complementary-note"><strong>Atenção:</strong> uma anotação como <code>type Usuario = ...</code> não verifica sozinha se o JSON recebido de uma API realmente obedece à estrutura declarada. Dados externos precisam ser tratados como desconhecidos e validados em runtime.</div>
      <h4>2. Tipando props com interface e type</h4>
      <pre>interface Usuario {
  id: number;
  nome: string;
  ativo: boolean;
}

type CartaoUsuarioProps = {
  usuario: Usuario;
  compacto?: boolean;
  aoSelecionar: (id: number) => void;
};

function CartaoUsuario({ usuario, compacto = false, aoSelecionar }: CartaoUsuarioProps) {
  return (
    &lt;button onClick={() => aoSelecionar(usuario.id)}&gt;
      {compacto ? usuario.nome : usuario.nome + (usuario.ativo ? " — ativo" : " — inativo")}
    &lt;/button&gt;
  );
}</pre>
      <p><code>interface</code> e <code>type</code> podem descrever contratos de objetos. A escolha depende do padrão do projeto; <code>type</code> também é útil para uniões e composições mais elaboradas.</p>
      <h4>3. Tipando eventos e estado</h4>
      <pre>import { useState } from "react";
import type { ChangeEvent } from "react";

function Pesquisa() {
  const [termo, setTermo] = useState&lt;string&gt;("");

  function aoDigitar(evento: ChangeEvent&lt;HTMLInputElement&gt;) {
    setTermo(evento.currentTarget.value);
  }

  return &lt;input value={termo} onChange={aoDigitar} /&gt;;
}</pre>
      <p>O tipo do evento informa ao editor qual elemento o disparou e quais propriedades estão disponíveis. Em estados que começam vazios, um tipo genérico pode evitar inferências incorretas.</p>
      <h4>4. Dados de API: unknown é mais seguro que any</h4>
      <pre>type Produto = { id: number; nome: string; preco: number };

async function buscarProduto(): Promise&lt;unknown&gt; {
  const resposta = await fetch("/api/produto/1");
  if (!resposta.ok) throw new Error("Falha ao consultar produto");
  return resposta.json();
}

// Antes de usar o resultado como Produto,
// valide a estrutura recebida em tempo de execução.</pre>
      <ul>
        <li><code>any</code> desativa boa parte das verificações.</li>
        <li><code>unknown</code> exige que o valor seja verificado antes do uso.</li>
        <li>Tipos genéricos, como <code>Promise&lt;Produto&gt;</code>, descrevem o contrato esperado, mas não substituem validação de dados externos.</li>
      </ul>
      <h4>5. União discriminada para estados de tela</h4>
      <pre>type Estado&lt;T&gt; =
  | { status: "carregando" }
  | { status: "erro"; mensagem: string }
  | { status: "sucesso"; dados: T };

function exibir(estado: Estado&lt;string[]&gt;) {
  if (estado.status === "carregando") return "Carregando";
  if (estado.status === "erro") return estado.mensagem;
  return estado.dados.join(", ");
}</pre>
      <p>Uma união discriminada evita combinações incoerentes, como ter simultaneamente erro e dados de sucesso, quando o modelo não permite isso.</p>
      <h4>Checklist</h4>
      <ul><li>Tipar as props na fronteira do componente.</li><li>Preferir <code>unknown</code> a <code>any</code> para dados externos.</li><li>Não confundir verificação estática com validação em tempo de execução.</li><li>Modelar estados mutuamente exclusivos com uniões discriminadas.</li></ul>
    </div>`
});
