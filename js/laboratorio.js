/* API simulada */
const SEED=()=>[{id:1,nome:"Marina",curso:"ADS"},{id:2,nome:"Carlos",curso:"ADS"}];
let db=SEED(),nextId=3;
function api(method,url,bodyTxt){
  const m=url.match(/^\/alunos(?:\/(\d+))?\/?$/);
  if(!m)return[404,{erro:"Rota não existe. Tente /alunos ou /alunos/1"}];
  const id=m[1]?+m[1]:null;
  const item=id!=null?db.find(a=>a.id===id):null;
  if(method==="GET")return id==null?[200,db]:item?[200,item]:[404,{erro:"Aluno "+id+" não encontrado"}];
  if(method==="POST"){
    if(id!=null)return[405,{erro:"POST vai em /alunos, sem id"}];
    let b;try{b=JSON.parse(bodyTxt)}catch(e){return[400,{erro:"Corpo não é um JSON válido"}]}
    if(!b||typeof b!=="object"||Array.isArray(b))return[400,{erro:"O corpo deve ser um objeto JSON"}];
    if(typeof b.nome!=="string"||!b.nome.trim())return[400,{erro:"O campo nome é obrigatório e deve ser um texto"}];
    const n={...b,nome:b.nome.trim(),id:nextId++};db.push(n);return[201,n]}
  if(method==="PUT"){
    if(id==null)return[405,{erro:"PUT precisa de id: /alunos/1"}];
    if(!item)return[404,{erro:"Aluno "+id+" não encontrado"}];
    let b;try{b=JSON.parse(bodyTxt)}catch(e){return[400,{erro:"Corpo não é um JSON válido"}]}
    if(!b||typeof b!=="object"||Array.isArray(b))return[400,{erro:"O corpo deve ser um objeto JSON"}];
    const index=db.findIndex(a=>a.id===id);db[index]={...b,id};return[200,db[index]]}
  if(method==="PATCH"){
    if(id==null)return[405,{erro:"PATCH precisa de id: /alunos/1"}];
    if(!item)return[404,{erro:"Aluno "+id+" não encontrado"}];
    let b;try{b=JSON.parse(bodyTxt)}catch(e){return[400,{erro:"Corpo não é um JSON válido"}]}
    if(!b||typeof b!=="object"||Array.isArray(b))return[400,{erro:"O corpo deve ser um objeto JSON"}];
    if(Object.hasOwn(b,"nome")&&(typeof b.nome!=="string"||!b.nome.trim()))return[400,{erro:"Se informado, nome deve ser um texto não vazio"}];
    const index=db.findIndex(a=>a.id===id);
    db[index]={...item,...b,id};
    if(typeof db[index].nome==="string")db[index].nome=db[index].nome.trim();
    return[200,db[index]]}
  if(method==="DELETE"){
    if(id==null)return[405,{erro:"DELETE precisa de id: /alunos/1"}];
    if(!item)return[404,{erro:"Aluno "+id+" não encontrado"}];
    db=db.filter(a=>a.id!==id);return[200,{mensagem:"Aluno "+id+" removido"}]}
}
const NAMES={200:"OK",201:"Created",400:"Bad Request",404:"Not Found",405:"Method Not Allowed"};
function send(){
  const met=$("#met").value,url=$("#url").value.trim();
  const [code,data]=api(met,url,$("#body").value);
  const st=$("#st");st.textContent=met+" "+url+"  →  "+code+" "+NAMES[code];
  st.className="status "+(code<300?"g":"w");
  $("#res").textContent=JSON.stringify(data,null,2);
}
$("#send").onclick=send;
$("#reset").onclick=()=>{db=SEED();nextId=3;$("#st").textContent="Dados reiniciados";$("#st").className="status";$("#res").textContent="Lista voltou ao início."};
[["Listar todos","GET","/alunos"],["Buscar o 1","GET","/alunos/1"],["Criar","POST","/alunos"],["Atualizar o 1","PUT","/alunos/1"],["Apagar o 2","DELETE","/alunos/2"],["Rota errada","GET","/professores"]]
.forEach(p=>{const b=document.createElement("button");b.className="ghost";b.textContent=p[0];b.onclick=()=>{$("#met").value=p[1];$("#url").value=p[2];if(p[1]==="PUT")$("#body").value='{"nome": "Marina Souza", "curso": "ADS"}';send()};$("#presets").appendChild(b)});
