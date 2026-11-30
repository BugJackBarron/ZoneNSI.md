# Projet : un Morpion en Javascript

!!! warning "Principe du projet"
    Le morpion (ou *tic-tac-toe*) se joue à deux sur une grille de 3 × 3 cases. Chacun à son tour, un joueur place son symbole (X ou O) dans une case vide. Le premier qui aligne trois symboles (en ligne, en colonne ou en diagonale) a gagné. Si la grille est pleine sans alignement, il y a match nul.

    La page HTML et la feuille de style CSS sont **fournies**. Votre travail consiste à écrire, étape par étape, le code **Javascript** qui fait fonctionner le jeu.

!!! tip "Prérequis"
    Avant de commencer, vous devez avoir travaillé les chapitres [Introduction à Javascript](../../C03/JS01.md) et [Javascript, le DOM et les formulaires](../../C03/JS02.md). Les notions utilisées sont :

    * les variables, les **tableaux** et les **boucles** `for` ;
    * les conditions `if / else if / else` ;
    * les fonctions qui **renvoient** une valeur (`return`) ;
    * `querySelector`, `querySelectorAll`, `textContent` et `classList`.

## Les fichiers de départ

Téléchargez les trois fichiers suivants et placez-les **dans un même dossier** :

* [morpion.html](morpion.html){:target="_blank"} : la structure de la page (**à ne pas modifier**) ;
* [morpion.css](morpion.css){:target="_blank"} : la mise en forme (**à ne pas modifier**) ;
* [morpion.js](morpion.js){:target="_blank"} : le code Javascript, **à compléter**.

!!! info "Ouvrir la console"
    En cas de problème, appuyez sur ++f12++ pour ouvrir les outils de développement, puis allez dans l'onglet **Console**. Les erreurs Javascript y sont affichées en rouge, avec le numéro de la ligne concernée.

    On peut aussi y afficher le contenu d'une variable pour vérifier son code : ajoutez `console.log(grille);` dans une fonction pour voir l'état de la grille à chaque appel.

## Étape 0 : lire le code fourni

Ouvrez `morpion.html` et `morpion.js` dans votre éditeur.

!!! question "Questions"
    1. Comment les 9 cases de la grille sont-elles représentées dans le HTML ? Quelle classe ont-elles en commun ?
    2. Dans `morpion.js`, que contient la variable `grille` au début de la partie ? Que vaut `grille[4]` ? À quelle case de la grille correspond-elle ?
    3. Quelle est la différence entre `document.querySelector('.case')` et `document.querySelectorAll('.case')` ?
    4. Observez la boucle de la partie 4. Combien de fois est-elle exécutée ? Que se passe-t-il quand on clique sur la case en bas à gauche ?

!!! info "L'état du jeu et son affichage"
    Dans ce projet, la grille existe **deux fois** :

    * dans la **page** : les 9 `<div class="case">`, que le joueur voit et sur lesquelles il clique ;
    * dans le **tableau** `grille` : c'est l'**état du jeu**, que le programme utilise pour savoir qui a gagné.

    À chaque coup, il faudra modifier **les deux**.

## Étape 1 : placer un symbole

!!! question "À faire"
    Complétez la fonction `jouer(i)` pour qu'un clic sur la case `i` y affiche le symbole du joueur actuel.

    Testez : toutes les cases cliquées doivent afficher un X.

??? tip "Coup de pouce"
    * `cases[i]` est l'élément HTML de la case numéro `i` ;
    * on modifie son texte avec `textContent` ;
    * pour que le symbole soit coloré, ajoutez-lui la classe `X` ou `O` (définie dans le CSS) :

    ```javascript
    cases[i].classList.add(joueur);
    ```

## Étape 2 : chacun son tour

!!! question "À faire"
    À la fin de la fonction `jouer(i)` :

    1. si `joueur` vaut `"X"`, il doit passer à `"O"`, et inversement ;
    2. le paragraphe `message` doit afficher « Au tour de X » ou « Au tour de O ».

??? tip "Coup de pouce"
    En Javascript, on teste l'égalité avec `===` (trois signes égal) et on colle des chaînes de caractères avec `+` :

    ```javascript
    message.textContent = "Au tour de " + joueur;
    ```

Testez : on doit pouvoir remplir la grille en alternant X et O… mais on peut aussi cliquer sur une case déjà occupée et changer son symbole. Il faut corriger ça !

## Étape 3 : mémoriser la grille et interdire les cases occupées

!!! question "À faire"
    1. Dans `jouer(i)`, enregistrez le symbole du joueur dans la case `i` du tableau `grille`.
    2. Au **tout début** de `jouer(i)`, ajoutez un test : si la case `i` de `grille` n'est pas vide, la fonction s'arrête immédiatement.

??? tip "Coup de pouce"
    * « différent de » s'écrit `!==` en Javascript ;
    * l'instruction `return;` arrête immédiatement l'exécution d'une fonction.

!!! question "Question"
    On aurait aussi pu tester si `cases[i].textContent` est vide. Quel est l'intérêt de stocker la grille dans un tableau ? *(Pensez à l'étape suivante !)*

## Étape 4 : détecter la victoire et le match nul

Il y a 8 façons de gagner : 3 lignes, 3 colonnes et 2 diagonales. On les décrit par les numéros de leurs cases, dans un **tableau de tableaux** à ajouter dans la partie 1 :

```javascript
const ALIGNEMENTS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],   // lignes
    [0, 3, 6], [1, 4, 7], [2, 5, 8],   // colonnes
    [0, 4, 8], [2, 4, 6]               // diagonales
];
```

!!! question "Questions"
    1. Que vaut `ALIGNEMENTS.length` ?
    2. Que vaut `ALIGNEMENTS[3]` ? Et `ALIGNEMENTS[3][2]` ?

!!! question "À faire"
    1. Écrivez une fonction `aGagne(symbole)` qui renvoie `true` si `symbole` (`"X"` ou `"O"`) occupe les 3 cases d'un des alignements, et `false` sinon.
    2. Écrivez une fonction `grillePleine()` qui renvoie `true` si aucune case de `grille` n'est vide, et `false` sinon.
    3. Modifiez la fin de `jouer(i)`, après avoir placé le symbole :
        * **si** le joueur a gagné, on affiche « X a gagné ! » (ou O) ;
        * **sinon si** la grille est pleine, on affiche « Match nul ! » ;
        * **sinon**, on passe au joueur suivant (code de l'étape 2).

??? tip "Coup de pouce pour `aGagne`"
    On parcourt les 8 alignements avec une boucle. Pour l'alignement numéro `k`, on récupère les numéros de ses 3 cases :

    ```javascript
    let a = ALIGNEMENTS[k][0];
    let b = ALIGNEMENTS[k][1];
    let c = ALIGNEMENTS[k][2];
    ```

    Il reste à tester si `grille[a]`, `grille[b]` et `grille[c]` valent tous les trois `symbole`. En Javascript, le « et » logique s'écrit `&&`.

    Attention : on ne peut répondre `false` qu'**après** avoir testé **tous** les alignements, donc après la boucle !

## Étape 5 : fin de partie et nouvelle partie

Pour l'instant, on peut continuer à jouer après une victoire. Et pour recommencer, il faut recharger la page.

!!! question "À faire"
    1. Ajoutez une variable `partieFinie`, qui vaut `false` au départ et qui passe à `true` en cas de victoire ou de match nul.
    2. Au début de `jouer(i)`, la fonction doit aussi s'arrêter si la partie est finie (le « ou » logique s'écrit `||`).
    3. Écrivez une fonction `nouvellePartie()` qui remet le jeu dans son état de départ : tableau `grille` vide, cases de la page vidées, joueur X, partie non finie, message « Au tour de X ».
    4. Reliez le bouton « Nouvelle partie » (`#rejouer`) à cette fonction.

??? tip "Coup de pouce"
    Pour vider les 9 cases de la page, il faut une boucle, comme dans la partie 4 du fichier. Pensez aussi à retirer les classes de couleur :

    ```javascript
    cases[i].classList.remove("X", "O");
    ```

## Étape 6 : compter les points

!!! question "À faire"
    Ajoutez trois variables `victoiresX`, `victoiresO` et `nuls` qui comptent les résultats des parties successives, et affichez-les dans les éléments `#score-x`, `#score-o` et `#score-nul`.

    Les scores ne doivent **pas** être remis à zéro quand on clique sur « Nouvelle partie ».

## Pour aller plus loin

* **Surligner l'alignement gagnant** : le CSS contient déjà une classe `gagnante` qui colore le fond d'une case en jaune. Il faut savoir *quel* alignement a gagné, et pas seulement *si* quelqu'un a gagné.
* **Alterner le premier joueur** : à chaque nouvelle partie, ce n'est pas toujours X qui commence.
* **Jouer contre l'ordinateur (niveau facile)** : après chaque coup de X, l'ordinateur joue O dans une case vide choisie au hasard (`Math.random()`). Utilisez `setTimeout` pour qu'il « réfléchisse » une demi-seconde.
* **Jouer contre l'ordinateur (niveau difficile)** : l'ordinateur gagne s'il le peut, sinon il bloque l'adversaire s'il est sur le point de gagner, sinon il prend le centre, sinon il joue au hasard.

## Grille de notation

| Intitulé | Barème | Détails |
| :---: | :---: | :--- |
| Étape 0 | 2 pts | Réponses correctes aux questions |
| Placer un symbole | 2 pts | Le symbole s'affiche, avec la bonne couleur |
| Alternance des joueurs | 2 pts | Les joueurs jouent chacun leur tour, le message est à jour |
| Cases occupées | 2 pts | Le tableau `grille` est à jour, on ne peut pas jouer sur une case prise |
| Victoire | 4 pts | Fonction `aGagne` correcte sur les 8 alignements |
| Match nul | 2 pts | Fonction `grillePleine` correcte |
| Nouvelle partie | 2 pts | Le jeu est bloqué en fin de partie et peut être relancé |
| Scores | 2 pts | Les scores sont comptés et conservés entre les parties |
| Qualité du code | 2 pts | Code indenté, noms de variables explicites, commentaires |
| Bonus | +2 pts | Une amélioration de la partie « Pour aller plus loin » |
