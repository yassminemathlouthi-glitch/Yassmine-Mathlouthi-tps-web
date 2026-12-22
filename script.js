window.onload = function () {
    let taches = [];
    let filtreActuel = "toutes";

    let champTache = document.getElementById("champ-tache");
    let btnAjouter = document.getElementById("btn-ajouter");
    let listeTaches = document.getElementById("liste-taches");
    let compteur = document.getElementById("compteur-taches");
    let messageErreur = document.getElementById("message-erreur");

    let btnToutes = document.getElementById("filtre-toutes");
    let btnActives = document.getElementById("filtre-actives");
    let btnTerminees = document.getElementById("filtre-terminees");

    // Charger depuis localStorage
    let sauvegarde = localStorage.getItem("mes_taches_tp");
    if (sauvegarde != null) {
        taches = JSON.parse(sauvegarde);
    }

    function sauvegarder() {
        localStorage.setItem("mes_taches_tp", JSON.stringify(taches));
    }

    function mettreAJourCompteur() {
        let restantes = 0;
        for (let i = 0; i < taches.length; i++) {
            if (!taches[i].terminee) {
                restantes++;
            }
        }
        compteur.innerHTML = restantes + " tâche(s) restante(s)";
    }

    function afficherTaches() {
        listeTaches.innerHTML = "";

        for (let i = 0; i < taches.length; i++) {
            let tache = taches[i];

            if (filtreActuel == "actives" && tache.terminee) {
                continue;
            }
            if (filtreActuel == "terminees" && !tache.terminee) {
                continue;
            }

            let li = document.createElement("li");
            li.className = "item-tache";

            let texteP = document.createElement("p");
            texteP.className = "texte-tache";
            if (tache.terminee) {
                texteP.className = "texte-tache terminee";
            }
            let noeudTexte = document.createTextNode(tache.texte);
            texteP.appendChild(noeudTexte);

            let btnTerminer = document.createElement("button");
            btnTerminer.type = "button";
            btnTerminer.className = "btn-action btn-terminer";
            btnTerminer.innerHTML = tache.terminee ? "Rétablir" : "Terminée";
            btnTerminer.onclick = (function (index) {
                return function () {
                    taches[index].terminee = !taches[index].terminee;
                    sauvegarder();
                    afficherTaches();
                };
            })(i);

            let btnSupprimer = document.createElement("button");
            btnSupprimer.type = "button";
            btnSupprimer.className = "btn-action btn-supprimer";
            btnSupprimer.innerHTML = "Supprimer";
            btnSupprimer.onclick = (function (index) {
                return function () {
                    taches.splice(index, 1);
                    sauvegarder();
                    afficherTaches();
                };
            })(i);

            li.appendChild(texteP);
            li.appendChild(btnTerminer);
            li.appendChild(btnSupprimer);
            listeTaches.appendChild(li);
        }

        mettreAJourCompteur();
    }

    function ajouterTache() {
        let texte = champTache.value;
        messageErreur.innerHTML = "";

        if (texte == "" || texte.replace(/ /g, "") == "") {
            messageErreur.innerHTML = "Veuillez saisir une tâche valide (non vide).";
            return;
        }

        let nouvelleTache = {
            texte: texte,
            terminee: false
        };

        taches.push(nouvelleTache);
        champTache.value = "";
        sauvegarder();
        afficherTaches();
    }

    function changerFiltre(nouveauFiltre) {
        filtreActuel = nouveauFiltre;
        btnToutes.className = "btn-filtre";
        btnActives.className = "btn-filtre";
        btnTerminees.className = "btn-filtre";

        if (nouveauFiltre == "toutes") {
            btnToutes.className = "btn-filtre actif";
        } else if (nouveauFiltre == "actives") {
            btnActives.className = "btn-filtre actif";
        } else {
            btnTerminees.className = "btn-filtre actif";
        }

        afficherTaches();
    }

    btnAjouter.onclick = function () {
        ajouterTache();
    };

    champTache.onkeydown = function (event) {
        if (event.keyCode == 13) {
            ajouterTache();
        }
    };

    btnToutes.onclick = function () {
        changerFiltre("toutes");
    };
    btnActives.onclick = function () {
        changerFiltre("actives");
    };
    btnTerminees.onclick = function () {
        changerFiltre("terminees");
    };

    afficherTaches();
};
