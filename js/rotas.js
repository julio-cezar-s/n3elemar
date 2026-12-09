/* simulador de rotas */
function matchRoute(p){
  p=p.trim();if(!p.startsWith("/"))p="/"+p;
  p=p.replace(/\/+$/,"")||"/";
  if(p==="/")return"Rota <Home />";
  if(p==="/sobre")return"Rota <Sobre />";
  let m=p.match(/^\/produto\/([^/]+)$/);
  if(m)return"Rota <Produto /> com useParams: id = \""+m[1]+"\"";
  if(p==="/dashboard")return"Layout <DashboardLayout />, com <VisaoGeral /> no Outlet (rota index)";
  if(p==="/dashboard/relatorios")return"Layout <DashboardLayout />, com <Relatorios /> no Outlet";
  return"Nenhuma rota combina, então cai no path=\"*\" e mostra <NotFoundPage />";
}
function rshow(){const r=matchRoute($("#rpath").value);const el=$("#rres");el.textContent=r;el.className="status "+(r.startsWith("Nenhuma")?"w":"g")}
$("#rpath").oninput=rshow;
["/","/sobre","/produto/402","/dashboard","/dashboard/relatorios","/contato"].forEach(p=>{const b=document.createElement("button");b.className="ghost";b.textContent=p;b.onclick=()=>{$("#rpath").value=p;rshow()};$("#rbtns").appendChild(b)});
rshow();
