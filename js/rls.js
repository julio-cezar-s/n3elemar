/* simulador de RLS */
const NOTAS=[[1,"Ana","Lista de compras"],[2,"Bruno","Senha do wi-fi"],[3,"Ana","Prova de Frameworks"],[4,"Bruno","Ideia de app"]];
function rls(){
  const w=$("#rlsWho").value;
  $("#rlsHead").textContent=w?"Papel: authenticated (usuário simulado: "+w+")":"Papel: anon (sem Authorization: Bearer)";
  const rows=w?NOTAS.filter(r=>r[1]===w):[];
  $("#rlsOut").textContent="SELECT * FROM notas;\n\nid | user_id | texto\n"+(rows.length?rows.map(r=>r[0]+"  | "+r[1]+"   | "+r[2]).join("\n"):"(0 linhas: a política só libera para authenticated)");
}
$("#rlsWho").onchange=rls;rls();
