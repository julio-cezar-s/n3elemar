/* restaurante */
const R=[["1. Você faz o pedido","O front-end envia uma requisição: “quero a lista de alunos”."],
["2. O garçom leva à cozinha","A API recebe o pedido, confere se ele é válido e repassa ao servidor."],
["3. A cozinha prepara","O servidor busca no banco de dados e monta o resultado."],
["4. O garçom volta com o prato","A API devolve a resposta em JSON, com um código de status."]];
const rb=$("#resto");
R.forEach((r,i)=>{const b=document.createElement("button");b.className="step";b.setAttribute("aria-pressed","false");b.innerHTML="<div><b>"+r[0]+"</b><span class='t' hidden>"+r[1]+"</span></div>";
b.onclick=()=>{const on=b.getAttribute("aria-pressed")==="true";b.setAttribute("aria-pressed",!on);b.querySelector(".t").hidden=on};rb.appendChild(b)});

/* json */
function chkJson(){const v=$("#jsonIn").value,o=$("#jsonOut");
try{const x=JSON.parse(v);o.className="status g";o.textContent="JSON válido. Chaves: "+(typeof x==="object"&&x?Object.keys(x).join(", ")||"nenhuma":"valor simples")}
catch(e){o.className="status r";o.textContent="JSON inválido: "+e.message}}
$("#jsonIn").oninput=chkJson;chkJson();
