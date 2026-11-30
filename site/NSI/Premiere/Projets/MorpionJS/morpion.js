// ===================================================
//  Morpion : fichier de départ à compléter
// ===================================================


// ===== 1. Les variables qui décrivent l'état du jeu =====

// La grille est un tableau de 9 cases, numérotées ainsi :
//    0 | 1 | 2
//    ---------
//    3 | 4 | 5
//    ---------
//    6 | 7 | 8
// Une case vide contient "", sinon elle contient "X" ou "O".
let grille = ["", "", "", "", "", "", "", "", ""];

let joueur = "X";   // le joueur dont c'est le tour

// Étape 4 : ajouter ici le tableau ALIGNEMENTS

// Étape 5 : ajouter ici la variable partieFinie

// Étape 6 : ajouter ici les variables de score


// ===== 2. Récupération des éléments de la page =====

// querySelectorAll renvoie TOUS les éléments de classe "case",
// sous la forme d'une liste : cases[0], cases[1], ..., cases[8]
let cases = document.querySelectorAll('.case');
let message = document.querySelector('#message');

// Étape 5 : récupérer le bouton #rejouer

// Étape 6 : récupérer les éléments #score-x, #score-o et #score-nul


// ===== 3. Les fonctions =====

// Appelée quand on clique sur la case numéro i
function jouer(i) {
    // À compléter (étapes 1, 2, 3, 4, 5 et 6)

}

// Étape 4 : écrire la fonction aGagne(symbole)

// Étape 4 : écrire la fonction grillePleine()

// Étape 5 : écrire la fonction nouvellePartie()


// ===== 4. Les écouteurs d'événements =====

// Pour chaque case i, un clic appelle la fonction jouer(i)
for (let i = 0; i < cases.length; i = i + 1) {
    cases[i].addEventListener('click', function () {
        jouer(i);
    });
}

// Étape 5 : relier le bouton "Nouvelle partie" à la fonction nouvellePartie
