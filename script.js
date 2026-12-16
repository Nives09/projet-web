// Le script de tout le site, chargé par chaque page avec defer.
// Changement de langue

const boutonFr = document.getElementById("btn-fr");
const boutonEn = document.getElementById("btn-en");

// Si le bouton FR existe
if (boutonFr) {
    boutonFr.addEventListener("click", function () {
        window.location.href = "index.html";
    });
}

// Si le bouton EN existe
if (boutonEn) {
    boutonEn.addEventListener("click", function () {
        window.location.href = "index-en.html";
    });
}

// Fermeture du dark pattern

const offreVip = document.getElementById("offre-vip");
const accepterOffre = document.getElementById("accepter-offre");
const refuserOffre = document.getElementById("refuser-offre");

if (accepterOffre) {
    accepterOffre.addEventListener("click", function () {
        offreVip.style.display = "none";
    });
}

if (refuserOffre) {
    refuserOffre.addEventListener("click", function () {
        offreVip.style.display = "none";
    });
}

/* =========================
   MENU LATÉRAL RÉTRACTABLE
========================= */

// Récupérer le bouton du menu
const boutonMenu = document.getElementById("menu-toggle");

// Récupérer le menu latéral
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