window.onload = function () {
    let unitesParCategorie = {
        longueur: ["m", "km", "cm", "mm"],
        masse: ["kg", "g", "mg", "t"],
        temperature: ["C", "F", "K"]
    };

    let selectCategorie = document.getElementById("categorie");
    let champValeur = document.getElementById("valeur");
    let selectDepart = document.getElementById("unite-depart");
    let selectArrivee = document.getElementById("unite-arrivee");
    let btnInverser = document.getElementById("btn-inverser");
    let btnConvertir = document.getElementById("btn-convertir");
    let messageErreur = document.getElementById("message-erreur");
    let resultatValeur = document.getElementById("resultat-valeur");

    function remplirUnites() {
        let cat = selectCategorie.value;
        let liste = unitesParCategorie[cat];

        selectDepart.innerHTML = "";
        selectArrivee.innerHTML = "";

        for (let i = 0; i < liste.length; i++) {
            let opt1 = document.createElement("option");
            opt1.value = liste[i];
            opt1.innerHTML = liste[i];
            selectDepart.appendChild(opt1);

            let opt2 = document.createElement("option");
            opt2.value = liste[i];
            opt2.innerHTML = liste[i];
            selectArrivee.appendChild(opt2);
        }

        if (liste.length > 1) {
            selectArrivee.selectedIndex = 1;
        }
    }

    function convertirLongueur(valeur, dep, arr) {
        let facteurs = {
            m: 1,
            km: 1000,
            cm: 0.01,
            mm: 0.001
        };
        let enMetres = valeur * facteurs[dep];
        return enMetres / facteurs[arr];
    }

    function convertirMasse(valeur, dep, arr) {
        let facteurs = {
            kg: 1,
            g: 0.001,
            mg: 0.000001,
            t: 1000
        };
        let enKg = valeur * facteurs[dep];
        return enKg / facteurs[arr];
    }

    function convertirTemperature(valeur, dep, arr) {
        if (dep == arr) {
            return valeur;
        }

        let enCelsius = valeur;
        if (dep == "F") {
            enCelsius = (valeur - 32) * 5 / 9;
        } else if (dep == "K") {
            enCelsius = valeur - 273.15;
        }

        if (arr == "C") {
            return enCelsius;
        } else if (arr == "F") {
            return (enCelsius * 9 / 5) + 32;
        } else {
            return enCelsius + 273.15;
        }
    }

    function effectuerConversion() {
        let texte = champValeur.value;
        messageErreur.innerHTML = "";

        if (texte == "" || isNaN(texte)) {
            messageErreur.innerHTML = "Veuillez saisir une valeur numérique valide.";
            resultatValeur.innerHTML = "-";
            return;
        }

        let valeur = Number(texte);
        let cat = selectCategorie.value;
        let dep = selectDepart.value;
        let arr = selectArrivee.value;
        let res = 0;

        if (cat == "longueur") {
            res = convertirLongueur(valeur, dep, arr);
        } else if (cat == "masse") {
            res = convertirMasse(valeur, dep, arr);
        } else {
            res = convertirTemperature(valeur, dep, arr);
        }

        let arrondi = Math.round(res * 1000) / 1000;
        resultatValeur.innerHTML = valeur + " " + dep + " = " + arrondi + " " + arr;
    }

    selectCategorie.onchange = function () {
        remplirUnites();
        if (champValeur.value != "") {
            effectuerConversion();
        }
    };

    btnInverser.onclick = function () {
        let temp = selectDepart.value;
        selectDepart.value = selectArrivee.value;
        selectArrivee.value = temp;
        if (champValeur.value != "") {
            effectuerConversion();
        }
    };

    btnConvertir.onclick = function () {
        effectuerConversion();
    };

    selectDepart.onchange = function () {
        if (champValeur.value != "") {
            effectuerConversion();
        }
    };

    selectArrivee.onchange = function () {
        if (champValeur.value != "") {
            effectuerConversion();
        }
    };

    remplirUnites();
};
