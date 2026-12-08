(() => {
  const API = "https://warcontry-accounts.mr-mystermm.workers.dev";
  const EN = {
    "Badges":"Badges",
    "Mes badges":"My badges",
    "Personnalisation Minecraft":"Minecraft customization",
    "Choisis le badge qui sera affiché à côté de ton pseudo en jeu. Seuls les badges attribués par l'équipe War Contry sont disponibles ici.":"Choose the badge displayed next to your username in game. Only badges granted by the War Contry team are available here.",
    "Aperçu du badge sélectionné":"Preview of the selected badge",
    "Ton pseudo":"Your username",
    "Aucun badge affiché":"No badge displayed",
    "Badge attribué à ton compte":"Badge assigned to your account",
    "Enregistrer mon badge":"Save my badge",
    "Enregistrement…":"Saving…",
    "Badge affiché mis à jour.":"Displayed badge updated.",
    "Tu ne possèdes pas ce badge.":"You do not own this badge.",
    "Badge invalide.":"Invalid badge.",
    "Chargement de tes badges…":"Loading your badges…",

    "Retour au site":"Back to website",
    "Mon compte":"My account",
    "Compte":"Account",
    "Langue":"Language",
    "Apparence":"Appearance",
    "Sécurité":"Security",
    "Zone sensible":"Danger zone",
    "Paramètres du compte":"Account settings",
    "Espace personnel":"Personal area",
    "Mon compte":"My account",
    "Gère les informations principales de ton compte War Contry.":"Manage the main information of your War Contry account.",
    "Pseudo":"Username",
    "Chargement…":"Loading…",
    "Modifier":"Edit",
    "Adresse e-mail":"Email address",
    "Mot de passe":"Password",
    "Protège l'accès à ton compte.":"Protects access to your account.",
    "Gérer":"Manage",
    "Se déconnecter":"Log out",
    "WAR CONTRY · Espace joueur":"WAR CONTRY · Player area",
    "Préférences":"Preferences",
    "Langue":"Language",
    "Choisis ta langue préférée. Ce choix sera enregistré sur ton compte et retrouvé sur tes autres appareils. La traduction anglaise des différentes pages sera déployée progressivement.":"Choose your preferred language. This setting is saved to your account and available on your other devices.",
    "Langue préférée":"Preferred language",
    "Français":"French",
    "Enregistrer la langue":"Save language",
    "Personnalisation":"Personalization",
    "Apparence":"Appearance",
    "Choisis le thème de ton espace War Contry. Ton choix sera synchronisé avec ton compte.":"Choose the theme for your War Contry account area. Your choice will be synced with your account.",
    "Thème":"Theme",
    "Sombre":"Dark",
    "Clair":"Light",
    "Enregistrer l'apparence":"Save appearance",
    "Protection":"Protection",
    "Sécurité":"Security",
    "Réinitialise ton mot de passe avec ton adresse e-mail.":"Reset your password using your email address.",
    "Modifie ton mot de passe directement depuis ton compte. Ton mot de passe actuel sera demandé.":"Change your password directly from your account. Your current password will be required.",
    "Changer":"Change",
    "Authentification à deux facteurs (A2F)":"Two-factor authentication (2FA)",
    "Cette fonctionnalité n'est pas encore activée.":"This feature is not available yet.",
    "Changer mon mot de passe":"Change my password",
    "Choisis un nouveau mot de passe pour ton compte War Contry. Il doit contenir entre 12 et 128 caractères.":"Choose a new password for your War Contry account. It must be between 12 and 128 characters.",
    "Nouveau mot de passe":"New password",
    "Confirmer le nouveau mot de passe":"Confirm new password",
    "Enregistrer le nouveau mot de passe":"Save new password",
    "Retour à la sécurité":"Back to security",
    "Modification en cours…":"Updating…",
    "Les deux nouveaux mots de passe ne correspondent pas.":"The two new passwords do not match.",
    "Le nouveau mot de passe doit contenir entre 12 et 128 caractères.":"The new password must be between 12 and 128 characters.",
    "Ton mot de passe a été modifié. Les autres appareils ont été déconnectés.":"Your password has been changed. Other devices have been signed out.",
    "Les autres appareils ont été déconnectés.":"Other devices have been signed out.",
    "Bientôt disponible":"Coming soon",
    "Actions irréversibles":"Irreversible actions",
    "Cette action supprimera définitivement ton compte War Contry. Elle est irréversible.":"This action will permanently delete your War Contry account. It cannot be undone.",
    "Pour protéger ton compte, tu devras saisir ton mot de passe, écrire le mot":"To protect your account, enter your password, type the word",
    "puis confirmer la demande depuis un lien envoyé à ton adresse e-mail actuelle. Le lien expire après une heure.":"and then confirm the request using a link sent to your current email address. The link expires after one hour.",
    "Écris exactement SUPPRIMER pour continuer":"Type exactly SUPPRIMER to continue",
    "Je comprends que cette suppression est définitive.":"I understand that this deletion is permanent.",
    "Demander la suppression du compte":"Request account deletion",
    "Suppression en cours…":"Deletion in progress…",
    "Envoi de la demande…":"Sending request…",
    "Saisis exactement SUPPRIMER pour continuer.":"Type exactly SUPPRIMER to continue.",
    "Coche la case pour confirmer que tu comprends le caractère définitif de cette action.":"Check the box to confirm that you understand this action is permanent.",
    "Un e-mail de confirmation a été envoyé à l'adresse de ton compte. Ton compte ne sera supprimé qu'après la confirmation depuis cet e-mail.":"A confirmation email has been sent to your account address. Your account will only be deleted after you confirm from that email.",
    "Ton compte n'a pas été supprimé. Réessaie plus tard.":"Your account has not been deleted. Please try again later.",
    "Dernière confirmation":"Final confirmation",
    "Supprimer définitivement ton compte ?":"Permanently delete your account?",
    "Tu es sur le point de supprimer définitivement ton compte War Contry. Cette action est irréversible et te déconnectera de tous tes appareils.":"You are about to permanently delete your War Contry account. This action cannot be undone and will sign you out on all devices.",
    "Confirmer la suppression définitive":"Confirm permanent deletion",
    "Vérifie que tu souhaites bien supprimer ton compte avant de confirmer.":"Make sure you really want to delete your account before confirming.",
    "Annuler et retourner à mon compte":"Cancel and return to my account",
    "Suppression en cours…":"Deletion in progress…",
    "Ton compte War Contry a été supprimé définitivement.":"Your War Contry account has been permanently deleted.",
    "Ce lien de confirmation est manquant ou invalide. Recommence la demande depuis ton compte.":"This confirmation link is missing or invalid. Start the request again from your account.",
    "Ce lien est invalide, déjà utilisé ou expiré. Recommence la demande depuis ton compte.":"This link is invalid, already used or expired. Start the request again from your account.",
    "Le mot de passe actuel est incorrect.":"The current password is incorrect.",
    "L'e-mail de confirmation n'a pas pu être envoyé. Ton compte n'a pas été supprimé. Réessaie plus tard.":"The confirmation email could not be sent. Your account has not been deleted. Please try again later.",
    "Zone sensible":"Danger zone",
    "Supprimer mon compte":"Delete my account",
    "La suppression définitive du compte sera irréversible. La procédure sécurisée de confirmation n'est pas encore disponible ; aucun compte ne peut être supprimé depuis cette page pour le moment.":"Deleting your account will be permanent. The secure confirmation process is not available yet, so accounts cannot currently be deleted from this page.",
    "Ton pseudo actuel :":"Your current username:",
    "Nouveau pseudo":"New username",
    "Mot de passe actuel":"Current password",
    "Enregistrer le nouveau pseudo":"Save new username",
    "Choisis un pseudo de 3 à 16 caractères. Seules les lettres, les chiffres et les underscores (_) sont acceptés.":"Choose a username between 3 and 16 characters. Only letters, numbers and underscores (_) are allowed.",
    "Modification en cours…":"Updating…",
    "Impossible de charger ton compte. Vérifie ta connexion puis actualise la page.":"Unable to load your account. Check your connection and refresh the page.",
    "Mot de passe actuel incorrect.":"Current password is incorrect.",
    "Ce pseudo est déjà utilisé.":"This username is already taken.",
    "Ton pseudo a bien été modifié.":"Your username has been changed successfully.",
    "Modifier mon pseudo":"Change my username",
    "La modification du pseudo devra être vérifiée pour éviter les doublons et protéger ton compte.":"Username changes will need to be verified to prevent duplicates and protect your account.",
    "Cette modification sera activée dans une prochaine étape. Aucune donnée de ton compte ne sera modifiée depuis cette page pour le moment.":"This feature will be enabled in a later step. No account information can be changed from this page yet.",
    "Retour à mon compte":"Back to my account",
    "Adresse actuelle :":"Current address:",
    "Saisis ta nouvelle adresse. Nous lui enverrons un lien de confirmation. Ton adresse actuelle ne changera qu'après cette confirmation.":"Enter your new address. We will send it a confirmation link. Your current address will not change until you confirm.",
    "Nouvelle adresse e-mail":"New email address",
    "Envoyer le lien de confirmation":"Send confirmation link",
    "Envoi de la demande…":"Sending request…",
    "E-mail envoyé ! Clique sur le lien reçu à ta nouvelle adresse pour confirmer le changement. Ton ancienne adresse reste active jusque-là.":"Email sent! Click the link sent to your new address to confirm the change. Your old address remains active until then.",
    "Cette adresse est déjà celle de ton compte.":"This is already your account email address.",
    "Cette adresse e-mail est déjà utilisée par un autre compte.":"This email address is already used by another account.",
    "Lien de confirmation manquant. Vérifie le lien reçu par e-mail.":"Confirmation link missing. Check the link you received by email.",
    "Confirmer ma nouvelle adresse e-mail":"Confirm my new email address",
    "En confirmant, ta nouvelle adresse remplacera l'ancienne sur ton compte War Contry.":"By confirming, your new address will replace the old one on your War Contry account.",
    "Confirmer ma nouvelle adresse":"Confirm my new address",
    "Confirmation en cours…":"Confirming…",
    "Ton adresse e-mail a bien été modifiée. Retour aux paramètres du compte…":"Your email address has been changed. Returning to account settings…",
    "Ton adresse e-mail a bien été modifiée.":"Your email address has been changed successfully.",
    "Ce lien est invalide, déjà utilisé ou expiré.":"This link is invalid, already used or expired.",
    "L'e-mail de confirmation n'a pas pu être envoyé. Réessaie plus tard.":"The confirmation email could not be sent. Please try again later.",
    "Modifier mon adresse e-mail":"Change my email address",
    "La nouvelle adresse devra être confirmée par e-mail avant tout changement.":"The new address must be confirmed by email before any change is made.",
    "Événement de Noël":"Christmas event",
    "Calendrier de l'Avent":"Advent calendar",
    "Votes":"Votes",
    "Connexion":"Log in",
    "Grand événement de Noël 2026":"Christmas 2026 special event",
    "Noël s'invite sur":"Christmas is coming to",
    "Plusieurs semaines de festivités, de concours, de cadeaux et de récompenses. Début de l'événement le samedi 28 novembre 2026.":"Several weeks of festivities, contests, gifts and rewards. The event starts on Saturday, November 28, 2026.",
    "Ouvrir le calendrier":"Open the calendar",
    "Voir le programme":"View the programme",
    "L'événement commence dans":"The event starts in",
    "jours":"days",
    "heures":"hours",
    "min":"min",
    "sec":"sec",
    "Au programme":"What's on",
    "Tout ce qui vous attend sur le serveur pendant les fêtes.":"Everything waiting for you on the server during the holidays.",
    "Deux concours de décoration":"Two decoration contests",
    "Comme pour Halloween, deux concours mettront votre créativité à l'épreuve. Décorez vos territoires et tentez de remporter les meilleures récompenses.":"Just like Halloween, two contests will put your creativity to the test. Decorate your territories and try to win great rewards.",
    "Calendrier de l'Avent":"Advent calendar",
    "Chaque jour, ouvrez une nouvelle case pour découvrir votre cadeau. Une case oubliée ne pourra pas être récupérée.":"Open a new tile every day to discover your gift. Missed tiles cannot be claimed later.",
    "Accéder au calendrier":"Go to the calendar",
    "Événements et mini-jeux":"Events and mini-games",
    "Défis, chasses aux cadeaux, jeux et bien d'autres surprises tout au long de l'événement.":"Challenges, gift hunts, games and many other surprises throughout the event.",
    "Des récompenses à gagner":"Rewards to win",
    "Argent, objets rares, équipements issus du modpack et cadeaux exclusifs seront au rendez-vous.":"Money, rare items, modpack equipment and exclusive gifts will be up for grabs.",
    "Une ambiance de Noël":"A Christmas atmosphere",
    "Le serveur se met aux couleurs de Noël : décorations, surprises et atmosphère hivernale.":"The server gets a Christmas makeover: decorations, surprises and a winter atmosphere.",
    "Les dates à retenir":"Important dates",
    "D'autres précisions arriveront dans les prochaines annonces.":"More details will be shared in upcoming announcements.",
    "Samedi 28 novembre 2026":"Saturday, November 28, 2026",
    "Lancement de l'événement de Noël.":"Christmas event launch.",
    "Du 1er au 24 décembre":"December 1–24",
    "Une case du calendrier de l'Avent à ouvrir chaque jour.":"One Advent calendar tile to open each day.",
    "À venir":"Coming soon",
    "Dates précises, règles des concours et détails des activités.":"Exact dates, contest rules and activity details.",
    "War Contry en hiver : le château, le sapin et les cadeaux":"War Contry in winter: the castle, tree and gifts",
    "Restez à l'affût !":"Stay tuned!",
    "Les règles des concours et les détails des activités seront communiqués dans les prochaines annonces. Rassemblez vos amis, préparez vos constructions et soyez prêts !":"Contest rules and activity details will be shared in upcoming announcements. Gather your friends, prepare your builds and get ready!",
    "Voir le calendrier de l'Avent":"View the Advent calendar",
    "Événement de Noël 2026 · Cette année, Noël s'annonce exceptionnel.":"Christmas event 2026 · This year, Christmas will be extraordinary.",
    "Noël 2026":"Christmas 2026",
    "Une case par jour. Des surprises t'attendent…":"One tile each day. Surprises are waiting for you…",
    "Une case passée ne peut pas être ouverte plus tard. Les cases futures restent verrouillées.":"A missed tile cannot be opened later. Future tiles remain locked.",
    "Ouvrir la case":"Open the tile",
    "Ton pseudo Minecraft":"Your Minecraft username",
    "Valider":"Confirm",
    "Annuler":"Cancel",
    "Case validée !":"Tile claimed!",
    "Ouverte":"Opened",
    "Manquée":"Missed",
    "Pas encore":"Not yet",
    "Ouvrir aujourd’hui":"Open today",
    "Entre un pseudo pour continuer.":"Enter a username to continue.",
    "Le pseudo doit contenir entre 3 et 16 lettres, chiffres ou underscores.":"Your username must contain 3–16 letters, numbers or underscores.",
    "Envoi de ta demande…":"Sending your request…",
    "Impossible d’enregistrer la demande.":"Unable to save your request.",
    "Ta réclamation a bien été enregistrée. Merci !":"Your claim has been recorded. Thank you!",
    "Erreur de connexion. Réessaie dans un instant.":"Connection error. Please try again in a moment.",
    "Calendrier terminé — merci !":"Calendar finished — thank you!",
    "Ouverture le 1er décembre 2026":"Opens on December 1, 2026",
    "Soutiens War Contry":"Support War Contry",
    "Votes & récompenses":"Votes & rewards",
    "Vote sur les plateformes partenaires pour soutenir le serveur.":"Vote on partner platforms to support the server.",
    "Choisis une plateforme, entre ton pseudo Minecraft et vote pour soutenir le serveur.":"Choose a platform, enter your Minecraft username and vote to support the server.",
    "Soutiens War Contry sur Planet Minecraft.":"Support War Contry on Planet Minecraft.",
    "Ajoute ton vote sur la liste Serveur Minecraft.":"Add your vote to the Serveur Minecraft list.",
    "Retrouve War Contry dans la liste Minecraft IP List.":"Find War Contry on the Minecraft IP List.",
    "Entre ton pseudo Minecraft, puis utilise le bouton pour générer un lien de vote sécurisé.":"Enter your Minecraft username, then use the button to generate a secure voting link.",
    "Préparer mon vote":"Prepare my vote",
    "En attente de ton pseudo.":"Waiting for your username.",
    "Ta série de votes":"Your voting streak",
    "La série sera calculée à partir des votes confirmés, sans confondre les délais propres à chaque plateforme.":"Your streak will be calculated from confirmed votes, taking each platform's specific timing into account.",
    "Tes récompenses":"Your rewards",
    "Les récompenses seront définies séparément. Aucun clic sur un lien ne sera considéré comme un vote confirmé.":"Rewards will be defined separately. Clicking a link will not count as a confirmed vote.",
    "Classement mensuel":"Monthly leaderboard",
    "Le classement sera alimenté uniquement par les votes confirmés par les plateformes partenaires.":"The leaderboard will only include votes confirmed by partner platforms.",
    "À savoir :":"Please note:",
    "Votes communautaires · Merci de soutenir le serveur !":"Community votes · Thank you for supporting the server!",
    "Ouvrir et participer":"Open and participate",
    "Pseudo Minecraft":"Minecraft username",
    "Participation acceptée ! Merci d’avoir voté pour War Contry !":"Participation accepted! Thank you for voting for War Contry!",
    "En attente de ton vote…":"Waiting for your vote…",
    "En attente…":"Waiting…",
    "Participer à nouveau":"Participate again",
    "Entre un pseudo Minecraft valide (3 à 16 caractères).":"Enter a valid Minecraft username (3–16 characters).",
    "Le navigateur a bloqué l’ouverture. Autorise les fenêtres pop-up puis réessaie.":"Your browser blocked the pop-up. Allow pop-ups and try again.",
    "Merci d’avoir soutenu War Contry !":"Thank you for supporting War Contry!",
    "Le pseudo confirmé par Serveur Privé ne correspond pas. Aucun vote n’a été attribué.":"The username confirmed by Serveur Privé does not match. No vote was awarded.",
    "Le code de vote a expiré. Prépare un nouveau vote.":"The voting code has expired. Prepare a new vote.",
    "Préparation de la vérification du vote…":"Preparing vote verification…",
    "Vérification impossible.":"Verification failed.",
    "Impossible de préparer le vote.":"Unable to prepare the vote."
  };
  let translationRun = 0;
  function translate(language) {
    const run = ++translationRun;
    const dictionary = language === "en" ? EN : Object.fromEntries(Object.entries(EN).map(([fr,en]) => [en,fr]));
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest("script,style,noscript,textarea")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) nodes.push(node);
    let index = 0;
    function processChunk() {
      if (run !== translationRun) return;
      const stop = Math.min(index + 35, nodes.length);
      for (; index < stop; index++) {
        const current = nodes[index];
        const original = current.nodeValue;
        const trimmed = original.trim();
        if (!trimmed || !dictionary[trimmed]) continue;
        current.nodeValue = original.replace(trimmed, dictionary[trimmed]);
      }
      if (index < nodes.length) {
        requestAnimationFrame(processChunk);
      } else {
        document.querySelectorAll("select option").forEach(option => {
          const label = option.textContent.trim();
          if (dictionary[label]) option.textContent = dictionary[label];
        });
        const titles = {
          "War Contry — Événement de Noël 2026":"War Contry — Christmas Event 2026",
          "War Contry — Calendrier de l'Avent 2026":"War Contry — Advent Calendar 2026",
          "War Contry — Votes":"War Contry — Votes",
          "Mon compte — War Contry":"My account — War Contry",
          "Langue — War Contry":"Language — War Contry",
          "Apparence — War Contry":"Appearance — War Contry",
          "Sécurité — War Contry":"Security — War Contry",
          "Zone sensible — War Contry":"Danger zone — War Contry",
          "Confirmer la suppression — War Contry":"Confirm deletion — War Contry",
          "Modifier mon pseudo — War Contry":"Change my username — War Contry",
          "Confirmer la nouvelle adresse — War Contry":"Confirm new email address — War Contry",
          "Modifier mon adresse e-mail — War Contry":"Change my email address — War Contry",
          "Changer mon mot de passe — War Contry":"Change my password — War Contry"
        };
        const titleMap = language === "en" ? titles : Object.fromEntries(Object.entries(titles).map(([fr,en]) => [en,fr]));
        if (titleMap[document.title]) document.title = titleMap[document.title];
        const description = document.querySelector('meta[name="description"]');
        if (description) {
          const descriptions = {
            "Concours de décoration, calendrier de l'Avent, mini-jeux et récompenses : le grand événement de Noël de War Contry démarre le 28 novembre 2026.":"Decoration contests, an Advent calendar, mini-games and rewards: War Contry's big Christmas event starts on November 28, 2026.",
            "Ouvre une case par jour du 1er au 24 décembre 2026 sur War Contry.":"Open one tile per day from December 1 to 24, 2026 on War Contry.",
            "Vote pour War Contry et soutiens le serveur.":"Vote for War Contry and support the server."
          };
          const descriptionMap = language === "en" ? descriptions : Object.fromEntries(Object.entries(descriptions).map(([fr,en]) => [en,fr]));
          if (descriptionMap[description.content]) description.content = descriptionMap[description.content];
        }
      }
    }
    processChunk();
  }
  window.wcApplyLanguage = translate;
  const token = localStorage.getItem("wc_account_token");
  if (!token) return;
  fetch(API + "/preferences", { headers: { Authorization: "Bearer " + token }, cache: "no-store" })
    .then(r => r.json().then(data => ({ ok: r.ok, data })))
    .then(({ok,data}) => {
      if (!ok || !data.ok || !data.preferences) return;
      document.documentElement.dataset.theme = data.preferences.theme;
      document.documentElement.lang = data.preferences.language;
      window.wcPreferences = data.preferences;
      translate(data.preferences.language);
      window.dispatchEvent(new CustomEvent("wc-preferences-loaded", { detail: data.preferences }));
    }).catch(() => {});
})();
