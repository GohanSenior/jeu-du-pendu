let mot = "";
let tVerif = [];
let nbRepNOK = 0;
let lettre = "";
let alphabet = "abcdefghijklmnopqrstuvwxyz";
let btnKeyboard;
let lettreCliquee;
let message = document.getElementById("message-id");
let image = document.getElementById("image-pendu");
let indexImage = 0;

// Création de la keyboard
for (let i = 0; i < alphabet.length; i++) {
    btnKeyboard = document.createElement("button");
    btnKeyboard.setAttribute("type", "button");
    btnKeyboard.innerHTML = alphabet.toUpperCase().charAt(i);
    btnKeyboard.addEventListener("click", gererClic);
    document.getElementById("keyboard").appendChild(btnKeyboard);
}

// Choix du mot
mot = choixDuMot(words);

//Console.log pour test
// console.log("Le mot à deviner est : " + mot);

// Initialisation du tableau de vérification
for (let i = 0; i < mot.length; i++) {
    tVerif[i] = false;
}

// Affichage du mot à deviner
let paragraphe = document.createElement("p");
paragraphe.setAttribute("id", "par-board");
paragraphe.innerHTML = afficherMot(mot, tVerif);
document.getElementById("board").appendChild(paragraphe);

// Mes fonctions

/**
 * Retourne un mot du dictionnaire
 * @param {Array<String>} tab
 * @returns {String}
 */
function choixDuMot(tab) {
    let index = Math.floor(Math.random() * tab.length);
    return tab[index];
}

/**
 * Retourne 1 si la partie est finie sinon retourne 0
 * @param {Number} nombre
 * @param {Array<boolean>} tab
 * @returns {Number}
 */
function partieFinie(nombre, tab) {
    if (!tab.includes(false) || nombre === 9) {
        return 1;
    } else {
        return 0;
    }
}

/**
 * Affiche le mot avec les lettres trouvées et les lettres non trouvées remplacées par des '-'
 * @param {String} chaine
 * @param {Array} tab
 */
function afficherMot(chaine, tab) {
    let motAffiche = "";
    for (let i = 0; i < chaine.length; i++) {
        if (tab[i]) {
            motAffiche += chaine[i];
        } else {
            motAffiche += "-";
        }
    }
    // console.log(motAffiche);
    return motAffiche;
}

/**
 * Vérifie si la lettre est dans le mot
 * @param {String} chaine
 * @param {String} lettre
 * @returns {Boolean}
 */
function verifLettre(chaine, lettre) {
    if (chaine.includes(lettre)) {
        message.innerHTML = "La lettre (" + lettre + ") est dans le mot. Il vous reste " + (9 - nbRepNOK) + " essais.";
        return true;
    } else {
        nbRepNOK++;
        message.innerHTML = "La lettre (" + lettre + ") n'est pas dans le mot. Il vous reste " + (9 - nbRepNOK) + " essais.";
        indexImage++;
        image.setAttribute("src", "./images/" + indexImage + ".png");
        return false;
    }
}

/**
 * Ajoute la lettre dans le tableau de vérification
 * @param {Array<boolean>} tab
 * @param {String} chaine
 * @param {String} lettre
 */
function ajoutLettre(tab, chaine, lettre) {
    for (let i = 0; i < chaine.length; i++) {
        if (chaine[i] === lettre) {
            tab[i] = true;
        }
    }
}

/**
 * Affiche le message de fin de partie
 * @param {Number} nombre
 * @param {String} chaine
 */
function epilogue(nombre, chaine) {
    if (nombre !== 9) {
        message.innerHTML = "Bravo, vous avez gagné avec " + (9 - nombre) + " essais restant!";
        image.setAttribute("src", "./images/win.png");
    } else {
        message.innerHTML = "Dommage, vous avez perdu ! Le mot était : " + chaine;
    }
}

function gererClic(event) {
    lettreCliquee = event.target.textContent.toLowerCase();

    // désactiver le bouton cliqué
    event.target.disabled = true;

    // Test de la lettre si dans le mot
    if (verifLettre(mot, lettreCliquee)) {
        // Ajout de la lettre dans le tableau de vérification
        ajoutLettre(tVerif, mot, lettreCliquee);
    }
    // Affichage du mot à deviner
    document.getElementById("par-board").innerHTML = afficherMot(mot, tVerif);
    // Test de fin de partie
    if (partieFinie(nbRepNOK, tVerif) === 1) {
        // Epilogue
        epilogue(nbRepNOK, mot);
        // désactiver tous les boutons
        let buttons = document.querySelectorAll("#keyboard > button");
        buttons.forEach((button) => (button.disabled = true));
    }
}
