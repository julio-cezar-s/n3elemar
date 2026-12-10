/* Banco avançado: APIs, HTTP e JSON. Conteúdo estático, sem chamadas externas. */
window.N3_ADVANCED_QUESTIONS = (window.N3_ADVANCED_QUESTIONS || []).concat([
{
 id:"api-001",topic:"Fundamentos e APIs",difficulty:"Avançado",
 prompt:"Uma aplicação de gestão acadêmica envia uma requisição para substituir integralmente os dados de um recurso identificado por /alunos/42. Por causa de uma falha de rede, o cliente não recebe a resposta e decide repetir a mesma operação com o mesmo corpo. O servidor já havia concluído a primeira gravação. Considerando a semântica HTTP, a possibilidade de repetição segura da operação e a diferença entre substituir um recurso e solicitar a criação de outro, qual análise é a mais precisa?",
 options:[
  {text:"POST para /alunos/42 é a escolha mais adequada, pois POST é idempotente quando o cliente informa um identificador; repetir a chamada garante que o recurso permaneça igual.",feedback:"Incorreta. POST não se torna idempotente apenas porque a URL contém um identificador. A semântica depende do contrato do endpoint; em geral, POST solicita processamento ou criação e pode produzir efeitos adicionais em uma repetição."},
  {text:"PUT para /alunos/42 representa a substituição do estado do recurso e é definido como idempotente; repetir a mesma requisição deve produzir o mesmo efeito pretendido, embora a resposta HTTP possa não ser idêntica.",feedback:"Correta. Idempotência diz respeito ao efeito pretendido no servidor, não à igualdade literal de todas as respostas. PUT é apropriado para substituir a representação do recurso no URI indicado."},
  {text:"PATCH para /alunos/42 é necessariamente idempotente porque altera somente campos enviados; por isso, deve ser preferido sempre que o cliente repetir uma requisição.",feedback:"Incorreta. PATCH não é necessariamente idempotente. Uma operação como incrementar um contador pode produzir efeitos diferentes a cada repetição. A idempotência depende da semântica concreta do patch."},
  {text:"GET para /alunos/42 com o corpo contendo os novos dados é equivalente a PUT, desde que o servidor aceite JSON no corpo da requisição.",feedback:"Incorreta. GET é destinado à recuperação de uma representação e não deve ser usado para solicitar alteração de estado. Um corpo em GET não transforma sua semântica em atualização."}
 ],
 answer:1,
 explanation:"A distinção central é entre método e efeito semântico. PUT substitui a representação do recurso no URI indicado e é idempotente por definição: repetir a mesma operação não deve acumular efeitos adicionais. Isso não significa que cada resposta terá o mesmo status ou corpo."
},
{
 id:"api-002",topic:"Fundamentos e APIs",difficulty:"Avançado",
 prompt:"Um front-end executado em https://portal.exemplo.br faz uma chamada fetch para https://api.exemplo.br/relatorios. A API responde com Access-Control-Allow-Origin: * e a chamada funciona quando não há credenciais. Ao configurar credentials: 'include', o navegador bloqueia a leitura da resposta. O desenvolvedor propõe manter o curinga e acrescentar Access-Control-Allow-Credentials: true. Qual ajuste respeita o modelo de segurança do CORS para esse cenário?",
 options:[
  {text:"Manter Access-Control-Allow-Origin: * e acrescentar Access-Control-Allow-Credentials: true, pois o navegador valida a origem exata somente quando a requisição usa Authorization.",feedback:"Incorreta. O curinga não pode ser combinado com uma resposta CORS que autoriza credenciais. O navegador exige uma origem explícita quando credenciais estão envolvidas."},
  {text:"Retornar Access-Control-Allow-Origin com a origem exata https://portal.exemplo.br e Access-Control-Allow-Credentials: true, além de tratar corretamente o preflight quando aplicável.",feedback:"Correta. Para requisições com credenciais, a resposta deve indicar uma origem explícita, não *. Também é necessário configurar métodos e cabeçalhos permitidos para o preflight quando a requisição não for simples."},
  {text:"Remover CORS da API e configurar mode: 'no-cors' no fetch, pois esse modo libera a leitura da resposta JSON sem exigir cabeçalhos do servidor.",feedback:"Incorreta. no-cors não libera a leitura do corpo como resposta JSON normal; produz uma resposta opaca. CORS precisa ser configurado pelo servidor de destino."},
  {text:"Adicionar Access-Control-Allow-Credentials: true apenas na requisição do navegador, pois o CORS é uma autorização que o cliente concede a si próprio.",feedback:"Incorreta. Os cabeçalhos de autorização CORS relevantes são enviados pelo servidor na resposta. O cliente não pode conceder a si próprio permissão para ler uma resposta bloqueada."}
 ],
 answer:1,
 explanation:"CORS é aplicado pelo navegador com base nos cabeçalhos de resposta da API. Com credenciais, Access-Control-Allow-Origin precisa refletir uma origem específica autorizada, e Access-Control-Allow-Credentials deve ser true. Cookies ainda dependem de atributos e políticas próprias, como SameSite e Secure."
}
]);