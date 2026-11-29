const WC_DEVICES_API="https://warcontry-accounts.mr-mystermm.workers.dev";
document.addEventListener("DOMContentLoaded",()=>{
 const list=document.getElementById("recognized-devices");
 const notice=document.getElementById("devices-notice");
 const token=localStorage.getItem("wc_account_token");
 const show=(msg,type="")=>{if(notice){notice.textContent=msg;notice.className="notice "+type}};
 if(!list)return;
 if(!token){list.textContent="Connecte-toi pour consulter tes appareils.";return;}
 const date=(seconds)=>{if(!seconds)return "Date inconnue";try{return new Date(seconds*1000).toLocaleString("fr-FR",{dateStyle:"medium",timeStyle:"short"})}catch{return "Date inconnue"}};
 async function load(){
  list.textContent="Chargement…";
  try{
   const r=await fetch(WC_DEVICES_API+"/devices",{headers:{Authorization:"Bearer "+token},cache:"no-store"});
   const d=await r.json().catch(()=>({}));
   if(!r.ok||!d.ok)throw Error(d.error||"Impossible de charger les appareils.");
   if(!d.devices.length){list.textContent="Aucun appareil reconnu pour le moment. Connecte-toi depuis un appareil pour l’enregistrer.";return;}
   list.replaceChildren();
   for(const device of d.devices){
    const row=document.createElement("div");row.className="setting-row";
    const info=document.createElement("div");
    const name=document.createElement("strong");name.textContent=device.device_name||"Appareil";
    const detail=document.createElement("small");detail.textContent="Enregistré le "+date(device.created_at)+" · Dernière utilisation : "+date(device.last_seen_at);
    info.append(name,detail);
    const button=document.createElement("button");button.type="button";button.className="setting-link";button.textContent="Retirer";
    button.addEventListener("click",async()=>{
     if(!confirm("Retirer cet appareil des appareils reconnus ?"))return;
     button.disabled=true;
     try{
      const response=await fetch(WC_DEVICES_API+"/device-revoke",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({deviceId:device.id}),cache:"no-store"});
      const result=await response.json().catch(()=>({}));
      if(!response.ok||!result.ok)throw Error(result.error||"Le retrait a échoué.");
      show(result.message||"Appareil retiré.","ok");await load();
     }catch(e){button.disabled=false;show(e.message,"error")}
    });
    row.append(info,button);list.append(row);
   }
  }catch(e){list.textContent="Erreur lors du chargement des appareils.";show(e.message,"error")}
 }
 load();
});
