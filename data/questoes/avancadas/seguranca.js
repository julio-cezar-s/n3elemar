/* Banco avançado: JWT, PKCE, MFA e passkeys. */
window.N3_ADVANCED_QUESTIONS = (window.N3_ADVANCED_QUESTIONS || []).concat([
{
 id:"security-001",topic:"Segurança e autenticação",difficulty:"Avançado",
 prompt:"Em um fluxo OAuth 2.0 com Authorization Code e PKCE, um aplicativo público gera um valor aleatório code_verifier e envia um code_challenge derivado dele na solicitação de autorização. Depois, recebe um authorization code e o troca por tokens. Um observador consegue interceptar o authorization code, mas não tem acesso ao armazenamento temporário do aplicativo. Qual propriedade o PKCE procura fornecer nesse cenário?",
 options:[
  {text:"Criptografar o authorization code com a chave pública do provedor, tornando impossível que qualquer intermediário veja seu conteúdo.",feedback:"Incorreta. PKCE não tem como objetivo criptografar o authorization code para ocultá-lo de observadores; ele vincula a troca do código ao verifier mantido pelo cliente."},
  {text:"Exigir que a troca do authorization code apresente o code_verifier correspondente ao challenge enviado inicialmente, reduzindo o uso do código interceptado por outro cliente.",feedback:"Correta. O servidor verifica a correspondência entre verifier e challenge. Um interceptor que só obteve o authorization code não consegue concluir a troca sem o verifier."},
  {text:"Substituir a validação de redirect_uri e dispensar state, pois o code_verifier autentica automaticamente a origem do navegador e protege contra todos os ataques de redirecionamento.",feedback:"Incorreta. PKCE complementa outras proteções do fluxo; não elimina a necessidade de validar redirect_uri nem substitui state em todos os cenários."},
  {text:"Transformar o aplicativo público em cliente confidencial, permitindo que ele mantenha um client_secret fixo e compartilhado com segurança no código distribuído.",feedback:"Incorreta. PKCE não cria um segredo confidencial no aplicativo público. O verifier é efêmero e específico para a transação, não um client_secret permanente."}
 ],
 answer:1,
 explanation:"PKCE vincula o authorization code à instância do cliente que iniciou a autorização. O verifier original é apresentado na troca do código e validado contra o challenge. Ele reduz o risco de interceptação e reutilização indevida do código."
},
{
 id:"security-002",topic:"Segurança e autenticação",difficulty:"Avançado",
 prompt:"Uma equipe decodifica o payload de um JWT no front-end e encontra claims como sub, role e exp. Um desenvolvedor conclui que os dados estão secretos porque o token contém três partes separadas por pontos e é assinado. Outro alerta que a aplicação não deve armazenar dados sensíveis nesse payload e que a autorização precisa ser aplicada no servidor/banco. Qual afirmação descreve corretamente o formato e a proteção oferecida por um JWT assinado?",
 options:[
  {text:"O payload é criptografado por padrão; a assinatura serve apenas para permitir que o navegador decodifique as claims sem conhecer uma chave.",feedback:"Incorreta. Um JWT assinado (JWS) normalmente tem payload codificado em Base64URL, não criptografado. Qualquer pessoa que obtenha o token pode decodificar o payload."},
  {text:"A assinatura permite verificar integridade e autenticidade do token, mas não torna o payload secreto; exp informa o prazo de validade e não substitui a autorização de cada operação.",feedback:"Correta. A assinatura protege contra alterações não autorizadas do conteúdo, mas não oculta as claims. A autorização ainda precisa ser aplicada conforme a operação e o recurso."},
  {text:"A presença da claim role concede automaticamente acesso a qualquer tabela que tenha o mesmo nome, independentemente das políticas RLS configuradas.",feedback:"Incorreta. Uma claim não concede acesso automaticamente a tabelas. O banco precisa aplicar permissões e políticas compatíveis com a identidade e o contexto da requisição."},
  {text:"A assinatura garante confidencialidade e impede que o token seja reutilizado antes de exp, mesmo quando ele é copiado por terceiros.",feedback:"Incorreta. Assinatura não é criptografia e não impede replay por si só. Tokens roubados podem ser reutilizados enquanto válidos, salvo controles adicionais."}
 ],
 answer:1,
 explanation:"É essencial separar integridade/autenticidade de confidencialidade. JWT assinado não deve carregar senhas ou segredos. exp limita a validade temporal, mas não substitui revogação, proteção contra roubo de token ou autorização no servidor."
}
]);