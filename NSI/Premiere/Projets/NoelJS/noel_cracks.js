// ===================================================
//  Mon sapin de Noël : corrigé + partie « Pour les cracks »
// ===================================================


// ===== 0. La boîte à outils (fournie, NE PAS MODIFIER) =====

// On récupère le canvas et son "pinceau" (le contexte de dessin)
let canvas = document.querySelector('#dessin');
let ctx = canvas.getContext('2d');

// Dessine un triangle plein de sommets (x1, y1), (x2, y2), (x3, y3)
function triangle(x1, y1, x2, y2, x3, y3, couleur) {
    ctx.fillStyle = couleur;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.fill();
}

// Dessine un disque plein de centre (x, y) et de rayon donné
function disque(x, y, rayon, couleur) {
    ctx.fillStyle = couleur;
    ctx.beginPath();
    ctx.arc(x, y, rayon, 0, 2 * Math.PI);
    ctx.fill();
}

// Joue une note de musique :
//   frequence : la hauteur de la note, en Hertz (440 = le "la")
//   debut     : dans combien de secondes la note commence (0 = tout de suite)
//   duree     : la durée de la note, en secondes
let audio = null;
function jouerNote(frequence, debut, duree) {
    if (audio === null) {
        audio = new AudioContext();
    }
    if (audio.state === 'suspended') {
        audio.resume();
    }
    let t = audio.currentTime + debut;
    let oscillateur = audio.createOscillator();
    let volume = audio.createGain();
    oscillateur.type = 'triangle';
    oscillateur.frequency.value = frequence;
    volume.gain.setValueAtTime(0.3, t);
    volume.gain.exponentialRampToValueAtTime(0.001, t + duree);
    oscillateur.connect(volume);
    volume.connect(audio.destination);
    oscillateur.start(t);
    oscillateur.stop(t + duree);
}


// ===== 1. Les variables qui décrivent l'état du sapin =====
let couleurBoule = 'red';   // couleur de la prochaine boule
let nbBoules = 0;           // nombre de boules accrochées
let maxBoules = 15;         // nombre maximum de boules sur le sapin

// Étape 6 : la mélodie (fréquences en Hz et durées en secondes)
let notes  = [330, 330, 330,   330, 330, 330,   330, 392, 262, 294, 330,
              349, 349, 349, 349,   349, 330, 330, 330, 330,
              330, 294, 294, 330,   294, 392];
let durees = [0.3, 0.3, 0.6,   0.3, 0.3, 0.6,   0.3, 0.3, 0.45, 0.15, 1.2,
              0.3, 0.3, 0.45, 0.15,   0.3, 0.3, 0.3, 0.15, 0.15,
              0.3, 0.3, 0.3, 0.3,   0.6, 0.6];

// Cracks : les boules accrochées, mémorisées sous forme d'objets {x, y, couleur}
let boules = [];

// Cracks : les flocons, des objets {x, y, rayon} placés au hasard
let flocons = [];
for (let i = 0; i < 80; i = i + 1) {
    let flocon = {
        x: Math.random() * 400,
        y: Math.random() * 400,
        rayon: 1 + Math.random() * 2      // entre 1 et 3
    };
    flocons.push(flocon);
}

// Cracks : la neige tombe-t-elle déjà ?
let neigeEnCours = false;


// ===== 2. Récupération des éléments de la page =====
let affichageCompteur = document.querySelector('#compteur');
let affichageMessage = document.querySelector('#message');

// Étape 4
let boutonRouge = document.querySelector('#rouge');
let boutonOr = document.querySelector('#or');
let boutonBleu = document.querySelector('#bleu');
let boutonEffacer = document.querySelector('#effacer');

// Étape 5
let boutonNeige = document.querySelector('#neige');

// Étape 6
let boutonMusique = document.querySelector('#musique');


// ===== 3. Les fonctions =====

// Dessine le décor complet : ciel, sol, tronc et sapin
function dessinerScene() {
    // Étape 1 : le ciel, le sol et le tronc
    ctx.fillStyle = '#0b1d3a';          // le ciel de nuit
    ctx.fillRect(0, 0, 400, 400);

    ctx.fillStyle = 'white';            // le sol enneigé
    ctx.fillRect(0, 340, 400, 60);

    ctx.fillStyle = 'saddlebrown';      // le tronc
    ctx.fillRect(180, 300, 40, 45);

    // Étape 2 : les trois étages du sapin
    for (let i = 0; i < 3; i = i + 1) {
        let haut = 60 + i * 70;         // ordonnée du sommet : 60, 130, 200
        let bas = haut + 120;           // ordonnée de la base : 180, 250, 320
        let demiLargeur = 70 + i * 30;  // 70, 100, 130
        triangle(200, haut, 200 - demiLargeur, bas, 200 + demiLargeur, bas, 'forestgreen');
    }
}

// Appelée à chaque clic de souris sur le canvas
function poserBoule(event) {
    // Les coordonnées du clic à l'intérieur du canvas
    let x = event.offsetX;
    let y = event.offsetY;

    // Étape 4 : on vérifie qu'il reste de la place
    if (nbBoules < maxBoules) {
        // Étape 3 : on dessine la boule et on met à jour le compteur
        disque(x, y, 10, couleurBoule);
        boules.push({x: x, y: y, couleur: couleurBoule});   // cracks
        nbBoules = nbBoules + 1;
        affichageCompteur.textContent = nbBoules;

        // Étape 6 : un petit "ding"
        jouerNote(880, 0, 0.3);
    } else {
        affichageMessage.textContent = 'Le sapin est plein ! 🎅';
    }
}

// Étape 4 : le choix de la couleur
function choisirRouge() {
    couleurBoule = 'red';
}

function choisirOr() {
    couleurBoule = 'gold';
}

function choisirBleu() {
    couleurBoule = 'dodgerblue';
}

// Étape 4 : tout recommencer
function effacer() {
    boules = [];                        // cracks
    dessinerScene();
    nbBoules = 0;
    affichageCompteur.textContent = nbBoules;
    affichageMessage.textContent = '';
}

// Cracks : dessine une image de l'animation
function animerNeige() {
    // 1. On efface tout en redessinant le décor
    dessinerScene();

    // 2. On redessine les boules mémorisées
    for (let i = 0; i < boules.length; i = i + 1) {
        disque(boules[i].x, boules[i].y, 10, boules[i].couleur);
    }

    // 3. On dessine chaque flocon, puis on le fait descendre
    for (let i = 0; i < flocons.length; i = i + 1) {
        let flocon = flocons[i];
        disque(flocon.x, flocon.y, flocon.rayon, 'white');
        flocon.y = flocon.y + flocon.rayon;        // les gros flocons tombent plus vite
        if (flocon.y > 400) {                      // sorti en bas : il repart d'en haut
            flocon.y = 0;
            flocon.x = Math.random() * 400;
        }
    }
}

// Cracks : lance l'animation (une seule fois !)
function lancerNeige() {
    if (neigeEnCours === false) {
        neigeEnCours = true;
        setInterval(animerNeige, 30);    // animerNeige() est appelée toutes les 30 ms
    }
}

// Étape 6 : jouer toute la mélodie
function jouerMelodie() {
    let debut = 0;
    for (let i = 0; i < notes.length; i = i + 1) {
        jouerNote(notes[i], debut, durees[i]);
        debut = debut + durees[i];
    }
}


// ===== 4. Les écouteurs d'événements =====
canvas.addEventListener('click', poserBoule);

// Étape 4
boutonRouge.addEventListener('click', choisirRouge);
boutonOr.addEventListener('click', choisirOr);
boutonBleu.addEventListener('click', choisirBleu);
boutonEffacer.addEventListener('click', effacer);

// Étape 5
boutonNeige.addEventListener('click', lancerNeige);   // cracks

// Étape 6
boutonMusique.addEventListener('click', jouerMelodie);


// ===== 5. Premier dessin au chargement de la page =====
dessinerScene();
