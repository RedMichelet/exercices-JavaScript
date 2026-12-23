// Sélecteurs DOM
const titreFormulaire = document.querySelector("#form-container h2");
const boutonSubmit = document.querySelector("#idBtn");
const btnAnnuler = document.querySelector("#btnAnnuler");
const select = document.querySelector("#select-categorie");
const form = document.querySelector("#form-produit");
const resultat = document.querySelector("#resultat");
const search = document.querySelector("#search");
const compteur = document.querySelector("#compteur span");
const zoneTableau = document.getElementById("array-container");

function createCase(balise, texte) {
    const cellule = document.createElement(balise);
    cellule.textContent = texte;
    return cellule;
}

function createTable(donnees) {
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const trh = document.createElement("tr");

    const titres = donnees.length > 0 ? Object.keys(donnees[0]) : [];
    for (const titre of titres) {
        trh.appendChild(createCase("th", titre));
    }
    trh.append(createCase("th", "Action"));
    thead.appendChild(trh);

    const tbody = document.createElement("tbody");
    donnees.forEach(produit => {
        const trb = document.createElement("tr");

        Object.values(produit).forEach((valeur, index) => {
            const balise = index === 1 ? "th" : "td";
            trb.append(createCase(balise, valeur));
        });

        // Création des boutons avec attributs data-* pour la délégation d'événements
        const btnModifier = document.createElement("button");
        btnModifier.textContent = "Modifier";
        btnModifier.classList.add("btn-modifier");
        btnModifier.dataset.id = produit.id;

        const btnSupprimer = document.createElement("button");
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.classList.add("btn-supprimer");
        btnSupprimer.dataset.id = produit.id;

        const tdAction = document.createElement("td");
        tdAction.append(btnModifier, btnSupprimer);
        trb.appendChild(tdAction);

        trb.classList.add(produit.quantite === 0 ? "rupture" : "produit");
        tbody.appendChild(trb);
    });

    const tfoot = document.createElement("tfoot");
    const trf = document.createElement("tr");
    const cageA = createCase("th", "VALEUR TOTAL DU STOCK : ");
    const cageB = createCase("td", VALEURTOTAL(donnees));
    cageA.colSpan = titres.length > 1 ? titres.length - 1 : 1;
    trf.append(cageA, cageB);
    tfoot.appendChild(trf);

    table.append(thead, tbody, tfoot);
    return table;
}

function actualiserCategories() {
    const valeurActuelle = select.value;
    select.innerHTML = `
        <option value="" disabled></option>
        <option value="Tous">Tous</option>
    `;

    const categories = categorieSansRepetition();
    for (const categorie of categories) {
        const option = document.createElement("option");
        option.value = categorie;
        option.textContent = categorie;
        select.appendChild(option);
    }

    if (categories.includes(valeurActuelle) || valeurActuelle === "Tous") {
        select.value = valeurActuelle;
    }
}

function afficherTableau() {
    const produitsFiltres = filtrerProduits(select.value, search.value);
    zoneTableau.style.display = "block";

    if (produitsFiltres.length === 0) {
        const messageVide = document.createElement("p");
        messageVide.classList.add("message-vide");
        messageVide.textContent = produits.length === 0
            ? "Aucun produit enregistré dans le stock."
            : "Aucun produit trouvé pour cette recherche.";
        zoneTableau.replaceChildren(messageVide);
    } else {
        zoneTableau.replaceChildren(createTable(produitsFiltres));
    }

    compteur.textContent = compteurResultat(produitsFiltres);
    actualiserCategories();
}

function effacerErreurs() {
    document.querySelectorAll(".erreur").forEach(err => {
        err.textContent = "";
    });
}

function activerModeModification(produit) {
    document.querySelector("#produit").value = produit.nom;
    document.querySelector("#prix").value = produit.prix;
    document.querySelector("#quantite").value = produit.quantite;
    document.querySelector("#categorie").value = produit.categorie;

    titreFormulaire.textContent = "MODIFIER LE PRODUIT :";
    boutonSubmit.textContent = "Mettre à jour";
    btnAnnuler.style.display = "block";
    effacerErreurs();
    resultat.textContent = "";
    document.querySelector("#produit").focus();
}

function quitterModeModification() {
    idProduitEnModification = null;
    titreFormulaire.textContent = "AJOUT PRODUIT :";
    boutonSubmit.textContent = "Ajout";
    btnAnnuler.style.display = "none";
    effacerErreurs();
    form.reset();
}