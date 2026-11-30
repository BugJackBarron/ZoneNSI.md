# Corrigé : Morpion

!!! info "Fichiers du corrigé"
    * [morpion_corrige.html](morpion_corrige.html){:target="_blank"} : **jouer** à la version corrigée ;
    * [morpion_corrige.js](morpion_corrige.js){:target="_blank"} : le code Javascript complet ;
    * la feuille de style [morpion.css](morpion.css){:target="_blank"} est la même que celle des élèves.

## Étape 0 : lire le code fourni

1. Chaque case est un `<div>` vide, de classe `case`. Elles sont toutes placées dans un `<div class="grille">`, que le CSS dispose en grille de 3 colonnes.
2. `grille` contient 9 chaînes vides `""`. `grille[4]` vaut `""` et correspond à la case **centrale**.
3. `querySelector` renvoie **le premier** élément correspondant au sélecteur. `querySelectorAll` les renvoie **tous**, dans une liste que l'on parcourt avec des indices : `cases[0]`, …, `cases[8]`.
4. La boucle est exécutée 9 fois (`cases.length` vaut 9). À chaque tour, elle attache à la case `i` une fonction qui appelle `jouer(i)`. Un clic sur la case en bas à gauche appelle donc `jouer(6)`.

!!! note "Pourquoi `function () { jouer(i); }` ?"
    On ne peut pas écrire `addEventListener('click', jouer(i))` : `jouer(i)` serait **exécutée immédiatement** pendant la boucle, au lieu d'être exécutée au moment du clic. On transmet donc une petite fonction *anonyme* qui, elle, appellera `jouer(i)` au bon moment.

    Ce point est délicat pour des débutants : c'est pour cela que la boucle est fournie.

## Étape 1 : placer un symbole

```javascript
function jouer(i) {
    cases[i].textContent = joueur;
    cases[i].classList.add(joueur);
}
```

## Étape 2 : chacun son tour

```javascript
function jouer(i) {
    cases[i].textContent = joueur;
    cases[i].classList.add(joueur);

    if (joueur === "X") {
        joueur = "O";
    } else {
        joueur = "X";
    }
    message.textContent = "Au tour de " + joueur;
}
```

!!! warning "Erreur fréquente"
    Écrire deux `if` successifs au lieu d'un `if / else` :

    ```javascript
    if (joueur === "X") { joueur = "O"; }
    if (joueur === "O") { joueur = "X"; }   // toujours vrai ici !
    ```

    Si `joueur` vaut `"X"`, le premier `if` le passe à `"O"`, puis le second le remet aussitôt à `"X"`.

## Étape 3 : mémoriser la grille et interdire les cases occupées

```javascript
function jouer(i) {
    if (grille[i] !== "") {
        return;          // case déjà occupée : on ne fait rien
    }

    grille[i] = joueur;
    cases[i].textContent = joueur;
    cases[i].classList.add(joueur);

    // ... alternance des joueurs (étape 2)
}
```

**Intérêt du tableau :** l'état du jeu est indépendant de son affichage. Pour tester une victoire, on manipule simplement des cases `grille[a]`, `grille[b]`… plutôt que de relire le texte des éléments HTML. On pourrait même changer complètement l'apparence du jeu (des images à la place des lettres, par exemple) sans toucher à la logique.

## Étape 4 : détecter la victoire et le match nul

1. `ALIGNEMENTS.length` vaut 8.
2. `ALIGNEMENTS[3]` vaut `[0, 3, 6]` (la première colonne), et `ALIGNEMENTS[3][2]` vaut `6`.

```javascript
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

function grillePleine() {
    for (let i = 0; i < grille.length; i = i + 1) {
        if (grille[i] === "") {
            return false;
        }
    }
    return true;
}
```

!!! warning "Erreur fréquente"
    Placer le `return false;` dans un `else`, **à l'intérieur** de la boucle. La fonction s'arrête alors dès le premier alignement testé, et seule la ligne du haut est vérifiée.

!!! note "Variante pour `grillePleine`"
    Les élèves plus à l'aise peuvent utiliser la méthode `includes` des tableaux : `return !grille.includes("");`

Fin de la fonction `jouer(i)` :

```javascript
    if (aGagne(joueur)) {
        message.textContent = joueur + " a gagné !";
    } else if (grillePleine()) {
        message.textContent = "Match nul !";
    } else {
        if (joueur === "X") {
            joueur = "O";
        } else {
            joueur = "X";
        }
        message.textContent = "Au tour de " + joueur;
    }
```

!!! warning "Ordre des tests"
    Il faut tester la victoire **avant** le match nul : un joueur peut gagner en remplissant la dernière case.

## Étape 5 : fin de partie et nouvelle partie

```javascript
let partieFinie = false;
let boutonRejouer = document.querySelector('#rejouer');

// Début de jouer(i) :
//     if (partieFinie || grille[i] !== "") {
//         return;
//     }
// et partieFinie = true; dans les cas « gagné » et « match nul ».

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

boutonRejouer.addEventListener('click', nouvellePartie);
```

## Étape 6 : compter les points

```javascript
let victoiresX = 0;
let victoiresO = 0;
let nuls = 0;

let affichageScoreX = document.querySelector('#score-x');
let affichageScoreO = document.querySelector('#score-o');
let affichageNuls = document.querySelector('#score-nul');

function afficherScores() {
    affichageScoreX.textContent = victoiresX;
    affichageScoreO.textContent = victoiresO;
    affichageNuls.textContent = nuls;
}
```

Dans `jouer(i)`, on incrémente `victoiresX` ou `victoiresO` en cas de victoire et `nuls` en cas de match nul, puis on appelle `afficherScores()`. La fonction `nouvellePartie()` ne touche pas à ces trois variables.

## Code complet

??? example "morpion_corrige.js"
    ```javascript linenums="1"
    --8<-- "docs/NSI/Premiere/Projets/MorpionJS/morpion_corrige.js"
    ```

## Pistes pour « Pour aller plus loin »

### Surligner l'alignement gagnant

On remplace `aGagne` par une fonction qui renvoie l'alignement gagnant, ou `null` s'il n'y en a pas :

```javascript
function alignementGagnant(symbole) {
    for (let k = 0; k < ALIGNEMENTS.length; k = k + 1) {
        let a = ALIGNEMENTS[k][0];
        let b = ALIGNEMENTS[k][1];
        let c = ALIGNEMENTS[k][2];
        if (grille[a] === symbole && grille[b] === symbole && grille[c] === symbole) {
            return ALIGNEMENTS[k];
        }
    }
    return null;
}
```

Dans `jouer(i)` :

```javascript
    let gagnant = alignementGagnant(joueur);
    if (gagnant !== null) {
        for (let k = 0; k < 3; k = k + 1) {
            cases[gagnant[k]].classList.add("gagnante");
        }
        message.textContent = joueur + " a gagné !";
        // ... suite inchangée
    }
```

Sans oublier d'ajouter `"gagnante"` dans le `classList.remove(...)` de `nouvellePartie()`.

### Alterner le premier joueur

```javascript
let premierJoueur = "X";

// dans nouvellePartie(), à la place de joueur = "X" :
if (premierJoueur === "X") {
    premierJoueur = "O";
} else {
    premierJoueur = "X";
}
joueur = premierJoueur;
message.textContent = "Au tour de " + joueur;
```

### Jouer contre l'ordinateur

L'humain joue X, l'ordinateur joue O. À la fin de `jouer(i)`, dans le cas où l'on passe au joueur suivant :

```javascript
    if (!partieFinie && joueur === "O") {
        setTimeout(jouerOrdi, 500);   // l'ordinateur joue dans 0,5 s
    }
```

Il faut aussi empêcher l'humain de jouer à la place de l'ordinateur pendant ce délai. On modifie l'écouteur des cases :

```javascript
cases[i].addEventListener('click', function () {
    if (joueur === "X") {
        jouer(i);
    }
});
```

**Niveau facile :** l'ordinateur joue au hasard parmi les cases libres.

```javascript
function jouerOrdi() {
    // Sécurité : si on a cliqué sur « Nouvelle partie » pendant le délai
    if (partieFinie || joueur !== "O") {
        return;
    }
    // Liste des numéros des cases vides
    let libres = [];
    for (let i = 0; i < grille.length; i = i + 1) {
        if (grille[i] === "") {
            libres.push(i);
        }
    }
    let choix = libres[Math.floor(Math.random() * libres.length)];
    jouer(choix);
}
```

**Niveau difficile :** on cherche d'abord un coup gagnant pour O, puis un coup gagnant pour X (qu'il faut bloquer). Pour cela, on essaie chaque case vide, on teste `aGagne`, puis on annule le coup.

```javascript
// Renvoie le numéro d'une case qui fait gagner symbole, ou -1 s'il n'y en a pas
function coupGagnant(symbole) {
    for (let i = 0; i < grille.length; i = i + 1) {
        if (grille[i] === "") {
            grille[i] = symbole;          // on essaie...
            let gagne = aGagne(symbole);
            grille[i] = "";               // ... et on annule
            if (gagne) {
                return i;
            }
        }
    }
    return -1;
}

function jouerOrdi() {
    if (partieFinie || joueur !== "O") {
        return;
    }
    let choix = coupGagnant("O");          // 1. gagner si possible
    if (choix === -1) {
        choix = coupGagnant("X");          // 2. sinon bloquer l'adversaire
    }
    if (choix === -1 && grille[4] === "") {
        choix = 4;                         // 3. sinon prendre le centre
    }
    if (choix === -1) {                    // 4. sinon jouer au hasard
        let libres = [];
        for (let i = 0; i < grille.length; i = i + 1) {
            if (grille[i] === "") {
                libres.push(i);
            }
        }
        choix = libres[Math.floor(Math.random() * libres.length)];
    }
    jouer(choix);
}
```

!!! note "Pour la Terminale"
    Cet ordinateur est difficile à battre, mais il n'est pas imbattable. Un ordinateur parfait explore **tous** les coups possibles jusqu'à la fin de la partie : c'est l'algorithme *minimax*, une belle application de la récursivité.
