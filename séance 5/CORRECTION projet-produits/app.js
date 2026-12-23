// 1. Initialisation au chargement
afficherTableau();

// 2. Soumission du formulaire (Ajout ou Modification)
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
        form.reset();
    }

    afficherTableau();
});

// 3. Délégation d'événements sur le conteneur du tableau (Modifier / Supprimer)
zoneTableau.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);
    if (!id) return;

    if (e.target.classList.contains("btn-modifier")) {
        const produit = trouverProduitParId(id);
        if (produit) {
            idProduitEnModification = produit.id;
            activerModeModification(produit);
        }
    }

    if (e.target.classList.contains("btn-supprimer")) {
        const produit = trouverProduitParId(id);
        if (produit && confirm(`Vous êtes sûr de supprimer : "${produit.nom}" ?`)) {
            supprimerProduit(id);
            if (idProduitEnModification === id) {
                quitterModeModification();
            }
            afficherTableau();
        }
    }
});

// 4. Bouton Annuler la modification
btnAnnuler.addEventListener("click", () => {
    if (confirm("Êtes-vous sûr d'annuler la modification ?")) {
        quitterModeModification();
        resultat.textContent = "";
    }
});

// 5. Filtrage et recherche en temps réel
select.addEventListener("change", afficherTableau);
search.addEventListener("input", afficherTableau);