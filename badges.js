(() => {
"use strict";
const API="https://warcontry-accounts.mr-mystermm.workers.dev";
const token=localStorage.getItem("wc_account_token");
const $=id=>document.getElementById(id);
let selected="none", saved="none", catalog=[];
function notice(message,type=""){const el=$("notice");el.textContent=message;el.className="notice"+(type?" "+type:"");}
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function badgeMarkup(b){return '<span class="rank-badge" style="--badge:'+escapeHtml(b.color)+'">'+escapeHtml(b.label.toUpperCase())+'</span>';}
async function api(path,method="GET",body){const r=await fetch(API+path,{method,headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined,cache:"no-store"});const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok)throw new Error(d.error||"Une erreur est survenue.");return d;}
function render(data){
 catalog=data.catalog||[];saved=data.selectedBadge||"none";selected=saved;
 const owned=data.badges||[];
 const choices=[{id:"none",label:"Aucun",color:"#87939d"},...owned];
 $("badge-grid").innerHTML=choices.map(b=>'<button type="button" class="badge-choice '+(b.id===selected?"selected":"")+'" data-badge="'+escapeHtml(b.id)+'">'+badgeMarkup(b)+'<strong>'+escapeHtml(b.label)+'</strong><small>'+(b.id==="none"?"Aucun badge affiché":"Badge attribué à ton compte")+'</small></button>').join("");
 $("badge-grid").querySelectorAll("[data-badge]").forEach(button=>button.addEventListener("click",()=>{selected=button.dataset.badge;renderSelection(choices);}));
 renderSelection(choices);
 $("save-badge").disabled=false;
}
function renderSelection(choices){
 $("badge-grid").querySelectorAll("[data-badge]").forEach(b=>b.classList.toggle("selected",b.dataset.badge===selected));
 const b=choices.find(x=>x.id===selected)||{label:"Aucun",color:"#87939d"};
 $("badge-preview").querySelector(".rank-badge").outerHTML=badgeMarkup(b);
 $("preview-name").style.color=selected==="none"?"#ffffff":b.color;
 $("save-badge").disabled=selected===saved;
}
async function init(){
 if(!token){location.replace("connexion.html");return;}
 try{
  const [me,data]=await Promise.all([api("/me"),api("/badges")]);
  $("preview-name").textContent=me.account.username;
  render(data);
 }catch(e){if(/Session expirée/i.test(e.message)){localStorage.removeItem("wc_account_token");location.replace("connexion.html");return;}notice(e.message,"error");}
}
$("save-badge").addEventListener("click",async()=>{
 const button=$("save-badge");button.disabled=true;button.textContent="Enregistrement…";
 try{const data=await api("/badges-selection","PUT",{badgeId:selected});saved=data.selectedBadge;notice(data.message||"Badge mis à jour.","ok");}
 catch(e){notice(e.message,"error");}
 finally{button.textContent="Enregistrer mon badge";button.disabled=selected===saved;}
});
init();
})();