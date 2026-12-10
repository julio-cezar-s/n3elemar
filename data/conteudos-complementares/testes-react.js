window.N3ELEMAR_COMPLEMENTARY = window.N3ELEMAR_COMPLEMENTARY || [];
window.N3ELEMAR_COMPLEMENTARY.push({
  id:"s14",
  title:"Testes automatizados com Vitest e Testing Library",
  description:"Verifique o comportamento da interface sem depender de serviços pagos.",
  html:`
    <div class="complementary-module">
      <h3>1. Por que testar componentes?</h3>
      <p>Testes automatizados ajudam a detectar regressões quando um componente muda. O foco recomendado é verificar o comportamento percebido pela pessoa usuária, em vez de depender de detalhes internos de implementação.</p>
      <div class="complementary-note"><strong>Ferramentas:</strong> Vitest executa os testes; React Testing Library ajuda a renderizar componentes e consultar a interface; <code>@testing-library/user-event</code> simula interações de forma próxima ao uso real.</div>
      <h4>2. Pirâmide de testes</h4>
      <ul><li><strong>Unitário:</strong> testa uma função isolada, como um formatador.</li><li><strong>Componente:</strong> testa a interface e suas interações.</li><li><strong>Integração:</strong> verifica se partes do sistema trabalham corretamente em conjunto.</li><li><strong>End-to-end:</strong> percorre fluxos completos em um navegador real ou automatizado.</li></ul>
      <h4>3. Exemplo de teste por comportamento</h4>
      <pre>import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import BotaoContador from "./BotaoContador";

test("incrementa o contador ao clicar", async () => {
  const usuario = userEvent.setup();
  render(&lt;BotaoContador /&gt;);

  const botao = screen.getByRole("button", { name: /incrementar/i });
  await usuario.click(botao);

  expect(screen.getByText("Total: 1")).toBeInTheDocument();
});</pre>
      <p><code>getByRole</code> procura pelo papel acessível e nome do elemento. Isso também incentiva interfaces com semântica adequada.</p>
      <h4>4. Consultas síncronas e assíncronas</h4>
      <table><tr><th>Consulta</th><th>Comportamento</th></tr>
      <tr><td>getBy...</td><td>Encontra imediatamente ou falha.</td></tr>
      <tr><td>queryBy...</td><td>Retorna null quando não encontra; útil para verificar ausência.</td></tr>
      <tr><td>findBy...</td><td>Aguarda o elemento aparecer, retornando uma Promise.</td></tr></table>
      <pre>expect(screen.queryByText("Carregando")).not.toBeInTheDocument();

const resultado = await screen.findByRole("heading", {
  name: /resultado carregado/i
});
expect(resultado).toBeInTheDocument();</pre>
      <h4>5. AAA e isolamento</h4>
      <ol><li><strong>Arrange:</strong> prepare o cenário e renderize o componente.</li><li><strong>Act:</strong> execute a ação do usuário.</li><li><strong>Assert:</strong> confira o resultado visível.</li></ol>
      <p>Mock é uma substituição controlada de uma dependência externa. Use-o para simular respostas de rede e erros sem chamar serviços reais. Restaure mocks entre testes para evitar que um cenário contamine outro.</p>
      <h4>6. O que evitar</h4>
      <ul><li>Testar classes CSS internas quando o objetivo é validar uma ação do usuário.</li><li>Usar seletores frágeis baseados na posição do elemento.</li><li>Depender de uma API real em cada execução de teste.</li><li>Compartilhar estado mutável entre testes sem limpeza.</li></ul>
      <p class="complementary-note">Vitest e Testing Library são ferramentas gratuitas e de código aberto. O portal apenas ensina os conceitos; não instala pacotes no dispositivo nem executa código externo.</p>
    </div>`
});
