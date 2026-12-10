function verifierSaisie() {
    let nom = document.getElementById("nom").value;
    let regexNom = /^[a-zA-Z]{1,}$/;
    let prenom = document.getElementById("prenom").value;
    let regexPrenom = /^[a-zA-Z]{1,}$/;
    let mail = document.getElementById("mail").value;
    let regexMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let Tel = document.getElementById("Tel").value;
    let regexTel = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/g;
    let message = document.getElementById("messageErreur");
    const canvas = document.getElementById('captchaCanvas');
    const ctx = canvas.getContext('2d');
    const refreshBtn = document.getElementById('refreshBtn');
    const validateBtn = document.getElementById('validateBtn');
    const userInput = document.getElementById('userInput');
    let currentCaptcha = '';


    /**
 * Génère une chaîne de caractères aléatoire sans caractères ambigus.
 *
 * @returns {string} Le texte généré.
 */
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


    function drawCaptcha() {
        currentCaptcha = generateRandomText();

        // Fond
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Lignes de bruit aléatoires
        for (let i = 0; i < 4; i++) {
            ctx.strokeStyle = `rgb(${Math.random() * 150}, ${Math.random() * 150}, ${Math.random() * 150})`;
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
            ctx.fillStyle = `rgb(${Math.random() * 100}, ${Math.random() * 100}, ${Math.random() * 100})`;
            ctx.fillText(char, 0, 0);
            ctx.restore();
        }

        if (!regexNom.test(nom)) {
            message.textContent = "Entrez un nom.";
        } else if (!regexPrenom.test(prenom)) {
            message.textContent = "Entrez un prenom.";
        } else if (!regexMail.test(mail)) {
            message.textContent = "Entrez une adresse mail valide.";
        } else if (!regexTel.test(Tel)) {
            message.textContent = "Entrez un numéro de téléphone valide.";
        } else {
            alert("Connexion reussie");
            location.href = "admin.html";
        }

        function validateCaptcha() {
            if (userInput.value.trim().toUpperCase() === currentCaptcha) {
                captchaOk = true;
                message.textContent = 'Captcha valide';
                message.style.color = 'green';
                // Envoie le formulaire : onsubmit revérifie les coordonnées avant l'envoi réel
                document.getElementById('formContact').requestSubmit();
            } else {
                captchaOk = false;
                message.textContent = 'Captcha incorrect, réessayez';
                message.style.color = 'red';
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
                document.getElementById('messageErreur').textContent = 'Veuillez valider le captcha avant d\'envoyer le message';
                return false;
            }
            return true;
        }


        // Initialisation (seulement sur la page qui contient le captcha)
        if (canvas) {
            drawCaptcha();
            refreshBtn.addEventListener('click', function () {
                captchaOk = false;
                userInput.value = '';
                message.textContent = '';
                drawCaptcha();
            });
            validateBtn.addEventListener('click', validateCaptcha);
        }

    }
}
