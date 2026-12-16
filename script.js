
// Le script de tout le site, chargé par chaque page avec defer.

// =========================
// CHANGEMENT DE LANGUE
// =========================

// Récupérer les deux boutons de langue
const boutonFr = document.getElementById("btn-fr");
const boutonEn = document.getElementById("btn-en");

// Récupérer le nom du fichier actuel dans l'URL (ex: "danses_academiques.html")
const cheminActuel = window.location.pathname;
const pageActuelle = cheminActuel.substring(cheminActuel.lastIndexOf("/") + 1) || "index.html";

// Bouton FR : passer à la version française de la page courante
if (boutonFr) {
    boutonFr.addEventListener("click", function () {
        // Si le nom se termine par "-en.html", on retire "-en"
        const pageFr = pageActuelle.endsWith("-en.html")
            ? pageActuelle.replace("-en.html", ".html")
            : pageActuelle;

        window.location.href = pageFr;
    });
}

// Bouton EN : passer à la version anglaise de la page courante
if (boutonEn) {
    boutonEn.addEventListener("click", function () {
        // Si le nom ne se termine pas par "-en.html", on ajoute "-en" avant ".html"
        const pageEn = pageActuelle.endsWith("-en.html")
            ? pageActuelle
            : pageActuelle.replace(".html", "-en.html");

        window.location.href = pageEn;
    });
}



// =========================
// FERMETURE DU DARK PATTERN
// =========================

const offreVip = document.getElementById("offre-vip");
const accepterOffre = document.getElementById("accepter-offre");
const refuserOffre = document.getElementById("refuser-offre");

// Fermer la fenêtre si l'utilisateur accepte
if (accepterOffre && offreVip) {
    accepterOffre.addEventListener("click", function () {
        offreVip.style.display = "none";
    });
}

// Fermer la fenêtre si l'utilisateur refuse
if (refuserOffre && offreVip) {
    refuserOffre.addEventListener("click", function () {
        offreVip.style.display = "none";
    });
}


// =========================
// MENU LATÉRAL RÉTRACTABLE
// =========================

// Récupérer le bouton et le menu
const boutonMenu = document.getElementById("menu-toggle");
const menu = document.querySelector(".menu");

// Vérifier que les éléments existent
if (boutonMenu && menu) {

    // Détecter un clic sur le bouton
    boutonMenu.addEventListener("click", function () {

        // Ajouter ou retirer la classe "reduit"
        menu.classList.toggle("reduit");

        // Vérifier si le menu est réduit
        const menuReduit = menu.classList.contains("reduit");

        // Mettre à jour les informations du bouton
        boutonMenu.setAttribute("aria-expanded", String(!menuReduit));

        // Adapter la description du bouton
        boutonMenu.setAttribute(
            "aria-label",
            menuReduit ? "Ouvrir le menu" : "Réduire le menu"
        );
    });
}

