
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

// Afficher BRUHHH en plein écran lorsque l'utilisateur accepte
if (accepterOffre && offreVip) {
    accepterOffre.addEventListener("click", function () {

        // Remplace le contenu du site par un message géant
        document.body.innerHTML = `
            <div class="ecran-bruh">
                <h1>BRUH.</h1>
            </div>
        `;

        // Ajoute les styles du message plein écran
        const styleBruh = document.createElement("style");

        styleBruh.textContent = `
            .ecran-bruh {
                position: fixed;
                inset: 0;
                width: 100%;
                height: 100%;
                background-color: #1b102b;
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            }

            .ecran-bruh h1 {
                color: white;
                font-family: Arial, sans-serif;
                font-size: clamp(50px, 12vw, 180px);
                text-align: center;
            }
        `;

        // Applique les styles à la page
        document.head.appendChild(styleBruh);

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

/* =========================
   ANIMATION DES CONFETTIS VIOLETS
========================= */

// Fonction qui crée une pluie de confettis
function lancerConfettis() {

    // Supprime les anciens confettis si l'animation est relancée
    document.querySelectorAll(".confetti").forEach((confetti) => {
        confetti.remove();
    });

    // Différentes nuances de violet
    const couleurs = [
        "#6E4B8B",
        "#A78CC7",
        "#D7C8EC",
        "#9B59B6",
        "#C084FC",
        "#7B2CBF"
    ];

    // Création de 100 confettis
    for (let i = 0; i < 100; i++) {

        // Création d'un confetti
        const confetti = document.createElement("div");

        // Ajout de la classe CSS
        confetti.classList.add("confetti");

        // Position horizontale aléatoire
        confetti.style.left = Math.random() * 100 + "vw";

        // Couleur violette aléatoire
        confetti.style.backgroundColor =
            couleurs[Math.floor(Math.random() * couleurs.length)];

        // Taille aléatoire
        confetti.style.width = (5 + Math.random() * 8) + "px";
        confetti.style.height = (8 + Math.random() * 10) + "px";

        // Durée de chute aléatoire
        confetti.style.animationDuration =
            (2.5 + Math.random() * 1.5) + "s";

        // Petit décalage pour une chute naturelle
        confetti.style.animationDelay =
            (Math.random() * 0.5) + "s";

        // Ajoute le confetti à la page
        document.body.appendChild(confetti);

        // Supprime le confetti après l'animation
        setTimeout(() => {
            confetti.remove();
        }, 4500);
    }
}

/* =========================
   LOGIQUE DE LA PAGE QUIZ
========================= */

// On attend que le document HTML soit entièrement chargé
document.addEventListener("DOMContentLoaded", () => {
    // Récupération des éléments spécifiques à la page quiz
    const formulaireQuiz = document.getElementById("quiz-form");
    const boutonsOption = document.querySelectorAll(".quiz-option");
    const boutonResultat = document.getElementById("btn-resultat");
    const zoneResultat = document.getElementById("quiz-resultat");

    // Si on n'est pas sur la page quiz, on n'exécute pas ce code
    if (!formulaireQuiz || !boutonResultat || !zoneResultat) {
        return;
    }

    // Détecte la langue de la page à partir de l'attribut lang sur <html> ("en" ou "fr" par défaut)
    const langueActive = document.documentElement.lang === "en" ? "en" : "fr";

    // Objet qui enregistre la réponse choisie pour chaque question (1, 2, 3)
    const reponsesChoisies = {
        1: null,
        2: null,
        3: null
    };

    // Textes d'interface et recommandations traduits en français et en anglais
    const textesQuiz = {
        fr: {
            messageIncomplet:
                "Merci de répondre aux 3 questions avant de voir ton style recommandé.",
            prefixeResultat: "Style recommandé : ",
            recommandations: {
                academique: {
                    titre: "Danses académiques (Classique / Contemporain)",
                    texte:
                        "Tu sembles apprécier la précision, l'expression artistique et le travail du mouvement en profondeur. Découvre la page Danses académiques pour explorer le classique et le contemporain."
                },
                urbaine: {
                    titre: "Danses urbaines (Hip-Hop / Break dance)",
                    texte:
                        "Tu recherches l'énergie, le rythme marqué et la liberté d'expression sur la musique. Découvre la page Danses urbaines pour en savoir plus sur le hip-hop et le break dance."
                },
                couple: {
                    titre: "Danses de couples (Salsa / Tango)",
                    texte:
                        "Tu aimes le partage, la musicalité et l'échange avec un partenaire. Découvre la page Danses de couples pour explorer la salsa et le tango."
                }
            }
        },
        en: {
            messageIncomplet:
                "Please answer all 3 questions before viewing your recommended style.",
            prefixeResultat: "Recommended style: ",
            recommandations: {
                academique: {
                    titre: "Academic dances (Ballet / Contemporary)",
                    texte:
                        "You seem to appreciate precision, artistic expression, and deep movement work. Visit the Academic dances page to explore ballet and contemporary dance."
                },
                urbaine: {
                    titre: "Urban dances (Hip-Hop / Breakdance)",
                    texte:
                        "You are looking for energy, strong rhythm, and freedom of expression on the music. Visit the Urban dances page to learn more about hip-hop and breakdance."
                },
                couple: {
                    titre: "Partner dances (Salsa / Tango)",
                    texte:
                        "You enjoy sharing, musicality, and connecting with a partner. Visit the Partner dances page to explore salsa and tango."
                }
            }
        }
    };

    // Sélectionne automatiquement le bon dictionnaire de textes selon la langue
    const traductions = textesQuiz[langueActive];

    // Gestion du clic sur une proposition : sélectionne visuellement et enregistre le choix
    boutonsOption.forEach((bouton) => {
        bouton.addEventListener("click", () => {
            const numeroQuestion = bouton.dataset.question;
            const valeurChoisie = bouton.dataset.value;

            // Retire la classe "selectionnee" uniquement sur les propositions de cette question
            const optionsDeLaQuestion = document.querySelectorAll(
                `.quiz-option[data-question="${numeroQuestion}"]`
            );
            optionsDeLaQuestion.forEach((opt) => opt.classList.remove("selectionnee"));

            // Ajoute la classe "selectionnee" sur le bouton cliqué et enregistre le choix
            bouton.classList.add("selectionnee");
            reponsesChoisies[numeroQuestion] = valeurChoisie;
        });
    });

    // Gestion du clic sur "Voir mon style recommandé" / "See my recommended style"
    boutonResultat.addEventListener("click", () => {
        // Vérifie que les 3 questions ont bien reçu une réponse
        const questionsNonRemplies = Object.keys(reponsesChoisies).filter(
            (num) => reponsesChoisies[num] === null
        );

        if (questionsNonRemplies.length > 0) {
            zoneResultat.innerHTML = `<p>${traductions.messageIncomplet}</p>`;
            return;
        }

        // Comptage des points pour chaque catégorie de danse
        const scores = {
            academique: 0,
            urbaine: 0,
            couple: 0
        };

        Object.values(reponsesChoisies).forEach((valeur) => {
            scores[valeur] += 1;
        });

                // Vérifie si les trois styles ont été choisis une fois chacun
        if (
            scores.academique === 1 &&
            scores.urbaine === 1 &&
            scores.couple === 1
        ) {
            // Affiche un message humoristique selon la langue
            const messageDrole = langueActive === "fr"
                ? "Mais décide-toi à la fin !"
                : "Come on, make up your mind !";

            // Affiche le message dans la zone de résultat
            zoneResultat.textContent = messageDrole;

            // Empêche l'affichage d'une recommandation classique
            return;
        }

        // Détermine la catégorie avec le score le plus élevé
        let styleGagnant = "academique";
        let scoreMax = -1;

        Object.entries(scores).forEach(([style, score]) => {
            if (score > scoreMax) {
                scoreMax = score;
                styleGagnant = style;
            }
        });

                // Affiche le style recommandé dans la langue active
        const resultat = traductions.recommandations[styleGagnant];

        zoneResultat.innerHTML = `
            <h2>${traductions.prefixeResultat}${resultat.titre}</h2>
            <p>${resultat.texte}</p>
        `;

        // Lance les confettis lorsque le résultat apparaît
        lancerConfettis();
    });
});
