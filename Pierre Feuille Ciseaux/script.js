window.onload = function () {
    const SCORE_MAX = 5;
    let choixPossibles = ["pierre", "feuille", "ciseaux"];
    let scoreJoueur = 0;
    let scoreOrdi = 0;
    let manche = 0;
    let partieTerminee = false;

    let elScoreJoueur = document.getElementById("score-joueur");
    let elScoreOrdi = document.getElementById("score-ordi");
    let elNumManche = document.getElementById("num-manche");
    let elAffichageJoueur = document.getElementById("affichage-joueur");
    let elAffichageOrdi = document.getElementById("affichage-ordi");
    let elMessage = document.getElementById("message-resultat");
    let elHistorique = document.getElementById("liste-historique");

    function choixOrdinateur() {
        let index = Math.floor(Math.random() * 3);
        return choixPossibles[index];
    }

    function ajouterHistorique(numero, j, o, res) {
        let li = document.createElement("li");
        let texte = document.createTextNode("Manche " + numero + " : " + j + " vs " + o + " -> " + res);
        li.appendChild(texte);
        elHistorique.appendChild(li);
    }

    function jouerManche(choixJoueur) {
        if (partieTerminee) {
            return;
        }

        let choixOrdi = choixOrdinateur();
        manche++;

        elAffichageJoueur.innerHTML = choixJoueur;
        elAffichageOrdi.innerHTML = choixOrdi;

        let resultatTexte = "";

        if (choixJoueur == choixOrdi) {
            resultatTexte = "Égalité";
            elMessage.style.color = "#ffd166";
        } else if (
            (choixJoueur == "pierre" && choixOrdi == "ciseaux") ||
            (choixJoueur == "feuille" && choixOrdi == "pierre") ||
            (choixJoueur == "ciseaux" && choixOrdi == "feuille")
        ) {
            resultatTexte = "Gagné";
            scoreJoueur++;
            elMessage.style.color = "#27f29e";
        } else {
            resultatTexte = "Perdu";
            scoreOrdi++;
            elMessage.style.color = "#ff4f6d";
        }

        elScoreJoueur.innerHTML = scoreJoueur;
        elScoreOrdi.innerHTML = scoreOrdi;
        elNumManche.innerHTML = manche;
        elMessage.innerHTML = resultatTexte;

        ajouterHistorique(manche, choixJoueur, choixOrdi, resultatTexte);

        if (scoreJoueur == SCORE_MAX || scoreOrdi == SCORE_MAX) {
            partieTerminee = true;
            if (scoreJoueur == SCORE_MAX) {
                elMessage.innerHTML = "Bravo ! Tu gagnes la partie !";
            } else {
                elMessage.innerHTML = "L'ordinateur gagne la partie !";
            }
        }
    }

    function reinitialiser() {
        scoreJoueur = 0;
        scoreOrdi = 0;
        manche = 0;
        partieTerminee = false;

        elScoreJoueur.innerHTML = "0";
        elScoreOrdi.innerHTML = "0";
        elNumManche.innerHTML = "0";
        elAffichageJoueur.innerHTML = "?";
        elAffichageOrdi.innerHTML = "?";
        elMessage.innerHTML = "Fais ton premier coup !";
        elMessage.style.color = "#ffd166";
        elHistorique.innerHTML = "";
    }

    document.getElementById("btn-pierre").onclick = function () {
        jouerManche("pierre");
    };
    document.getElementById("btn-feuille").onclick = function () {
        jouerManche("feuille");
    };
    document.getElementById("btn-ciseaux").onclick = function () {
        jouerManche("ciseaux");
    };
    document.getElementById("btn-reset").onclick = function () {
        reinitialiser();
    };
};
