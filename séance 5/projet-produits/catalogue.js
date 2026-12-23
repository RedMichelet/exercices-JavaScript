let idProduitEnModification = null;
const titreFormulaire = document.querySelector("#form-container h2");
const boutonSubmit = document.querySelector("#idBtn");
const btnAnnuler = document.querySelector("#btnAnnuler");
const select = document.querySelector("#select-categorie");
const form = document.querySelector("#form-produit");
const resultat = document.querySelector("#resultat");
const search = document.querySelector("#search");
const compteur = document.querySelector("#compteur span");

// fonction qui sauvegarde les produits dans le localStorage
function sauvegardeTaches() {
    sauvegarderTaLocalStorage("produits-v1", produits);
}

// Création d'une cellule à l'aide d'une fonction
function createCase(balise, texte) {
    const cellule = document.createElement(balise);
    cellule.textContent = texte;
    return cellule;
}

// Création d'une balise table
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
        
        const btnModifier = document.createElement("button");
        btnModifier.textContent = "Modifier";
        // un évènement pour bouton modifier
        btnModifier.addEventListener("click", () => {
            document.querySelector("#produit").value = produit.nom;
            document.querySelector("#prix").value = produit.prix;
            document.querySelector("#quantite").value = produit.quantite;
            document.querySelector("#categorie").value = produit.categorie;

            idProduitEnModification = produit.id;
            titreFormulaire.textContent = "MODIFIER LE PRODUIT :";
            boutonSubmit.textContent = "Mettre à jour";
            btnAnnuler.style.display = "block";
            effacerErreurs();
            sauvegardeTaches();
            resultat.textContent = "";

            document.querySelector("#produit").focus();
        });

        const btnSupprimer = document.createElement("button");
        btnSupprimer.textContent = "Supprimer";
        // un évènement pour bouton supprimer
        btnSupprimer.addEventListener("click", () => {
            const msgConfirm = confirm(`Vous êtes sûr de supprimer : "${produit.nom}" ?`);
            if (msgConfirm) {
                supprimerProduit(produit.id);
                afficherTableau();
            }
        });

        Object.values(produit).forEach((valeur, index) => {
            const balise = index === 1 ? "th" : "td";
            trb.append(createCase(balise, valeur));
        });

        const tdAction = document.createElement("td");
        tdAction.append(btnModifier, btnSupprimer);
        trb.appendChild(tdAction);

        if (produit.quantite === 0) {
            trb.classList.add("rupture");
        } else {
            trb.classList.add("produit");
        }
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

// Mise à jour de la liste déroulante des catégories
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

// Fonction afficherTableau()
function afficherTableau() {
    const zoneTableau = document.getElementById("array-container");
    const produitsFiltres = filtrerProduits(select.value, search.value);

    // On garde toujours le conteneur visible
    zoneTableau.style.display = "block";

    if (produitsFiltres.length === 0) {
        const messageVide = document.createElement("p");
        messageVide.classList.add("message-vide");
        
        // Adapte le message selon que le stock est totalement vide ou juste filtré
        messageVide.textContent = produits.length === 0 
            ? "Aucun produit enregistré dans le stock." 
            : "Aucun produit trouvé pour cette recherche.";
            
        zoneTableau.replaceChildren(messageVide);
    } else {
        zoneTableau.replaceChildren(createTable(produitsFiltres));
    }

    compteur.textContent = compteurResultat(produitsFiltres);
    actualiserCategories();
    sauvegardeTaches();
}
// Appel initial au chargement
afficherTableau();

// Effacer les messages d'erreur
function effacerErreurs() {
    document.querySelectorAll(".erreur").forEach(err => {
        err.textContent = "";
    });
}

// Soumission du formulaire (Ajout ou Modification)
form.addEventListener("submit", (e) => {
    e.preventDefault();
    effacerErreurs();

    const donnees = {
        produit: document.querySelector("#produit").value,
        prix: Number(document.querySelector("#prix").value),
        quantite: Number(document.querySelector("#quantite").value),
        categorie: document.querySelector("#categorie").value
    };

    const erreurs = validerProduit(donnees);
    const champsEnErreur = Object.keys(erreurs);

    if (champsEnErreur.length > 0) {
        champsEnErreur.forEach((champ) => {
            document.querySelector(`#erreur-${champ}`).textContent = erreurs[champ];
        });

        document.querySelector(`#${champsEnErreur[0]}`).focus();
        resultat.textContent = "";
        return;
    }
    if (idProduitEnModification !== null) {
        modifierProduit(idProduitEnModification, donnees);
        resultat.textContent = `Produit : "${donnees.produit.trim()}" modifié avec succès.`;
        quitterModeModification();
    } else {
        const messageErreur = ajoutProduit(donnees);
        if (messageErreur !== "") {
            resultat.textContent = messageErreur;
            return;
        }
        resultat.textContent = `Produit : "${donnees.produit.trim()}" enregistré avec succès.`;
    }

    //  vider le formulaire et rafraîchir le tableau !
    form.reset();
    afficherTableau();
});


btnAnnuler.addEventListener("click", () => {
const annulerModification = confirm("Etes vous sûr d'annuler la modificaion?");
if (annulerModification) {
    quitterModeModification();
    resultat.textContent = "";
}
});

// Filtrage par catégorie
select.addEventListener("change",afficherTableau);

// Recherche par nom
search.addEventListener("input", afficherTableau);
