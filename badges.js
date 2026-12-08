(() => {
  "use strict";
  const API = "https://warcontry-accounts.mr-mystermm.workers.dev";
  const token = () => localStorage.getItem("wc_account_token") || "";
  const owned = document.getElementById("badges-owned");
  const select = document.getElementById("badge-select");
  const save = document.getElementById("badge-save");
  const notice = document.getElementById("badge-notice");
  if (!owned || !select || !save || !notice) return;
  const show = (message, ok = false) => {
    notice.textContent = message;
    notice.style.color = ok ? "#8de0a5" : "#ff9999";
  };
  const makeBadge = badge => {
    const node = document.createElement("span");
    node.className = "wc-badge";
    node.textContent = badge.name;
    node.style.color = /^#[0-9a-f]{6}$/i.test(badge.color || "") ? badge.color : "#ffffff";
    return node;
  };
  async function load() {
    if (!token()) { owned.textContent = "Connecte-toi pour consulter tes badges."; return; }
    try {
      const response = await fetch(API + "/badges", { headers: { Authorization: "Bearer " + token() }, cache: "no-store" });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Impossible de charger les badges.");
      owned.replaceChildren();
      if (!data.badges.length) {
        owned.textContent = "Tu ne possèdes pas encore de badge.";
      } else {
        data.badges.forEach(badge => owned.appendChild(makeBadge(badge)));
      }
      select.replaceChildren();
      const none = document.createElement("option");
      none.value = "none"; none.textContent = "Aucun badge";
      select.appendChild(none);
      data.badges.forEach(badge => {
        const option = document.createElement("option");
        option.value = badge.id; option.textContent = badge.name;
        select.appendChild(option);
      });
      select.value = data.selected ? data.selected.id : "none";
      select.disabled = false; save.disabled = false;
    } catch (error) {
      owned.textContent = error.message || "Erreur de chargement.";
      show(error.message || "Erreur de chargement.");
    }
  }
  save.addEventListener("click", async () => {
    save.disabled = true;
    try {
      const response = await fetch(API + "/badges/select", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
        body: JSON.stringify({ badgeId: select.value })
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Enregistrement impossible.");
      show(data.message || "Badge affiché mis à jour.", true);
    } catch (error) {
      show(error.message || "Erreur d’enregistrement.");
    } finally { save.disabled = false; }
  });
  load();
})();