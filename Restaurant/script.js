window.onload = function () {
    // 1. Gestion du menu hamburger
    let btnMenu = document.getElementById("btn-menu");
    let navigation = document.getElementById("navigation");
    let menuOuvert = true;

    btnMenu.onclick = function () {
        if (menuOuvert) {
            navigation.style.display = "none";
            menuOuvert = false;
        } else {
            navigation.style.display = "block";
            menuOuvert = true;
        }
    };

    // 2. Validation du formulaire de réservation
    let form = document.getElementById("form-reservation");
    form.onsubmit = function () {
        let nom = document.getElementById("nom").value;
        let date = document.getElementById("date").value;
        let personnes = document.getElementById("personnes").value;

        let errNom = document.getElementById("err-nom");
        let errDate = document.getElementById("err-date");
        let errPersonnes = document.getElementById("err-personnes");
        let confirmation = document.getElementById("message-confirmation");

        errNom.innerHTML = "";
        errDate.innerHTML = "";
        errPersonnes.innerHTML = "";
        confirmation.innerHTML = "";

        let valide = true;

        if (nom == "" || nom.length < 3) {
            errNom.innerHTML = "Veuillez saisir votre nom (au moins 3 caractères).";
            valide = false;
        }

        if (date == "") {
            errDate.innerHTML = "Veuillez choisir une date.";
            valide = false;
        }

        if (personnes == "" || isNaN(personnes) || Number(personnes) < 1 || Number(personnes) > 20) {
            errPersonnes.innerHTML = "Veuillez saisir un nombre entre 1 et 20.";
            valide = false;
        }

        if (valide) {
            confirmation.innerHTML = "Merci " + nom + " ! Table réservée pour " + personnes + " personne(s) le " + date + ".";
            form.reset();
        }

        return false; // Empêche le rechargement de la page
    };
};
