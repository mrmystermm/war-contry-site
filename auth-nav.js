const WC_AUTH_API="https://warcontry-accounts.mr-mystermm.workers.dev";
document.addEventListener("DOMContentLoaded",async()=>{
 const link=document.querySelector('.links a[href="connexion.html"]');
 if(!link)return;
 link.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'+"Connexion";
 link.href="connexion.html";
 const token=localStorage.getItem("wc_account_token");
 if(!token)return;
 try{
  const response=await fetch(WC_AUTH_API+"/me",{headers:{Authorization:"Bearer "+token},cache:"no-store"});
  const data=await response.json();
  if(!response.ok||!data.ok)throw new Error("Session expirée");
  link.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'+"Mon compte";
  link.href="mon-compte.html";
 }catch(error){localStorage.removeItem("wc_account_token");}
});