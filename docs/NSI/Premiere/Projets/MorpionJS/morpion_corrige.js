// ===================================================
//  Morpion : CORRIGÉ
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

// Les 8 alignements gagnants : 3 lignes, 3 colonnes, 2 diagonales
const ALIGNEMENTS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],   // lignes
    [0, 3, 6], [1, 4, 7], [2, 5, 8],   // colonnes
    [0, 4, 8], [2, 4, 6]               // diagonales
];

let partieFinie = false;   // passe à true quand quelqu'un gagne ou en cas de nul

let victoiresX = 0;
let victoiresO = 0;
let nuls = 0;


// ===== 2. Récupération des éléments de la page =====
let cases = document.querySelectorAll('.case');
let message = document.querySelector('#message');
let boutonRejouer = document.querySelector('#rejouer');
let affichageScoreX = document.querySelector('#score-x');
let affichageScoreO = document.querySelector('#score-o');
let affichageNuls = document.querySelector('#score-nul');


// ===== 3. Les fonctions =====

// Appelée quand on clique sur la case numéro i
function jouer(i) {
    // On ne fait rien si la partie est finie ou si la case est déjà prise
    if (partieFinie || grille[i] !== "") {
        return;
    }

    // On place le symbole : dans l'état du jeu ET dans la page
    grille[i] = joueur;
    cases[i].textContent = joueur;
    cases[i].classList.add(joueur);   // classe "X" ou "O" pour la couleur

    if (aGagne(joueur)) {
        message.textContent = joueur + " a gagné !";
        partieFinie = true;
        if (joueur === "X") {
            victoiresX = victoiresX + 1;
        } else {
            victoiresO = victoiresO + 1;
        }
    } else if (grillePleine()) {
        message.textContent = "Match nul !";
        partieFinie = true;
        nuls = nuls + 1;
    } else {
        // On passe au joueur suivant
        if (joueur === "X") {
            joueur = "O";
        } else {
            joueur = "X";
        }
        message.textContent = "Au tour de " + joueur;
    }

    afficherScores();
}

// Renvoie true si le symbole ("X" ou "O") occupe un alignement complet
function aGagne(symbole) {
    for (let k = 0; k < ALIGNEMENTS.length; k = k + 1) {
        let a = ALIGNEMENTS[k][0];
        let b = ALIGNEMENTS[k][1];
        let c = ALIGNEMENTS[k][2];
        if (grille[a] === symbole && grille[b] === symbole && grille[c] === symbole) {
            return true;
        }
    }
    return false;
}

// Renvoie true si aucune case n'est vide
function grillePleine() {
    for (let i = 0; i < grille.length; i = i + 1) {
        if (grille[i] === "") {
            return false;
        }
    }
    return true;
}

// Vide la grille et recommence une partie (les scores sont conservés)
function nouvellePartie() {
    grille = ["", "", "", "", "", "", "", "", ""];
    for (let i = 0; i < cases.length; i = i + 1) {
        cases[i].textContent = "";
        cases[i].classList.remove("X", "O");
    }
    joueur = "X";
    partieFinie = false;
    message.textContent = "Au tour de X";
}

// Met à jour l'affichage des scores
function afficherScores() {
    affichageScoreX.textContent = victoiresX;
    affichageScoreO.textContent = victoiresO;
    affichageNuls.textContent = nuls;
}


// ===== 4. Les écouteurs d'événements =====

// Pour chaque case i, un clic appelle la fonction jouer(i)
for (let i = 0; i < cases.length; i = i + 1) {
    cases[i].addEventListener('click', function () {
        jouer(i);
    });
}

boutonRejouer.addEventListener('click', nouvellePartie);
