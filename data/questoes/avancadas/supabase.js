/* Banco avançado: Supabase, sessão, banco e RLS. */
window.N3_ADVANCED_QUESTIONS = (window.N3_ADVANCED_QUESTIONS || []).concat([
{
 id:"supabase-001",topic:"Supabase e RLS",difficulty:"Avançado",
 prompt:"Uma tabela documentos possui a coluna owner_id. A política de SELECT permite que cada usuário autenticado leia apenas linhas cujo owner_id corresponda a auth.uid(). Uma nova funcionalidade permite inserir documentos. O desenvolvedor copia a expressão da política de SELECT para a política de INSERT usando USING. A inserção, porém, é rejeitada ou a política não se comporta como esperado. Qual configuração corresponde à semântica das políticas RLS?",
 options:[
  {text:"Usar USING para INSERT, pois a cláusula sempre compara o usuário com a linha que será criada, independentemente do comando SQL.",feedback:"Incorreta. USING filtra linhas existentes às quais a política se aplica, como em SELECT, UPDATE e DELETE. Para validar a nova linha de INSERT, usa-se WITH CHECK."},
  {text:"Usar WITH CHECK em INSERT para validar a nova linha, por exemplo owner_id = (select auth.uid()); manter USING nas operações em que seja necessário restringir as linhas existentes.",feedback:"Correta. WITH CHECK avalia se a linha proposta pode ser gravada. A expressão garante que o usuário só insira um documento atribuído à própria identidade."},
  {text:"Desativar RLS durante INSERT e confiar que a chave publishable do projeto impede que outro usuário envie owner_id diferente.",feedback:"Incorreta. A chave publishable não identifica nem autoriza individualmente o usuário. Desativar RLS remove uma camada de proteção e não substitui políticas de autorização."},
  {text:"Usar apenas uma constraint NOT NULL em owner_id, pois a existência de um proprietário impede que um usuário insira dados em nome de outra pessoa.",feedback:"Incorreta. NOT NULL garante apenas que o campo tenha valor. Não garante que esse valor corresponda ao usuário autenticado."}
 ],
 answer:1,
 explanation:"RLS separa a filtragem de linhas existentes da validação da nova linha. Em INSERT, WITH CHECK é a cláusula adequada para verificar os valores que serão gravados. Constraints de integridade e políticas RLS têm funções complementares."
},
{
 id:"supabase-002",topic:"Supabase e RLS",difficulty:"Avançado",
 prompt:"Um usuário altera seu papel de 'aluno' para 'editor' em um campo de metadados editável pelo próprio usuário. Uma política RLS consulta essa informação para liberar operações administrativas. A equipe afirma que o JWT assinado torna o papel confiável porque o cliente não consegue alterar a assinatura. Qual avaliação é tecnicamente correta?",
 options:[
  {text:"A política é segura, pois qualquer claim presente em um JWT assinado é necessariamente definida pelo servidor e não pode ter origem em metadados editáveis.",feedback:"Incorreta. A assinatura protege a integridade do token emitido, mas não torna confiável uma informação cuja origem permite alteração pelo próprio usuário antes da emissão."},
  {text:"A autorização não deve confiar em metadados editáveis pelo usuário; papéis privilegiados devem vir de fonte controlada pelo servidor, como app_metadata ou lógica confiável, e ser validados no banco.",feedback:"Correta. user_metadata pode ser alterado pelo próprio usuário e não deve determinar privilégios. Dados de autorização devem ser controlados por mecanismos confiáveis e reforçados por RLS."},
  {text:"Basta ocultar o campo de papel na interface, pois a ausência do controle visual impede que o usuário altere o valor enviado ao Supabase.",feedback:"Incorreta. O cliente pode ser manipulado e chamadas podem ser feitas diretamente à API. Ocultar controles não é uma fronteira de segurança."},
  {text:"O papel deve ser salvo no localStorage e comparado com o nome do usuário autenticado, pois o armazenamento local é isolado por conta.",feedback:"Incorreta. localStorage é controlado pelo cliente e não é uma fonte confiável para autorização. Um usuário pode modificar seus próprios dados locais."}
 ],
 answer:1,
 explanation:"Assinatura de JWT impede adulteração não detectada do token, mas não corrige a confiança indevida na origem de uma claim. Autorização deve usar dados controlados pelo servidor e ser aplicada no banco, inclusive para chamadas diretas."
}
]);