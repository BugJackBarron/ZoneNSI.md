# Corrigé : Cookie Factory

!!! info "Fichiers du corrigé"
    * [clicker_corrige.html](clicker_corrige.html){:target="_blank"} : **jouer** à la version corrigée ;
    * [clicker_corrige.js](clicker_corrige.js){:target="_blank"} : le code Javascript complet ;
    * la feuille de style [clicker.css](clicker.css){:target="_blank"} est la même que celle des élèves.

## Étape 0 : lire le code HTML

1. Le bouton cookie a l'`id` `cookie`.
2. Le nombre de cookies est affiché dans le `<span id="score">`.
3. La page contient **9** éléments ayant un `id` : `score`, `puissance`, `production`, `cookie`, `acheter-clic`, `prix-clic`, `acheter-mamie`, `prix-mamie`, `nb-mamies`.
4. Le navigateur lit la page de haut en bas. Si le script était placé dans le `<head>`, il serait exécuté **avant** la création des éléments du `<body>`, et `document.querySelector('#cookie')` renverrait `null`. La ligne `boutonCookie.addEventListener(...)` provoquerait alors une erreur.

## Étape 1 : cliquer sur le cookie

```javascript
function cliquerCookie() {
    score = score + puissance;
    affichageScore.textContent = score;
}
```

!!! warning "Erreurs fréquentes"
    * Écrire `addEventListener('click', cliquerCookie())` avec des parenthèses : la fonction est **exécutée une seule fois** au chargement au lieu d'être **transmise** à l'écouteur.
    * Écrire `affichageScore = score;` : on remplace la variable qui contenait l'élément HTML par un nombre, au lieu de modifier son texte.

## Étape 2 : une fonction pour tout afficher

```javascript
let affichagePuissance = document.querySelector('#puissance');
let affichagePrixClic = document.querySelector('#prix-clic');

function afficher() {
    affichageScore.textContent = score;
    affichagePuissance.textContent = puissance;
    affichagePrixClic.textContent = prixClic;
}

function cliquerCookie() {
    score = score + puissance;
    afficher();
}
```

## Étape 3 : acheter une amélioration

```javascript
let boutonClic = document.querySelector('#acheter-clic');

function acheterClic() {
    if (score >= prixClic) {
        score = score - prixClic;
        puissance = puissance + 1;
        prixClic = prixClic * 2;
        afficher();
    }
}

boutonClic.addEventListener('click', acheterClic);
```

!!! warning "Erreur fréquente"
    Doubler le prix **avant** de le retirer du score : le joueur paie alors le nouveau prix et non l'ancien, et son score peut devenir négatif. L'ordre des instructions compte !

## Étape 4 : griser les boutons trop chers

À ajouter à la fin de la fonction `afficher()` :

```javascript
boutonClic.disabled = score < prixClic;
```

La version avec `if`, plus longue mais correcte, est aussi acceptée :

```javascript
if (score < prixClic) {
    boutonClic.disabled = true;
} else {
    boutonClic.disabled = false;
}
```

**Le `if` de `acheterClic()` est-il encore utile ?** Dans le fonctionnement normal du jeu, non : le bouton est grisé dès qu'il est trop cher, donc la fonction n'est jamais appelée sans assez de cookies. Il vaut cependant mieux le **garder**. La règle « on ne peut pas acheter sans assez de cookies » appartient à la **logique du jeu** et ne doit pas dépendre uniquement de l'affichage. Par exemple, un joueur peut réactiver le bouton avec les outils de développement (++f12++).

## Étape 5 : les grands-mères

```javascript
let nbMamies = 0;
let prixMamie = 50;

let affichageProduction = document.querySelector('#production');
let affichagePrixMamie = document.querySelector('#prix-mamie');
let affichageNbMamies = document.querySelector('#nb-mamies');
let boutonMamie = document.querySelector('#acheter-mamie');

// À ajouter dans afficher() :
//     affichageProduction.textContent = nbMamies;
//     affichagePrixMamie.textContent = prixMamie;
//     affichageNbMamies.textContent = nbMamies;
//     boutonMamie.disabled = score < prixMamie;

function acheterMamie() {
    if (score >= prixMamie) {
        score = score - prixMamie;
        nbMamies = nbMamies + 1;
        prixMamie = Math.round(prixMamie * 1.5);
        afficher();
    }
}

function produire() {
    score = score + nbMamies;
    afficher();
}

boutonMamie.addEventListener('click', acheterMamie);
setInterval(produire, 1000);
```

## Code complet

??? example "clicker_corrige.js"
    ```javascript linenums="1"
    --8<-- "docs/NSI/Premiere/Projets/ClickerJS/clicker_corrige.js"
    ```

## Pistes pour « Pour aller plus loin »

### Une usine

Il suffit de dupliquer tout ce qui concerne les grands-mères (un bouton HTML, deux variables, une fonction d'achat). La production devient :

```javascript
function produire() {
    score = score + nbMamies + 10 * nbUsines;
    afficher();
}
```

L'affichage de `#production` doit lui aussi valoir `nbMamies + 10 * nbUsines`.

### Le cookie doré

Dans le HTML, sous le gros cookie :

```html
<button id="dore" class="cookie" hidden>⭐</button>
```

Dans le Javascript :

```javascript
let boutonDore = document.querySelector('#dore');

function faireApparaitreDore() {
    // Si le cookie doré est caché, il a 1 chance sur 10 d'apparaître
    if (boutonDore.hidden && Math.random() < 0.1) {
        boutonDore.hidden = false;
        setTimeout(cacherDore, 3000);   // il disparaît au bout de 3 secondes
    }
}

function cacherDore() {
    boutonDore.hidden = true;
}

function cliquerDore() {
    score = score + 100 * puissance;
    cacherDore();
    afficher();
}

boutonDore.addEventListener('click', cliquerDore);
setInterval(faireApparaitreDore, 1000);
```

### La sauvegarde avec `localStorage`

`localStorage` conserve des chaînes de caractères dans le navigateur, même après la fermeture de la page. Il faut donc reconvertir les valeurs en nombres avec `Number()` au chargement.

```javascript
function sauvegarder() {
    localStorage.setItem('score', score);
    localStorage.setItem('puissance', puissance);
    localStorage.setItem('prixClic', prixClic);
    localStorage.setItem('nbMamies', nbMamies);
    localStorage.setItem('prixMamie', prixMamie);
}

function charger() {
    // S'il n'y a pas encore de sauvegarde, getItem renvoie null
    if (localStorage.getItem('score') !== null) {
        score = Number(localStorage.getItem('score'));
        puissance = Number(localStorage.getItem('puissance'));
        prixClic = Number(localStorage.getItem('prixClic'));
        nbMamies = Number(localStorage.getItem('nbMamies'));
        prixMamie = Number(localStorage.getItem('prixMamie'));
    }
}

function produire() {
    score = score + nbMamies;
    afficher();
    sauvegarder();      // sauvegarde automatique toutes les secondes
}

charger();     // à appeler AVANT le premier afficher()
afficher();
```
