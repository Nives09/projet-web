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