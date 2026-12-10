/* Banco avançado: React, estado, efeitos e renderização. */
window.N3_ADVANCED_QUESTIONS = (window.N3_ADVANCED_QUESTIONS || []).concat([
{
 id:"react-001",topic:"React e Hooks",difficulty:"Avançado",
 prompt:"Um componente recebe userId por props e busca os dados desse usuário em um useEffect. Quando o usuário navega rapidamente de /users/10 para /users/11, a requisição de 11 termina primeiro, mas a requisição anterior de 10 termina depois e sobrescreve a tela com dados antigos. O componente também precisa evitar atualizações após a limpeza do efeito. Qual solução é mais adequada?",
 options:[
  {text:"Remover userId do array de dependências e executar o efeito apenas na montagem, pois isso impede que uma resposta antiga seja associada a uma nova rota.",feedback:"Incorreta. O efeito precisa acompanhar userId. Remover a dependência causa uma closure desatualizada e impede a busca correta quando a propriedade muda."},
  {text:"Incluir userId nas dependências e usar AbortController no cleanup para cancelar a requisição anterior; tratar AbortError separadamente de falhas reais.",feedback:"Correta. A dependência mantém o efeito sincronizado com o usuário atual. O cleanup aborta a requisição anterior, evitando que uma resposta obsoleta atualize o estado quando a operação pode ser cancelada."},
  {text:"Envolver setUser em useMemo para memorizar o último resultado e manter o valor mais recente, sem alterar o array de dependências.",feedback:"Incorreta. useMemo memoriza valores calculados durante a renderização; não controla o ciclo de vida de uma requisição nem substitui a limpeza de efeitos."},
  {text:"Usar useCallback para memorizar fetch e manter o efeito com dependências vazias, pois uma função estável garante que a resposta mais recente seja aplicada.",feedback:"Incorreta. Estabilizar a referência de uma função não resolve a concorrência entre requisições nem atualiza automaticamente a dependência userId."}
 ],
 answer:1,
 explanation:"O efeito deve depender de userId e limpar o trabalho iniciado anteriormente. AbortController é uma solução adequada para fetch. Em operações não canceláveis, também pode ser necessário usar um identificador de requisição ou uma flag de validade para ignorar respostas obsoletas."
},
{
 id:"react-002",topic:"React e Hooks",difficulty:"Avançado",
 prompt:"Uma lista React exibe registros vindos de uma API. O desenvolvedor usa o índice do array como key. Quando um item é inserido no início da lista, alguns campos de formulário mantêm valores associados visualmente ao registro errado. A equipe considera substituir todas as keys por Math.random() a cada renderização. Qual alternativa explica o problema e apresenta a correção mais consistente?",
 options:[
  {text:"O índice identifica a posição, portanto é estável mesmo quando a ordem muda; Math.random() melhora a reconciliação porque força o React a comparar todos os itens.",feedback:"Incorreta. O índice muda de significado quando a lista é reordenada ou recebe inserções. Math.random() cria keys diferentes a cada renderização e força remontagens desnecessárias."},
  {text:"A key deve representar uma identidade estável e única do registro, como seu id persistente; assim o React consegue associar cada elemento à mesma entidade entre renderizações.",feedback:"Correta. Keys estáveis ajudam o React a preservar a identidade dos elementos durante inserções, remoções e reordenações. O id do registro é normalmente a melhor escolha."},
  {text:"A key deve ser o valor atual de cada campo editável, pois isso garante que o estado interno do componente seja preservado quando o usuário digita.",feedback:"Incorreta. Valores editáveis podem mudar durante a interação, fazendo a key mudar e provocando remontagem do elemento, com perda de estado e foco."},
  {text:"A key deve ser omitida para que o React determine a identidade pelo conteúdo textual dos elementos e mantenha os componentes na ordem correta.",feedback:"Incorreta. Sem keys adequadas, o React recorre a heurísticas posicionais e pode associar estado ao item errado em listas dinâmicas."}
 ],
 answer:1,
 explanation:"A key não é um identificador visual nem um valor de apresentação: ela representa a identidade do item entre renderizações. Deve ser única entre irmãos e estável durante a vida do registro."
}
]);