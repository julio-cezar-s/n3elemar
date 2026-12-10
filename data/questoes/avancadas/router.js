/* Banco avançado: React Router e navegação. */
window.N3_ADVANCED_QUESTIONS = (window.N3_ADVANCED_QUESTIONS || []).concat([
{
 id:"router-001",topic:"React Router",difficulty:"Avançado",
 prompt:"Uma aplicação define uma rota pai /painel com um componente Layout que contém cabeçalho, menu lateral e um espaço destinado ao conteúdo interno. As rotas filhas são /painel/usuarios e /painel/relatorios. Ao acessar /painel/relatorios, o layout aparece, mas o componente Relatorios não é renderizado. A configuração das rotas está aninhada corretamente. Qual verificação deve ser feita primeiro?",
 options:[
  {text:"Verificar se o componente Layout renderiza <Outlet /> exatamente no ponto em que o conteúdo da rota filha deve aparecer.",feedback:"Correta. Em rotas aninhadas, Outlet é o ponto de renderização da rota filha correspondente. Sem ele, o layout pode aparecer sem o conteúdo interno."},
  {text:"Substituir BrowserRouter por HashRouter, pois Outlet só funciona quando o fragmento # da URL identifica a rota filha.",feedback:"Incorreta. Outlet funciona com os roteadores compatíveis com a configuração declarativa, independentemente de a estratégia de URL ser history ou hash."},
  {text:"Adicionar useNavigate dentro de Relatorios, pois esse hook é responsável por montar o componente filho dentro do layout pai.",feedback:"Incorreta. useNavigate permite navegação programática; não define o local em que uma rota filha é renderizada."},
  {text:"Adicionar um Link para /painel/relatorios dentro do Layout, pois a existência do link determina a renderização da rota filha.",feedback:"Incorreta. Link cria navegação. A renderização da rota filha dentro do layout depende do Outlet, não da existência de um link."}
 ],
 answer:0,
 explanation:"A rota pai mantém o layout compartilhado. Outlet funciona como um espaço reservado para a rota filha ativa. Link e useNavigate mudam a navegação, mas não substituem esse ponto de composição."
},
{
 id:"router-002",topic:"React Router",difficulty:"Avançado",
 prompt:"Uma tela de detalhes usa a rota /pedidos/:pedidoId e obtém pedidoId por useParams(). A aplicação também permite filtrar a lista por status usando ?status=aberto. Um desenvolvedor tenta ler status com useParams() e recebe undefined. Qual abordagem distingue corretamente os dois tipos de informação da URL?",
 options:[
  {text:"Ler pedidoId com useSearchParams e status com useParams, pois parâmetros de rota são sempre opcionais e parâmetros de consulta são obrigatórios.",feedback:"Incorreta. A distinção está invertida. useParams lê segmentos nomeados da rota; useSearchParams lê a query string."},
  {text:"Ler pedidoId com useParams e status com useSearchParams; atualizar o filtro pela API de search params preserva a distinção entre caminho do recurso e estado de consulta.",feedback:"Correta. /pedidos/:pedidoId contém um parâmetro de rota. ?status=aberto é um parâmetro de consulta, acessado por useSearchParams."},
  {text:"Ler ambos com useLocation().pathname, dividindo a string por barras, pois a query string também faz parte do pathname.",feedback:"Incorreta. pathname não inclui a query string. useLocation pode fornecer search separadamente, mas dividir pathname manualmente é frágil e perde a semântica dos hooks específicos."},
  {text:"Ler status com useNavigate e pedidoId com useLocation, pois useNavigate devolve os parâmetros que foram enviados pela navegação anterior.",feedback:"Incorreta. useNavigate retorna uma função para navegar. Não é um leitor de parâmetros nem substitui useParams ou useSearchParams."}
 ],
 answer:1,
 explanation:"Parâmetros de rota identificam segmentos do caminho e são lidos por useParams. Parâmetros de consulta ficam após ? e são lidos/atualizados com useSearchParams. A query string costuma representar filtros, ordenação ou paginação."
}
]);