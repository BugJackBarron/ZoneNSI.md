// ===================================================
//  Cookie Factory : fichier de départ à compléter
// ===================================================


// ===== 1. Les variables qui décrivent l'état du jeu =====
let score = 0;        // nombre de cookies possédés
let puissance = 1;    // nombre de cookies gagnés à chaque clic
let prixClic = 10;    // prix de l'amélioration "Doigt agile"

// Étape 5 : ajouter ici les variables nbMamies et prixMamie


// ===== 2. Récupération des éléments de la page =====
let boutonCookie = document.querySelector('#cookie');
let affichageScore = document.querySelector('#score');

// Étape 2 : récupérer les éléments #puissance et #prix-clic

// Étape 3 : récupérer le bouton #acheter-clic

// Étape 5 : récupérer #production, #prix-mamie, #nb-mamies et #acheter-mamie


// ===== 3. Les fonctions =====

// Met à jour tous les affichages de la page
function afficher() {
    // À compléter (étapes 2, 4 et 5)

}

// Appelée à chaque clic sur le cookie
function cliquerCookie() {
    // À compléter (étape 1)

}

// Appelée lors d'un clic sur "Doigt agile"
function acheterClic() {
    // À compléter (étape 3)

}

// Étape 5 : écrire les fonctions acheterMamie() et produire()


// ===== 4. Les écouteurs d'événements =====
boutonCookie.addEventListener('click', cliquerCookie);

// Étape 3 : relier le bouton "Doigt agile" à la fonction acheterClic

// Étape 5 : relier le bouton "Grand-mère" et lancer la production automatique


// ===== 5. Premier affichage au chargement de la page =====
afficher();
