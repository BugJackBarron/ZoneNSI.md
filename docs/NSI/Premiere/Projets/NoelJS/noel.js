// ===================================================
//  Mon sapin de Noël : fichier de départ à compléter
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


// ===== 2. Récupération des éléments de la page =====
let affichageCompteur = document.querySelector('#compteur');
let affichageMessage = document.querySelector('#message');

// Étape 4 : récupérer les boutons #rouge, #or, #bleu et #effacer

// Étape 5 : récupérer le bouton #neige

// Étape 6 : récupérer le bouton #musique


// ===== 3. Les fonctions =====

// Dessine le décor complet : ciel, sol, tronc et sapin
function dessinerScene() {
    // Étape 1 : le ciel, le sol et le tronc

    // Étape 2 : les trois étages du sapin (avec une boucle)

}

// Appelée à chaque clic de souris sur le canvas
function poserBoule(event) {
    // Les coordonnées du clic à l'intérieur du canvas
    let x = event.offsetX;
    let y = event.offsetY;

    // Étapes 3 et 4 : à compléter

}

// Étape 4 : écrire les fonctions choisirRouge(), choisirOr(), choisirBleu() et effacer()


// Étape 5 : écrire la fonction faireNeiger()


// Étape 6 : écrire la fonction jouerMelodie()


// ===== 4. Les écouteurs d'événements =====
canvas.addEventListener('click', poserBoule);

// Étape 4 : relier les boutons de couleur et le bouton "Effacer"

// Étape 5 : relier le bouton "Neige"

// Étape 6 : relier le bouton "Musique"


// ===== 5. Premier dessin au chargement de la page =====
dessinerScene();
