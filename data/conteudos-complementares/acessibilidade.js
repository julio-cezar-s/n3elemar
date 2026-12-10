window.N3ELEMAR_COMPLEMENTARY = window.N3ELEMAR_COMPLEMENTARY || [];
window.N3ELEMAR_COMPLEMENTARY.push({
  id:"s15",
  title:"Acessibilidade e HTML semântico",
  description:"Interfaces compreensíveis por teclado, leitores de tela e diferentes dispositivos.",
  html:`
    <div class="complementary-module">
      <h3>1. Acessibilidade faz parte da qualidade</h3>
      <p>Uma interface acessível permite que pessoas com diferentes capacidades percebam, compreendam, naveguem e utilizem o conteúdo. Acessibilidade também melhora a experiência em celulares, teclados externos e situações de uso variadas.</p>
      <h4>2. Prefira HTML semântico</h4>
      <table><tr><th>Elemento</th><th>Finalidade</th></tr>
      <tr><td><code>header</code></td><td>Cabeçalho de uma página ou seção.</td></tr>
      <tr><td><code>nav</code></td><td>Conjunto de links de navegação.</td></tr>
      <tr><td><code>main</code></td><td>Conteúdo principal da página.</td></tr>
      <tr><td><code>section</code></td><td>Grupo temático de conteúdo, normalmente com título.</td></tr>
      <tr><td><code>button</code></td><td>Ação executável pelo usuário.</td></tr>
      <tr><td><code>a</code></td><td>Navegação para outro endereço ou local.</td></tr></table>
      <p>Não use uma <code>div</code> clicável no lugar de um botão quando a intenção for executar uma ação. Elementos nativos já oferecem teclado, foco e semântica esperados.</p>
      <h4>3. Formulários acessíveis</h4>
      <pre>&lt;label for="email"&gt;E-mail&lt;/label&gt;
&lt;input
  id="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-erro"
/&gt;
&lt;p id="email-erro"&gt;Informe um e-mail válido.&lt;/p&gt;</pre>
      <p>O <code>label</code> associa o texto ao campo. <code>aria-invalid</code> comunica que o valor não passou na validação; <code>aria-describedby</code> relaciona a mensagem ao controle.</p>
      <h4>4. Teclado, foco e leitores de tela</h4>
      <ul><li>Todos os controles devem ser alcançáveis por teclado.</li><li>O foco visível deve ter contraste suficiente.</li><li>Não remova o contorno de foco sem oferecer uma alternativa clara.</li><li>Use ordem de tabulação coerente com a ordem visual e do documento.</li><li>Mensagens dinâmicas importantes podem usar <code>aria-live="polite"</code>.</li></ul>
      <h4>5. Contraste e movimento</h4>
      <p>Texto e controles precisam se destacar do fundo. Não dependa apenas da cor para comunicar erro ou sucesso: inclua texto, ícone ou outra indicação. Respeite a preferência por movimento reduzido com <code>prefers-reduced-motion</code>.</p>
      <h4>6. Checklist de revisão</h4>
      <ol><li>É possível usar a página sem mouse?</li><li>O foco atual está sempre visível?</li><li>Campos possuem rótulos associados?</li><li>Erros são identificados em texto e associados ao campo?</li><li>Títulos seguem uma hierarquia lógica?</li><li>Contraste e zoom não escondem conteúdo?</li></ol>
      <div class="complementary-note"><strong>Importante:</strong> ARIA complementa o HTML semântico, mas não corrige uma estrutura ruim. Prefira primeiro os elementos nativos e acrescente atributos ARIA quando necessário.</div>
    </div>`
});
