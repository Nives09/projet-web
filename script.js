
// Le script de tout le site, chargé par chaque page avec defer.

// =========================
// CHANGEMENT DE LANGUE
// =========================

// Récupérer les deux boutons
const boutonFr = document.getElementById("btn-fr");
const boutonEn = document.getElementById("btn-en");

// Bouton FR : ouvrir la version française
if (boutonFr) {
    boutonFr.addEventListener("click", function () {
        window.location.href = "index.html";
    });
}

// Bouton EN : ouvrir la version anglaise
if (boutonEn) {
    boutonEn.addEventListener("click", function () {
        window.location.href = "index-en.html";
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

