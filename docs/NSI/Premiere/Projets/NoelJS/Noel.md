# Activité : Mon sapin de Noël en Javascript

!!! warning "Principe de l'activité"
    On veut créer une page où l'on décore un sapin de Noël 🎄 :

    * le sapin est **dessiné** par Javascript dans une zone de dessin (un *canvas*) ;
    * un **clic de souris** sur le dessin accroche une boule à l'endroit cliqué ;
    * des **boutons** permettent de choisir la couleur des boules, de faire tomber la neige et de tout effacer ;
    * un bouton joue une **musique** de Noël.

    La page HTML et la feuille de style CSS sont **fournies et ne doivent pas être modifiées**. Votre travail consiste à compléter, étape par étape, le code **Javascript**.

    Durée prévue : **1 heure en classe**, mais des question bonus vous permettent d'aller beaucoup plus loin.

!!! tip "Prérequis"
    Les notions utilisées sont :

    * les variables (`let`) ;
    * les boucles `for` et les conditions `if` ;
    * la sélection d'un élément avec `document.querySelector` et la modification de son texte avec `textContent` ;
    * les écouteurs d'événements (`addEventListener`).

## Mise en place

=== "Sur Capytale"

    Ouvrez l'activité Capytale [suivante](https://capytale2.ac-paris.fr/web/c/b74a-13641971/ttt){target="_blank"}. L'écran est découpé en trois onglets **HTML**, **CSS** et **JS**, et un panneau affiche le résultat.

    Vous ne travaillerez **que dans l'onglet JS** (les autres fichiers sont bloqués en éditions).

=== "Sur votre ordinateur"

    Téléchargez les trois fichiers suivants et placez-les **dans un même dossier** :

    * [noel.html](noel.html){:target="_blank"} : la structure de la page (**à ne pas modifier**) ;
    * [noel.css](noel.css){:target="_blank"} : la mise en forme (**à ne pas modifier**) ;
    * [noel.js](noel.js){:target="_blank"} : le code Javascript, **à compléter**.

    Ouvrez `noel.html` dans un navigateur.

Au départ, la page affiche un cadre rouge **vide** et des boutons qui ne font rien. C'est normal !

!!! info "Ouvrir la console"
    En cas de problème, appuyez sur ++f12++ pour ouvrir les outils de développement, puis allez dans l'onglet **Console**. Les erreurs Javascript y sont affichées en rouge, avec le numéro de la ligne concernée.

## Étape 0 : lire le code (5 min)

!!! question "Questions"
    Observez le code HTML.

    1. Quel est l'`id` de la zone de dessin `<canvas>` ? Quelles sont sa largeur et sa hauteur ?
    2. Donnez l'`id` de chacun des **six** boutons.
    3. Dans quel élément sera affiché le nombre de boules ?

        Observez ensuite le code Javascript. Il est découpé en 6 parties :

        * une **boîte à outils** déjà écrite, qui contient trois fonctions : `triangle`, `disque` et `jouerNote` ;
        * les **variables** qui décrivent l'état du sapin ;
        * la **récupération des éléments** de la page ;
        * les **fonctions** ;
        * les **écouteurs d'événements** ;
        * le premier dessin de la scène.

    4. Combien de paramètres la fonction `disque` attend-elle ? Que représente chacun d'eux ?

## Comment dessiner dans un canvas ?

Un *canvas* est une grille de pixels. Chaque pixel est repéré par deux coordonnées `(x, y)` :

* l'**origine** `(0, 0)` est le coin **en haut à gauche** ;
* `x` augmente vers la **droite** ;
* `y` augmente vers le **bas** (attention, c'est l'inverse des maths !).

```
(0,0) ───────────────► x        (400,0)
  │
  │        (200,60) : sommet du sapin
  │
  │
  ▼
  y                             (400,400)
```

Pour dessiner, on utilise le **contexte** du canvas, stocké dans la variable `ctx` (c'est notre « pinceau ») :

```javascript
ctx.fillStyle = 'red';           // choisir la couleur de remplissage
ctx.fillRect(50, 100, 80, 30);   // rectangle : coin haut-gauche (50, 100), largeur 80, hauteur 30
```

Les couleurs peuvent s'écrire en anglais (`'red'`, `'white'`, `'gold'`, `'forestgreen'`…) ou avec un code hexadécimal (`'#0b1d3a'`).

## Étape 1 : le décor (10 min)

!!! question "À faire"
    Dans la fonction `dessinerScene()`, écrivez le code qui dessine :

    1. le **ciel** : un rectangle de couleur `'#0b1d3a'` qui recouvre **tout** le canvas ;
    2. le **sol enneigé** : un rectangle blanc qui commence en `(0, 340)`, de largeur 400 et de hauteur 60 ;
    3. le **tronc** : un rectangle de couleur `'saddlebrown'` qui commence en `(180, 300)`, de largeur 40 et de hauteur 45.

    Testez : la page doit afficher un ciel bleu nuit, un sol blanc et un tronc marron.

??? tip "Coup de pouce"
    * Utilisez le code de la partie précédente !
    * L'**ordre** compte : ce qui est dessiné en dernier passe *par-dessus** le reste. Il faut donc dessiner le ciel en premier.

## Étape 2 : le sapin avec une boucle (10 min)

Le sapin est formé de **trois triangles verts** qui se chevauchent. On peut les dessiner avec la fonction `triangle` de la boîte à outils :

```javascript
triangle(200, 60, 130, 180, 270, 180, 'forestgreen');
```

dessine un triangle de sommets `(200, 60)`, `(130, 180)` et `(270, 180)`.

Voici les trois étages :

| Étage `i` | Ordonnée du sommet `haut` | Ordonnée de la base `bas` | Demi-largeur de la base |
| :-: | :-: | :-: | :-: |
| 0 | 60 | 180 | 70 |
| 1 | 130 | 250 | 100 |
| 2 | 200 | 320 | 130 |

!!! question "À faire"
    1. Observez le tableau : de combien augmente `haut` d'un étage à l'autre ? et la demi-largeur ? Quel est le lien entre `bas` et `haut` ?
    2. Que signifie « demi-largeur de la base » ? Quelles sont alors les abscisses des sommets des trois triangles ?
    3. À la fin de `dessinerScene()`, écrivez une **boucle** `for` où `i` prend les valeurs 0, 1 et 2, et qui dessine à chaque tour l'étage numéro `i`.

    Testez : un beau sapin doit apparaître.

??? tip "Coup de pouce"
    Dans la boucle, commencez par calculer trois variables :

    ```javascript
    let haut = 60 + i * ...;
    let bas = haut + ...;
    let demiLargeur = ... + i * ...;
    ```

    Le sommet du triangle est au milieu `(200, haut)`. Les deux autres sommets sont à gauche et à droite : `(200 - demiLargeur, bas)` et `(200 + demiLargeur, bas)`.

## Étape 3 : accrocher une boule d'un clic (10 min)

Dans la partie 4 du code, la ligne suivante est déjà écrite :

```javascript
canvas.addEventListener('click', poserBoule);
```

À chaque clic sur le canvas, la fonction `poserBoule(event)` est donc appelée. Le paramètre `event` contient des informations sur le clic, en particulier ses coordonnées `event.offsetX` et `event.offsetY`, déjà stockées dans les variables `x` et `y`.

!!! question "À faire"
    Complétez la fonction `poserBoule(event)` pour :

    1. dessiner un disque de rayon 10, de couleur `couleurBoule`, à l'endroit du clic ;
    2. augmenter de 1 la variable `nbBoules` ;
    3. afficher la nouvelle valeur de `nbBoules` dans l'élément `affichageCompteur`.

    Testez : chaque clic doit faire apparaître une boule rouge et le compteur doit augmenter.

??? tip "Coup de pouce"
    Pour modifier le texte d'un élément, on utilise sa propriété `textContent` :

    ```javascript
    monElement.textContent = 42;
    ```

    Il faut encore sélectionner le bon objet pour le modifier. Vous trouverez le bon élément dans la partie `2. Récupération des éléments de la page`.

## Étape 4 : les boutons de couleur, une limite et un bouton pour effacer (10 min)

### 4.a Choisir la couleur

!!! question "À faire"
    1. Dans la partie 2, récupérez les boutons d'`id` `rouge`, `or` et `bleu` dans trois variables `boutonRouge`, `boutonOr` et `boutonBleu`.
    2. Dans la partie 3, écrivez trois fonctions `choisirRouge()`, `choisirOr()` et `choisirBleu()` qui modifient la variable `couleurBoule` (avec les couleurs `'red'`, `'gold'` et `'dodgerblue'`).
    3. Dans la partie 4, reliez chaque bouton à sa fonction avec `addEventListener`.

!!! warning "Attention aux parenthèses"
    On écrit `boutonRouge.addEventListener('click', choisirRouge);` **sans parenthèses** après `choisirRouge` : on **transmet** la fonction, on ne l'**exécute** pas.

### 4.b Pas plus de 15 boules

!!! question "À faire"
    Modifiez `poserBoule(event)` avec une **condition** :

    * s'il y a **moins** de `maxBoules` boules, on fait comme avant (dessin + compteur) ;
    * **sinon**, on affiche le message `Le sapin est plein ! 🎅` dans l'élément `affichageMessage`, et on ne dessine rien.

### 4.c Tout effacer

!!! question "À faire"
    Récupérez le bouton `effacer`, puis écrivez une fonction `effacer()` qui :

    1. redessine la scène (il suffit d'appeler `dessinerScene()` !) ;
    2. remet `nbBoules` à 0 et met à jour l'affichage du compteur ;
    3. vide le message (en y écrivant le texte vide `''`).

    Reliez enfin le bouton à la fonction.

## Étape 5 : il neige ! (5 min)

En Javascript, `Math.random()` renvoie un nombre **au hasard** entre 0 et 1. Donc `Math.random() * 400` renvoie un nombre au hasard entre 0 et 400.

!!! question "À faire"
    Récupérez le bouton `neige` et écrivez une fonction `faireNeiger()` qui dessine **100 flocons** : des disques blancs de rayon 2, placés **au hasard** dans le canvas. Reliez le bouton à la fonction.

??? tip "Coup de pouce"
    Il faut une boucle qui fait 100 tours. À chaque tour, on tire au hasard un `x` et un `y`, puis on dessine un disque.

## Étape 6 : en musique ! (10 min)

La fonction `jouerNote(frequence, debut, duree)` de la boîte à outils joue une note :

* `frequence` est la hauteur de la note en Hertz (plus elle est grande, plus la note est aiguë) ;
* `debut` indique **dans combien de secondes** la note doit commencer ;
* `duree` est la durée de la note en secondes.

Par exemple, `jouerNote(440, 0, 1)` joue un *la* tout de suite, pendant 1 seconde.

### 6.a Un « ding » à chaque boule

!!! question "À faire"
    Dans `poserBoule(event)`, ajoutez un appel à `jouerNote` pour jouer une note aiguë (880 Hz) pendant 0.3 seconde à chaque boule accrochée.

### 6.b Vive le vent !

Copiez les deux tableaux suivants dans la partie 1 du code. Ils fonctionnent comme les listes en Python : `notes[0]` est le premier élément, et `notes.length` est le nombre d'éléments.

```javascript
let notes  = [330, 330, 330,   330, 330, 330,   330, 392, 262, 294, 330,
              349, 349, 349, 349,   349, 330, 330, 330, 330,
              330, 294, 294, 330,   294, 392];
let durees = [0.3, 0.3, 0.6,   0.3, 0.3, 0.6,   0.3, 0.3, 0.45, 0.15, 1.2,
              0.3, 0.3, 0.45, 0.15,   0.3, 0.3, 0.3, 0.15, 0.15,
              0.3, 0.3, 0.3, 0.3,   0.6, 0.6];
```

La note numéro `i` a pour fréquence `notes[i]` et dure `durees[i]` secondes.

!!! question "À faire"
    1. Récupérez le bouton `musique`.
    2. Écrivez une fonction `jouerMelodie()` qui joue toutes les notes **les unes après les autres** grâce à une boucle.
    3. Reliez le bouton à la fonction.

??? tip "Coup de pouce"
    Toutes les notes sont programmées d'un coup par la boucle. Elles sont donc jouées en simultané si vous avez réglé le paramètre `debut` à `0`.En effet, c'est ce paramètre `debut` qui décale les notes dans le temps. Utilisez une variable `debut` qui vaut 0 au départ et qui augmente, à chaque tour, de la durée de la note qu'on vient de programmer.

    | Note `i` | 0 | 1 | 2 | 3 | … |
    | :-: | :-: | :-: | :-: | :-: | :-: |
    | `durees[i]` | 0.3 | 0.3 | 0.6 | 0.3 | … |
    | `debut` | 0 | 0.3 | 0.6 | 1.2 | … |

## Pour aller plus loin

!!! question "Bonus"
    Choisissez un ou plusieurs défis :

    1. **Uniquement sur le sapin** : n'accrochez la boule que si le clic a lieu entre les ordonnées 60 et 320.
    2. **Une note par couleur** : la note du « ding » dépend de la couleur choisie (par exemple 523 Hz pour le rouge, 659 Hz pour le doré, 784 Hz pour le bleu).
    3. **L'étoile** : ajoutez un bouton qui dessine une grosse étoile dorée au sommet du sapin (vous pouvez la construire avec deux triangles !). Il faudra ajouter le bouton dans le HTML.
    4. **La guirlande** : avec une boucle, dessinez une rangée de petits disques jaunes en travers du sapin.
    5. **Boules aléatoires** : ajoutez un bouton « 🎲 Hasard » qui choisit une couleur au hasard parmi les trois.

??? question "Pour les cracks"
    *Partie facultative : la neige qui tombe.*

    Pour l'instant, la neige est **figée**. On veut maintenant que les flocons **tombent** en continu, comme dans un dessin animé.

    **Le principe d'une animation.** Un dessin animé, c'est une suite d'images qui s'affichent très vite. On va donc écrire une fonction `animerNeige()` qui dessine **une image**, puis demander au navigateur de l'appeler **toutes les 30 millisecondes** :

    ```javascript
    setInterval(animerNeige, 30);
    ```

    À chaque image, il faut :

    1. **tout effacer** en redessinant le décor (`dessinerScene()`) ;
    2. dessiner chaque flocon à sa position ;
    3. **faire descendre** chaque flocon un peu, pour l'image suivante.

    **Les objets.** Chaque flocon est décrit par trois valeurs : ses coordonnées `x` et `y`, et son rayon. Plutôt que d'utiliser trois variables séparées pour chaque flocon, on regroupe ces valeurs dans un **objet**.

    !!! abstract "Nouvelle notion : les objets en Javascript"
        Un **objet** est comme une **fiche d'identité** : il regroupe dans une seule variable plusieurs informations, appelées **propriétés**. Chaque propriété a un **nom** et une **valeur**.

        **Créer un objet** : on écrit les propriétés entre accolades `{ }`, sous la forme `nom: valeur`, séparées par des virgules.

        ```javascript
        let flocon = {x: 120, y: 30, rayon: 2};
        ```

        | Propriété | Valeur |
        | :-: | :-: |
        | `x` | 120 |
        | `y` | 30 |
        | `rayon` | 2 |

        **Lire une propriété** : on écrit le nom de l'objet, un **point**, puis le nom de la propriété.

        ```javascript
        disque(flocon.x, flocon.y, flocon.rayon, 'white');   // dessine un disque en (120, 30) de rayon 2
        ```

        **Modifier une propriété** : `flocon.y` s'utilise exactement comme une variable.

        ```javascript
        flocon.y = flocon.y + 5;    // le flocon descend : flocon.y vaut maintenant 35
        ```

        **Des objets dans un tableau** : si `flocons` est un tableau d'objets, `flocons[i]` est l'objet numéro `i`, et `flocons[i].x` est sa propriété `x`.

        L'intérêt : chaque flocon a **ses propres** valeurs, et un seul tableau suffit pour gérer 80 flocons !

        *Si vous connaissez les dictionnaires de Python, c'est très proche : `flocon.x` en Javascript correspond à `flocon["x"]` en Python.*

    Les flocons seront rangés dans un **tableau** `flocons`. On ajoute un élément à la fin d'un tableau avec `push` (comme `append` en Python) :

    ```javascript
    let flocons = [];
    flocons.push(flocon);
    ```

    **C.1 Créer les flocons**

    Dans la partie 1, créez un tableau vide `flocons`, puis écrivez une boucle qui y ajoute **80 flocons**. Chaque flocon a une position `x` et `y` au hasard dans le canvas, et un rayon au hasard entre 1 et 3.

    **C.2 Une image de l'animation**

    Écrivez la fonction `animerNeige()`. Elle redessine la scène puis, pour chaque flocon du tableau :

    * elle dessine le flocon (un disque blanc) ;
    * elle augmente son `y` de la valeur de son rayon (ainsi, les gros flocons, plus proches, tombent plus vite !) ;
    * si le flocon est sorti par le bas du canvas (`y > 400`), elle le replace **en haut** (`y = 0`), à une nouvelle position `x` au hasard.

    **C.3 Lancer l'animation**

    Écrivez une fonction `lancerNeige()` qui appelle `setInterval(animerNeige, 30)`, et reliez-la au bouton « Neige » **à la place** de `faireNeiger`.

    Testez, puis cliquez **plusieurs fois** sur « Neige » : que se passe-t-il ? Pourquoi ? Corrigez ce problème avec une variable `neigeEnCours`, qui vaut `false` au départ et `true` une fois l'animation lancée.

    **C.4 Sauver les boules !**

    Les boules disparaissent dès que la neige tombe : `dessinerScene()` les efface à chaque image.

    1. Créez un tableau vide `boules`.
    2. Dans `poserBoule`, ajoutez au tableau un objet `{x: x, y: y, couleur: couleurBoule}`.
    3. Dans `animerNeige()`, juste après `dessinerScene()`, redessinez toutes les boules du tableau.
    4. Dans `effacer()`, videz le tableau (`boules = [];`).

    **Encore plus fort :** `setInterval` renvoie un numéro qu'on peut stocker dans une variable. `clearInterval(numero)` arrête alors l'animation. Faites du bouton « Neige » un interrupteur qui lance **ou** arrête la neige.
