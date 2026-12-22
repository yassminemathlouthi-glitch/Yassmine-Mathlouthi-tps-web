window.onload = function () {
    // 1. Mode sombre / clair
    let modeSombre = false;
    let btnTheme = document.getElementById("btn-theme");
    let blocs = document.getElementsByClassName("bloc-cv");

    btnTheme.onclick = function () {
        if (!modeSombre) {
            document.body.style.backgroundColor = "#1a1f1e";
            document.body.style.color = "#f0f4f3";
            for (let i = 0; i < blocs.length; i++) {
                blocs[i].style.backgroundColor = "#242c2a";
                blocs[i].style.color = "#f0f4f3";
            }
            btnTheme.innerHTML = "Mode clair";
            modeSombre = true;
        } else {
            document.body.style.backgroundColor = "#f6f4ef";
            document.body.style.color = "#1c1e1d";
            for (let i = 0; i < blocs.length; i++) {
                blocs[i].style.backgroundColor = "#ffffff";
                blocs[i].style.color = "#1c1e1d";
            }
            btnTheme.innerHTML = "Mode sombre";
            modeSombre = false;
        }
    };

    // 2. Affichage des niveaux de compétences
    let btnComp = document.getElementById("btn-afficher-comp");
    btnComp.onclick = function () {
        document.getElementById("barre-html").style.width = "90%";
        document.getElementById("barre-css").style.width = "85%";
        document.getElementById("barre-js").style.width = "75%";
        document.getElementById("barre-git").style.width = "80%";
    };

    // 3. Bouton retour en haut
    document.getElementById("btn-haut").onclick = function () {
        window.scrollTo(0, 0);
    };

    // 4. Validation du formulaire de contact
    let form = document.getElementById("form-contact");
    form.onsubmit = function () {
        let nom = document.getElementById("c-nom").value;
        let email = document.getElementById("c-email").value;
        let msg = document.getElementById("c-msg").value;

        let errNom = document.getElementById("c-err-nom");
        let errEmail = document.getElementById("c-err-email");
        let errMsg = document.getElementById("c-err-msg");
        let conf = document.getElementById("c-confirmation");

        errNom.innerHTML = "";
        errEmail.innerHTML = "";
        errMsg.innerHTML = "";
        conf.innerHTML = "";

        let valide = true;

        if (nom == "" || nom.length < 3) {
            errNom.innerHTML = "Veuillez saisir votre nom.";
            valide = false;
        }

        if (email == "" || email.indexOf("@") == -1) {
            errEmail.innerHTML = "Veuillez saisir une adresse e-mail valide.";
            valide = false;
        }

        if (msg == "" || msg.length < 10) {
            errMsg.innerHTML = "Veuillez écrire un message (au moins 10 caractères).";
            valide = false;
        }

        if (valide) {
            conf.innerHTML = "Merci " + nom + ", votre message a bien été envoyé !";
            form.reset();
        }

        return false;
    };
};
