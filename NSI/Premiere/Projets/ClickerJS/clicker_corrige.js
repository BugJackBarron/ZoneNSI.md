// ===================================================
//  Cookie Factory : CORRIGÉ
// ===================================================


// ===== 1. Les variables qui décrivent l'état du jeu =====
let score = 0;        // nombre de cookies possédés
let puissance = 1;    // nombre de cookies gagnés à chaque clic
let prixClic = 10;    // prix de l'amélioration "Doigt agile"
let nbMamies = 0;     // nombre de grands-mères achetées
let prixMamie = 50;   // prix d'une grand-mère


// ===== 2. Récupération des éléments de la page =====
let boutonCookie = document.querySelector('#cookie');
let affichageScore = document.querySelector('#score');
let affichagePuissance = document.querySelector('#puissance');
let affichagePrixClic = document.querySelector('#prix-clic');
let boutonClic = document.querySelector('#acheter-clic');
let affichageProduction = document.querySelector('#production');
let affichagePrixMamie = document.querySelector('#prix-mamie');
let affichageNbMamies = document.querySelector('#nb-mamies');
let boutonMamie = document.querySelector('#acheter-mamie');


// ===== 3. Les fonctions =====

// Met à jour tous les affichages de la page
function afficher() {
    // Les nombres
    affichageScore.textContent = score;
    affichagePuissance.textContent = puissance;
    affichagePrixClic.textContent = prixClic;
    affichageProduction.textContent = nbMamies;   // 1 grand-mère = 1 cookie/s
    affichagePrixMamie.textContent = prixMamie;
    affichageNbMamies.textContent = nbMamies;

    // Les boutons d'achat sont désactivés si on n'a pas assez de cookies
    boutonClic.disabled = score < prixClic;
    boutonMamie.disabled = score < prixMamie;
}

// Appelée à chaque clic sur le cookie
function cliquerCookie() {
    score = score + puissance;
    afficher();
}

// Appelée lors d'un clic sur "Doigt agile"
function acheterClic() {
    if (score >= prixClic) {
        score = score - prixClic;
        puissance = puissance + 1;
        prixClic = prixClic * 2;          // chaque achat coûte deux fois plus cher
        afficher();
    }
}

// Appelée lors d'un clic sur "Grand-mère"
function acheterMamie() {
    if (score >= prixMamie) {
        score = score - prixMamie;
        nbMamies = nbMamies + 1;
        prixMamie = Math.round(prixMamie * 1.5);   // +50 %, arrondi à l'entier
        afficher();
    }
}

// Appelée automatiquement toutes les secondes
function produire() {
    score = score + nbMamies;
    afficher();
}


// ===== 4. Les écouteurs d'événements =====
boutonCookie.addEventListener('click', cliquerCookie);
boutonClic.addEventListener('click', acheterClic);
boutonMamie.addEventListener('click', acheterMamie);

// Toutes les 1000 ms (= 1 s), on appelle la fonction produire
setInterval(produire, 1000);


// ===== 5. Premier affichage au chargement de la page =====
afficher();
