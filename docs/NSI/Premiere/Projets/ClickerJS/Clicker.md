# Projet : Cookie Factory, un clicker en Javascript

!!! warning "Principe du projet"
    Un *clicker* est un jeu très simple : on clique sur un gros bouton pour gagner des points (ici des cookies 🍪). Avec ces cookies, on peut acheter des **améliorations** qui permettent d'en gagner encore plus vite.

    Dans ce projet, la page HTML et la feuille de style CSS sont **fournies**. Votre travail consiste à écrire, étape par étape, le code **Javascript** qui fait fonctionner le jeu.

!!! tip "Prérequis"
    Avant de commencer, vous devez avoir travaillé les chapitres [Introduction à Javascript](../../C03/JS01.md) et [Javascript, le DOM et les formulaires](../../C03/JS02.md). Les notions utilisées sont :

    * les variables (`let`) et les opérations sur les nombres ;
    * la sélection d'un élément avec `document.querySelector` ;
    * la modification du texte d'un élément avec `textContent` ;
    * les fonctions et les écouteurs d'événements (`addEventListener`) ;
    * les conditions (`if`).

## Les fichiers de départ

Téléchargez les trois fichiers suivants et placez-les **dans un même dossier** :

* [clicker.html](clicker.html){:target="_blank"} : la structure de la page (**à ne pas modifier**) ;
* [clicker.css](clicker.css){:target="_blank"} : la mise en forme (**à ne pas modifier**) ;
* [clicker.js](clicker.js){:target="_blank"} : le code Javascript, **à compléter**.

Ouvrez `clicker.html` dans un navigateur : la page s'affiche, mais rien ne se passe quand on clique. C'est normal !

!!! info "Ouvrir la console"
    En cas de problème, appuyez sur ++f12++ pour ouvrir les outils de développement, puis allez dans l'onglet **Console**. Les erreurs Javascript y sont affichées en rouge, avec le numéro de la ligne concernée.

## Étape 0 : lire le code HTML

Ouvrez `clicker.html` dans votre éditeur et observez-le.

!!! question "Questions"
    1. Quel est l'`id` du bouton représentant le cookie ?
    2. Quel est l'`id` de l'élément qui affiche le nombre de cookies ?
    3. Combien d'éléments possèdent un `id` dans cette page ? Faites-en la liste.
    4. Pourquoi la balise `<script>` est-elle placée tout à la fin du `<body>` ?

Ouvrez ensuite `clicker.js`. Le fichier est découpé en 5 parties :

1. les **variables** qui décrivent l'état du jeu (le score, les prix…) ;
2. la **récupération des éléments** de la page avec `querySelector` ;
3. les **fonctions** ;
4. les **écouteurs d'événements**, qui relient un clic à une fonction ;
5. un premier appel à `afficher()`.

## Étape 1 : cliquer sur le cookie

On veut qu'à chaque clic sur le cookie, le score augmente de `puissance` (qui vaut 1 au départ) et que le nouveau score s'affiche.

!!! question "À faire"
    Complétez la fonction `cliquerCookie()` pour :

    1. augmenter la variable `score` de la valeur de `puissance` ;
    2. afficher la nouvelle valeur de `score` dans l'élément `affichageScore`.

    Testez : le compteur doit augmenter à chaque clic.

??? tip "Coup de pouce"
    Pour modifier le texte d'un élément, on utilise sa propriété `textContent` :

    ```javascript
    monElement.textContent = 42;
    ```

## Étape 2 : une fonction pour tout afficher

Dans la suite du jeu, plusieurs valeurs vont changer en même temps (score, puissance, prix…). Plutôt que de mettre à jour l'affichage à plusieurs endroits du code, on va **tout regrouper** dans une seule fonction : `afficher()`.

!!! question "À faire"
    1. Dans la partie 2, récupérez les éléments d'`id` `puissance` et `prix-clic` dans deux variables `affichagePuissance` et `affichagePrixClic`.
    2. Complétez la fonction `afficher()` pour qu'elle affiche `score`, `puissance` et `prixClic` dans les bons éléments.
    3. Modifiez `cliquerCookie()` : remplacez la ligne qui affichait le score par un appel à `afficher()`.

!!! info "Pourquoi une fonction `afficher()` ?"
    On sépare ainsi deux choses :

    * l'**état du jeu**, c'est-à-dire les valeurs des variables ;
    * l'**affichage** de cet état dans la page.

    Chaque fois que l'état change, il suffit d'appeler `afficher()`. C'est une méthode que l'on retrouve dans presque tous les jeux.

## Étape 3 : acheter une amélioration

Le bouton « 👆 Doigt agile » coûte 10 cookies et augmente de 1 le nombre de cookies gagnés par clic. Après chaque achat, son prix **double**.

!!! question "À faire"
    1. Récupérez le bouton d'`id` `acheter-clic` dans une variable `boutonClic`.
    2. Complétez la fonction `acheterClic()` : **si** le joueur possède assez de cookies, alors
        * on retire le prix du score ;
        * on augmente `puissance` de 1 ;
        * on double `prixClic` ;
        * on met à jour l'affichage.
    3. Dans la partie 4, reliez le clic sur `boutonClic` à la fonction `acheterClic`.

    Testez : après un achat, chaque clic sur le cookie doit rapporter 2 cookies.

??? tip "Coup de pouce"
    La structure d'une condition en Javascript :

    ```javascript
    if (condition) {
        // instructions exécutées si la condition est vraie
    }
    ```

    Pour comparer deux nombres : `>=` signifie « supérieur ou égal ».

## Étape 4 : griser les boutons trop chers

Pour l'instant, on peut cliquer sur « Doigt agile » même sans avoir assez de cookies (il ne se passe rien, mais ce n'est pas très clair pour le joueur).

Un bouton HTML possède une propriété `disabled` (désactivé) qui vaut `true` ou `false` :

```javascript
monBouton.disabled = true;   // le bouton est grisé et ne réagit plus aux clics
monBouton.disabled = false;  // le bouton est de nouveau actif
```

!!! question "À faire"
    Dans la fonction `afficher()`, ajoutez une instruction qui désactive `boutonClic` lorsque `score` est strictement inférieur à `prixClic`, et l'active sinon.

??? tip "Coup de pouce"
    Une comparaison comme `score < prixClic` donne directement un booléen (`true` ou `false`). On peut donc écrire l'instruction en **une seule ligne**, sans `if`.

!!! question "Question"
    Maintenant que le bouton est désactivé quand on n'a pas assez de cookies, le `if` de la fonction `acheterClic()` est-il encore utile ? Justifiez.

## Étape 5 : les grands-mères qui produisent toutes seules

Une grand-mère coûte 50 cookies et produit **1 cookie par seconde**, sans que le joueur ait besoin de cliquer. Après chaque achat, son prix augmente de 50 % (arrondi à l'entier).

Pour exécuter une fonction à intervalle régulier, Javascript propose la fonction `setInterval` :

```javascript
setInterval(maFonction, 1000);  // appelle maFonction toutes les 1000 ms (= 1 seconde)
```

!!! question "À faire"
    1. Ajoutez deux variables : `nbMamies` (nombre de grands-mères, 0 au départ) et `prixMamie` (50 au départ).
    2. Récupérez les éléments `#production`, `#prix-mamie`, `#nb-mamies` et `#acheter-mamie`.
    3. Complétez `afficher()` pour afficher ces nouvelles valeurs et griser le bouton « Grand-mère » quand il est trop cher. L'élément `#production` affiche le nombre de cookies produits par seconde.
    4. Écrivez une fonction `acheterMamie()`, sur le modèle de `acheterClic()`.
    5. Écrivez une fonction `produire()` qui ajoute au score autant de cookies qu'il y a de grands-mères, puis met à jour l'affichage.
    6. Reliez le bouton à `acheterMamie`, et utilisez `setInterval` pour appeler `produire` toutes les secondes.

??? tip "Coup de pouce : arrondir"
    `Math.round(x)` renvoie l'entier le plus proche de `x`. Par exemple `Math.round(75.4)` vaut `75`.

## Pour aller plus loin

Une fois le jeu fonctionnel, vous pouvez ajouter une ou plusieurs de ces améliorations :

* **Une nouvelle amélioration** dans la boutique : par exemple une « 🏭 Usine » à 500 cookies qui produit 10 cookies par seconde (il faudra modifier le HTML !).
* **Un objectif** : afficher un message de victoire lorsque le joueur atteint 1 000 000 cookies.
* **Un cookie doré** : de temps en temps, un bouton ⭐ apparaît pendant quelques secondes. S'il est cliqué, il rapporte un gros bonus (utilisez `Math.random()`, `setTimeout` et la propriété `hidden` d'un élément).
* **La sauvegarde** : conserver la partie quand on ferme la page, avec `localStorage.setItem(clé, valeur)` et `localStorage.getItem(clé)`.

## Grille de notation

| Intitulé | Barème | Détails |
| :---: | :---: | :--- |
| Étape 0 | 2 pts | Réponses correctes aux questions |
| Clic sur le cookie | 3 pts | Le score augmente et s'affiche à chaque clic |
| Fonction `afficher()` | 3 pts | Tout l'affichage est regroupé dans une seule fonction |
| Achat d'amélioration | 4 pts | Le prix est retiré, la puissance augmente, le prix double |
| Boutons grisés | 2 pts | Les boutons sont désactivés quand le joueur n'a pas assez de cookies |
| Grands-mères | 4 pts | Achat fonctionnel et production automatique avec `setInterval` |
| Qualité du code | 2 pts | Code indenté, noms de variables explicites, commentaires |
| Bonus | +2 pts | Une amélioration de la partie « Pour aller plus loin » |
