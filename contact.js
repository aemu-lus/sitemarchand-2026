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
 * @param {number} length - La longueur souhaitée du CAPTCHA (6 par défaut).
 * @returns {string} Le texte généré.
 */
    function generateRandomText(length = 6) {
        // Alphabet excluant : 0, O, 1, I, l, 2, Z, 5, S, 8, B
        const allowedChars = 'ACDEFGHJKLMNPQRTUVWXY34679abcdefghijkmnopqrstuvwxyz';
        let result = '';

        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * allowedChars.length);
            result += allowedChars[randomIndex];
        }

        return result;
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

    }
}
