/* Banco avançado: React Hook Form, Zod e integridade de dados. */
window.N3_ADVANCED_QUESTIONS = (window.N3_ADVANCED_QUESTIONS || []).concat([
{
 id:"forms-001",topic:"Formulários e validação",difficulty:"Avançado",
 prompt:"Um formulário de cadastro usa React Hook Form com zodResolver. O schema converte uma idade recebida como texto para número e valida que ela seja maior ou igual a 18. O front-end exibe a mensagem correta, mas uma chamada direta à API consegue gravar idade inválida. A equipe propõe remover o Zod e confiar apenas em uma constraint do banco. Qual arquitetura oferece a separação de responsabilidades mais adequada?",
 options:[
  {text:"Manter Zod no cliente para feedback e validação de entrada, e impor no servidor/banco as regras de integridade que precisam valer para qualquer origem de requisição.",feedback:"Correta. A validação no cliente melhora a experiência, mas pode ser contornada. A integridade precisa ser garantida na fronteira confiável, no servidor e/ou no banco."},
  {text:"Manter somente Zod no navegador, pois o resolver é executado antes do envio e o usuário não consegue chamar a API sem passar pelo formulário React.",feedback:"Incorreta. APIs podem ser chamadas diretamente por scripts, ferramentas ou outros clientes. O navegador não é uma fronteira confiável."},
  {text:"Manter somente a constraint no banco e remover toda validação do cliente, pois mensagens de erro e conversão de tipos devem ser responsabilidade exclusiva do PostgreSQL.",feedback:"Incorreta. O banco deve garantir integridade, mas validações no cliente continuam úteis para orientar o usuário e reduzir requisições inválidas."},
  {text:"Armazenar o resultado do Zod no localStorage e enviar esse resultado junto da requisição como prova de que o formulário foi validado.",feedback:"Incorreta. Um resultado salvo no cliente pode ser alterado e não comprova que a entrada passou por validação confiável."}
 ],
 answer:0,
 explanation:"A validação tem camadas complementares. Zod e React Hook Form fornecem feedback imediato e tipagem/transformação no cliente. Regras de integridade que não podem ser violadas precisam ser verificadas no servidor e/ou banco, pois o cliente é controlável pelo usuário."
},
{
 id:"forms-002",topic:"Formulários e validação",difficulty:"Avançado",
 prompt:"Um formulário verifica no front-end se o e-mail já existe antes de permitir o cadastro. Dois usuários enviam o mesmo endereço quase simultaneamente. As duas consultas de verificação retornam que o e-mail está livre, e ambas as operações tentam inserir o registro. A equipe quer garantir que não haja duplicidade mesmo sob concorrência. Qual solução resolve a condição de corrida de maneira robusta?",
 options:[
  {text:"Executar a consulta de disponibilidade duas vezes no navegador, com um intervalo curto, para reduzir a probabilidade de as requisições coincidirem.",feedback:"Incorreta. Consultas repetidas não tornam a verificação atômica. Duas requisições ainda podem observar o mesmo estado antes de qualquer inserção."},
  {text:"Criar uma constraint UNIQUE no banco para o e-mail e tratar a violação no cliente/servidor, mantendo a consulta prévia apenas como melhoria de experiência.",feedback:"Correta. A constraint UNIQUE é aplicada pelo banco de forma concorrente e atômica. A consulta prévia pode informar antecipadamente, mas não substitui a garantia de integridade."},
  {text:"Desabilitar o botão de envio no navegador após a primeira consulta, pois isso bloqueia também requisições simultâneas vindas de outros dispositivos.",feedback:"Incorreta. O estado do botão vale apenas naquela interface e sessão. Não coordena outros clientes ou requisições concorrentes."},
  {text:"Usar refine() no Zod com uma consulta assíncrona, pois a validação do schema bloqueia automaticamente inserções concorrentes no banco.",feedback:"Incorreta. refine() pode consultar disponibilidade, mas a verificação e a inserção continuam sendo operações separadas. A condição de corrida permanece sem uma restrição no banco."}
 ],
 answer:1,
 explanation:"A verificação prévia sofre de uma condição de corrida: duas operações podem ler 'disponível' antes de qualquer gravação. UNIQUE protege a integridade no próprio banco. O aplicativo deve capturar a violação e apresentar uma mensagem clara."
}
]);