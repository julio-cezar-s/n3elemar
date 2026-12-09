/* formulário de cadastro */
const FV={nome:v=>v.trim().length<2?"Informe seu nome":"",
  email:v=>/^\S+@\S+\.\S+$/.test(v)?"":"E-mail inválido",
  senha:v=>v.length<8?"Mínimo de 8 caracteres":!/[0-9]/.test(v)?"Inclua um número":"",
  conf:v=>v!==$("#fsenha").value?"As senhas não conferem":""};
let touched={},submitted=false;
function fval(k){const e=FV[k]($("#f"+k).value);const p=$("#e"+k);p.textContent=e;p.className="exp "+(e?"r":"");$("#f"+k).setAttribute("aria-invalid",!!e)}
Object.keys(FV).forEach(k=>{
  $("#f"+k).addEventListener("input",()=>{const m=$("#fmode").value;if(submitted||m==="onChange"||(m==="onTouched"&&touched[k]))fval(k);if(k==="senha"&&(submitted||touched.conf))fval("conf")});
  $("#f"+k).addEventListener("blur",()=>{const m=$("#fmode").value;touched[k]=true;if(submitted||m!=="onSubmit"&&m!=="onChange")fval(k);else if(m==="onChange")fval(k)});
});
$("#fmode").onchange=()=>{touched={};submitted=false;Object.keys(FV).forEach(k=>{$("#e"+k).textContent=""});$("#fres").textContent=""};
$("#fsend").onclick=()=>{submitted=true;let ok=true;Object.keys(FV).forEach(k=>{fval(k);if(FV[k]($("#f"+k).value))ok=false});
  const r=$("#fres");r.className="status "+(ok?"g":"w");r.textContent=ok?"Válido! Agora o app chamaria supabase.auth.signUp(...)":"Corrija os campos marcados antes de enviar."};
};
