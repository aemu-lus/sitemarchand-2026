<div class="container">
    <h1>Page de contact</h1>
    <div class="row">
        <div class="mb-3">
            <label for="login" class="form-label">Nom :</label>
            <input type="text" class="form-control" id="nom">
        </div>
        <div class="mb-3">
            <label for="text" class="form-label">Prenom :</label>
            <input type="text" class="form-control" id="prenom">
        </div>
        <div class="mb-3">
            <label for="text" class="form-label">Email :</label>
            <input type="text" class="form-control" id="mail">
        </div>
        <div class="mb-3">
            <label for="text" class="form-label">Téléphone :</label>
            <input type="text" class="form-control" id="Tel">
        </div>


        <div id="messageErreur" class="erreur"></div><br>


        <div class="captcha-container">
            <canvas id="captchaCanvas" width="200" height="70"></canvas>
            <button id="refreshBtn" type="button">↻</button>


            <input type="text" id="userInput" placeholder="Entrez le texte" autocomplete="off" />
            <button id="validateBtn" type="button">Valider</button>
            <p id="message"></p>
        </div>
        <script src="contact.js"></script>
    </div>
