/**
 * Vérifications côté navigateur des formulaires (confort de l'utilisateur).
 * Elles ne remplacent jamais les vérifications côté serveur.
 *
 * Toutes les fonctions sont au niveau global pour pouvoir être appelées depuis
 * le HTML (onsubmit, onclick). Le captcha est initialisé au chargement de la page.
 */

// Vérifie qu'un mail a un format valide
function mailValide(mail) {
    let regexMail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
    return mail.length <= 100 && regexMail.test(mail);
}

// Vérifie qu'un numéro de téléphone français est valide
function telephoneValide(telephone) {
    // On enlève les espaces, points, tirets et parenthèses avant de vérifier
    let numero = telephone.replace(/[\s.\-()]/g, "");
    let regexTel = /^(0|\+33|0033)[1-9][0-9]{8}$/;
    return regexTel.test(numero);
}

// Vérifie les coordonnées du formulaire
// Retourne true si tout est correct (le formulaire est envoyé), false sinon (l'envoi est bloqué)
function verifierCoordonnees() {
    let nom = document.getElementById("nom").value.trim();
    let prenom = document.getElementById("prenom").value.trim();
    let mail = document.getElementById("mail").value.trim();
    let telephone = document.getElementById("telephone").value.trim();
    let message = document.getElementById("messageErreur");

    // On vide le message précédent
    message.textContent = "";

    // Nom et prénom : lettres, espace, tiret ou apostrophe, 2 à 50 caractères
    let regexNom = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'’ -]{1,49}$/;
    if (!regexNom.test(nom)) {
        message.textContent = "Le nom n'est pas valide (lettres, espace, tiret ou apostrophe, 2 à 50 caractères)";
        return false;
    }
    if (!regexNom.test(prenom)) {
        message.textContent = "Le prénom n'est pas valide (lettres, espace, tiret ou apostrophe, 2 à 50 caractères)";
        return false;
    }

    // Le mail est facultatif : on ne le vérifie que s'il est rempli
    if (mail !== "" && !mailValide(mail)) {
        message.textContent = "L'adresse e-mail n'est pas valide";
        return false;
    }

    // Le téléphone est facultatif : on ne le vérifie que s'il est rempli
    if (telephone !== "" && !telephoneValide(telephone)) {
        message.textContent = "Le numéro de téléphone n'est pas valide (format français attendu)";
        return false;
    }

    return true;
}

// Vérifie le mot de passe : 12 caractères minimum, une minuscule, une majuscule,
// un chiffre, un caractère spécial et les deux saisies identiques
function verifierMotDePasse() {
    let pseudo = document.getElementById("pseudo").value.trim();
    let mdp = document.getElementById("mdp").value;
    let mdp2 = document.getElementById("mdp2").value;
    let message = document.getElementById("messageErreur");

    message.textContent = "";

    if (mdp.length < 12) {
        message.textContent = "Le mot de passe doit contenir au moins 12 caractères";
    } else if (!/[a-z]/.test(mdp)) {
        message.textContent = "Le mot de passe doit contenir une minuscule";
    } else if (!/[A-Z]/.test(mdp)) {
        message.textContent = "Le mot de passe doit contenir une majuscule";
    } else if (!/[0-9]/.test(mdp)) {
        message.textContent = "Le mot de passe doit contenir un chiffre";
    } else if (!/[^A-Za-z0-9]/.test(mdp)) {
        message.textContent = "Le mot de passe doit contenir un caractère spécial";
    } else if (pseudo !== "" && mdp.toLowerCase().includes(pseudo.toLowerCase())) {
        message.textContent = "Le mot de passe ne doit pas contenir le pseudo";
    } else if (mdp !== mdp2) {
        message.textContent = "Les deux mots de passe ne sont pas identiques";
    }

    // true si aucun message d'erreur n'a été affiché
    return message.textContent === "";
}

// ---------------------------------------------------------------
// Captcha du formulaire de contact
// ---------------------------------------------------------------

let captchaOk = false;     // devient true quand le captcha a été validé
let currentCaptcha = '';   // texte actuellement affiché dans le canvas

// Génère une chaîne aléatoire de 6 caractères, sans caractères ambigus
function generateRandomText() {
    const caracteres = 'ACDEFGHJKMNPQRTUVWXY346789';
    const longueur = 6;
    const aleatoire = new Uint32Array(longueur);
    crypto.getRandomValues(aleatoire); // plus imprévisible que Math.random()
    let texte = '';
    for (let i = 0; i < longueur; i++) {
        texte += caracteres[aleatoire[i] % caracteres.length];
    }
    return texte;
}

// Dessine le captcha dans le canvas
function drawCaptcha() {
    const canvas = document.getElementById('captchaCanvas');
    if (!canvas) {
        return; // page sans captcha
    }
    const ctx = canvas.getContext('2d');
    currentCaptcha = generateRandomText();

    // Fond
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Lignes de bruit aléatoires
    for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = `rgb(${Math.floor(Math.random() * 150)}, ${Math.floor(Math.random() * 150)}, ${Math.floor(Math.random() * 150)})`;
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }

    // Rendu caractère par caractère avec rotation et décalage
    const startX = 20;
    const spacing = 28;
    ctx.textBaseline = 'middle';
    for (let i = 0; i < currentCaptcha.length; i++) {
        const char = currentCaptcha[i];
        const x = startX + i * spacing;
        const y = canvas.height / 2 + (Math.random() * 10 - 5);
        const angle = (Math.random() * 40 - 20) * (Math.PI / 180);

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.font = `bold ${26 + Math.floor(Math.random() * 6)}px sans-serif`;
        ctx.fillStyle = `rgb(${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 100)}, ${Math.floor(Math.random() * 100)})`;
        ctx.fillText(char, 0, 0);
        ctx.restore();
    }
}

// Vérifie le texte saisi : si le captcha est bon, le formulaire est envoyé
function validateCaptcha() {
    const userInput = document.getElementById('userInput');
    const messageCaptcha = document.getElementById('message');

    if (userInput.value.trim().toUpperCase() === currentCaptcha) {
        captchaOk = true;
        messageCaptcha.textContent = 'Captcha valide';
        messageCaptcha.style.color = 'green';
        // Envoie le formulaire : onsubmit revérifie les coordonnées avant l'envoi réel
        const formulaire = document.getElementById('formContact');
        if (formulaire) {
            formulaire.requestSubmit();
        }
    } else {
        captchaOk = false;
        messageCaptcha.textContent = 'Captcha incorrect, réessayez';
        messageCaptcha.style.color = 'red';
        userInput.value = '';
        drawCaptcha();
    }
}

// Appelée à l'envoi du formulaire de contact : coordonnées valides ET captcha validé
function verifierFormulaireContact() {
    if (!verifierCoordonnees()) {
        return false;
    }
    if (!captchaOk) {
        document.getElementById('messageErreur').textContent = "Veuillez valider le captcha avant d'envoyer le message";
        return false;
    }
    return true;
}

// Initialisation au chargement de la page (seulement si la page contient le captcha)
document.addEventListener('DOMContentLoaded', function () {
    const canvas = document.getElementById('captchaCanvas');
    if (!canvas) {
        return;
    }

    drawCaptcha();

    document.getElementById('refreshBtn').addEventListener('click', function () {
        captchaOk = false;
        document.getElementById('userInput').value = '';
        document.getElementById('message').textContent = '';
        drawCaptcha();
    });

    document.getElementById('validateBtn').addEventListener('click', validateCaptcha);
});