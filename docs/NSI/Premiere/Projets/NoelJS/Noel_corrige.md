# Corrigé : Mon sapin de Noël

!!! info "Fichiers du corrigé"
    * [noel_corrige.html](noel_corrige.html){:target="_blank"} : **tester** la version corrigée ;
    * [noel_corrige.js](noel_corrige.js){:target="_blank"} : le code Javascript complet ;
    * la feuille de style [noel.css](noel.css){:target="_blank"} est la même que celle des élèves ;
    * [noel_cracks.html](noel_cracks.html){:target="_blank"} et [noel_cracks.js](noel_cracks.js){:target="_blank"} : la version avec la neige animée (partie « Pour les cracks »).

## Mise en place sur Capytale (pour l'enseignant)

1. Créer une activité de type **Web (HTML/CSS/JS)**.
2. Onglet **HTML** : coller le contenu de [noel.html](noel.html){:target="_blank"}. Les lignes `<link rel="stylesheet" ...>` et `<script src="noel.js">` peuvent être supprimées si Capytale relie lui-même les onglets CSS et JS.
3. Onglet **CSS** : coller [noel.css](noel.css){:target="_blank"}.
4. Onglet **JS** : coller [noel.js](noel.js){:target="_blank"} (le fichier de départ).
5. Mettre en ligne l'énoncé (ou son lien) dans la consigne de l'activité.

!!! note "Le son"
    Le son est **synthétisé** par le navigateur (Web Audio API, fonction `jouerNote` de la boîte à outils) : aucun fichier audio n'est nécessaire, ce qui évite les problèmes d'hébergement dans Capytale. Les navigateurs n'autorisent le son qu'après une action de l'utilisateur : c'est pour cela que les notes ne sont jouées qu'après un clic.

    Pour jouer un vrai fichier son hébergé en ligne, on peut aussi écrire :

    ```javascript
    let son = new Audio('https://adresse/du/fichier.mp3');
    son.play();
    ```

## Déroulé conseillé

| Étape | Notion travaillée | Durée |
| :-- | :-- | :-: |
| 0. Lire le code | `id`, structure d'un script | 5 min |
| 1. Le décor | `ctx.fillStyle`, `ctx.fillRect`, coordonnées | 10 min |
| 2. Le sapin | boucle `for`, calculs avec `i` | 10 min |
| 3. Clic sur le canvas | événement souris, `event.offsetX/Y`, `textContent` | 10 min |
| 4. Couleurs, limite, effacer | `querySelector`, `addEventListener`, `if ... else` | 10 min |
| 5. La neige | boucle + `Math.random()` | 5 min |
| 6. La musique | appel de fonction, boucle sur un tableau, accumulateur | 10 min |

## Étape 0 : lire le code

1. Le canvas a l'`id` `dessin`, il mesure 400 × 400 pixels.
2. Les boutons ont les `id` : `rouge`, `or`, `bleu`, `neige`, `musique`, `effacer`.
3. Dans le `<span id="compteur">`.
4. `disque(x, y, rayon, couleur)` attend **4** paramètres : les coordonnées du centre, le rayon et la couleur.

## Étape 1 : le décor

```javascript
ctx.fillStyle = '#0b1d3a';          // le ciel de nuit
ctx.fillRect(0, 0, 400, 400);

ctx.fillStyle = 'white';            // le sol enneigé
ctx.fillRect(0, 340, 400, 60);

ctx.fillStyle = 'saddlebrown';      // le tronc
ctx.fillRect(180, 300, 40, 45);
```

!!! warning "Erreurs fréquentes"
    * Oublier de changer `fillStyle` : tout est dessiné de la même couleur.
    * Dessiner le ciel **après** le reste : il recouvre tout.
    * Écrire `ctx.fillStyle('red')` au lieu de `ctx.fillStyle = 'red'` : `fillStyle` est une propriété, pas une fonction.

## Étape 2 : le sapin

`haut` augmente de 70, la demi-largeur de 30, et `bas = haut + 120`.

```javascript
for (let i = 0; i < 3; i = i + 1) {
    let haut = 60 + i * 70;
    let bas = haut + 120;
    let demiLargeur = 70 + i * 30;
    triangle(200, haut, 200 - demiLargeur, bas, 200 + demiLargeur, bas, 'forestgreen');
}
```

## Étapes 3 et 4.b : poser une boule

```javascript
function poserBoule(event) {
    let x = event.offsetX;
    let y = event.offsetY;

    if (nbBoules < maxBoules) {
        disque(x, y, 10, couleurBoule);
        nbBoules = nbBoules + 1;
        affichageCompteur.textContent = nbBoules;
        jouerNote(880, 0, 0.3);         // étape 6.a
    } else {
        affichageMessage.textContent = 'Le sapin est plein ! 🎅';
    }
}
```

## Étape 4 : les boutons

```javascript
// Partie 2
let boutonRouge = document.querySelector('#rouge');
let boutonOr = document.querySelector('#or');
let boutonBleu = document.querySelector('#bleu');
let boutonEffacer = document.querySelector('#effacer');

// Partie 3
function choisirRouge() {
    couleurBoule = 'red';
}

function choisirOr() {
    couleurBoule = 'gold';
}

function choisirBleu() {
    couleurBoule = 'dodgerblue';
}

function effacer() {
    dessinerScene();
    nbBoules = 0;
    affichageCompteur.textContent = nbBoules;
    affichageMessage.textContent = '';
}

// Partie 4
boutonRouge.addEventListener('click', choisirRouge);
boutonOr.addEventListener('click', choisirOr);
boutonBleu.addEventListener('click', choisirBleu);
boutonEffacer.addEventListener('click', effacer);
```

!!! warning "Erreurs fréquentes"
    * Écrire `addEventListener('click', choisirRouge())` avec des parenthèses : la fonction est **exécutée une seule fois** au chargement au lieu d'être **transmise** à l'écouteur.
    * Écrire `let couleurBoule = 'red';` dans la fonction : on crée une **nouvelle** variable locale, et la variable globale ne change pas.
    * Oublier le `#` dans `querySelector('#rouge')` : la fonction renvoie `null` et la console affiche *« boutonRouge is null »*.

## Étape 5 : la neige

```javascript
let boutonNeige = document.querySelector('#neige');

function faireNeiger() {
    for (let i = 0; i < 100; i = i + 1) {
        let x = Math.random() * 400;
        let y = Math.random() * 400;
        disque(x, y, 2, 'white');
    }
}

boutonNeige.addEventListener('click', faireNeiger);
```

## Étape 6 : la musique

```javascript
let boutonMusique = document.querySelector('#musique');

function jouerMelodie() {
    let debut = 0;
    for (let i = 0; i < notes.length; i = i + 1) {
        jouerNote(notes[i], debut, durees[i]);
        debut = debut + durees[i];
    }
}

boutonMusique.addEventListener('click', jouerMelodie);
```

!!! warning "Erreur fréquente"
    Appeler `jouerNote(notes[i], 0, durees[i])` : toutes les notes sont jouées **en même temps**, on entend un accord bizarre et très court. C'est l'occasion de faire comprendre le rôle de l'accumulateur `debut`.

## Pistes pour les bonus

1. Entourer le contenu du `if` par une seconde condition : `if (y >= 60 && y <= 320) { ... }`.
2. Une variable `note`, puis `if (couleurBoule === 'red') { note = 523; } else if (couleurBoule === 'gold') { note = 659; } else { note = 784; }`.
3. Deux triangles dorés tête-bêche centrés en `(200, 60)`, par exemple `triangle(200, 35, 178, 72, 222, 72, 'gold')` et `triangle(200, 85, 178, 48, 222, 48, 'gold')`.
4. Une boucle `for (let i = 0; i < 9; i = i + 1) { disque(130 + i * 18, 240 - i * 6, 4, 'yellow'); }`.
5. `let hasard = Math.random();` puis trois cas selon que `hasard < 1/3`, `hasard < 2/3` ou sinon.

## Pour les cracks : la neige qui tombe

### C.1 Créer les flocons (partie 1)

```javascript
let flocons = [];
for (let i = 0; i < 80; i = i + 1) {
    let flocon = {
        x: Math.random() * 400,
        y: Math.random() * 400,
        rayon: 1 + Math.random() * 2      // entre 1 et 3
    };
    flocons.push(flocon);
}

let boules = [];            // C.4
let neigeEnCours = false;   // C.3
```

### C.2 et C.4 Une image de l'animation

```javascript
function animerNeige() {
    // 1. On efface tout en redessinant le décor
    dessinerScene();

    // 2. On redessine les boules mémorisées (C.4)
    for (let i = 0; i < boules.length; i = i + 1) {
        disque(boules[i].x, boules[i].y, 10, boules[i].couleur);
    }

    // 3. On dessine chaque flocon, puis on le fait descendre
    for (let i = 0; i < flocons.length; i = i + 1) {
        let flocon = flocons[i];
        disque(flocon.x, flocon.y, flocon.rayon, 'white');
        flocon.y = flocon.y + flocon.rayon;
        if (flocon.y > 400) {
            flocon.y = 0;
            flocon.x = Math.random() * 400;
        }
    }
}
```

!!! info "Pourquoi `flocon.y = ...` modifie-t-il bien le tableau ?"
    La variable `flocon` ne contient pas une **copie** de l'objet, mais une **référence** vers l'objet rangé dans le tableau (comme pour les listes en Python). Modifier `flocon.y`, c'est donc modifier `flocons[i].y`.

### C.3 Lancer l'animation

```javascript
function lancerNeige() {
    if (neigeEnCours === false) {
        neigeEnCours = true;
        setInterval(animerNeige, 30);
    }
}

boutonNeige.addEventListener('click', lancerNeige);
```

Sans la variable `neigeEnCours`, chaque clic lance **une animation de plus** : `animerNeige()` est appelée 2, 3, 4… fois toutes les 30 ms, et la neige tombe de plus en plus vite.

### C.4 Mémoriser les boules

Dans `poserBoule`, juste après le dessin du disque :

```javascript
boules.push({x: x, y: y, couleur: couleurBoule});
```

Dans `effacer()` :

```javascript
boules = [];
```

### Encore plus fort : l'interrupteur

```javascript
let numeroAnimation = null;

function basculerNeige() {
    if (numeroAnimation === null) {
        numeroAnimation = setInterval(animerNeige, 30);
    } else {
        clearInterval(numeroAnimation);
        numeroAnimation = null;
    }
}
```

La variable `numeroAnimation` remplace alors `neigeEnCours`.
