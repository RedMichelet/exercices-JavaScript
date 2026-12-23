const CLE_STOCKAGE = "produits-v1";

function sauvegarderProduits() {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(produits));
}

function chargerLocalStorage() {
    const items = localStorage.getItem(CLE_STOCKAGE);
    return items ? JSON.parse(items) : [];
}

// État de l'application
const produits = chargerLocalStorage();
let idProduitEnModification = null;

// --- Règles métier et calculs ---

function VALEURTOTAL(donnees) {
    let val = 0;
    for (const produit of donnees) {
        val += produit.prix * produit.quantite;
    }
    return val;
}

function validerProduit(donnees) {
    const erreurs = {};
    if (donnees.produit.trim().length < 2) {
        erreurs.produit = "Le nom de produit doit contenir au moins 2 caractères.";
    }
    if (Number.isNaN(donnees.prix) || donnees.prix <= 0) {
        erreurs.prix = "Le prix de produit est invalide.";
    }
    if (!Number.isInteger(donnees.quantite) || donnees.quantite < 0) {
        erreurs.quantite = "La quantité de produit est invalide.";
    }
    if (donnees.categorie.trim().length < 2) {
        erreurs.categorie = "La catégorie de produit doit contenir au moins 2 caractères.";
    }
    return erreurs;
}

function ajoutProduit(produit) {
    const idProduit = produits.length > 0 ? Math.max(...produits.map(p => p.id)) + 1 : 1;
    produits.push({
        id: idProduit,
        nom: produit.produit.trim(),
        prix: produit.prix,
        quantite: produit.quantite,
        categorie: produit.categorie.trim()
    });
    sauvegarderProduits();
    return "";
}

function supprimerProduit(id) {
    const index = produits.findIndex(x => x.id === id);
    if (index !== -1) {
        produits.splice(index, 1);
        sauvegarderProduits();
    }
}

function modifierProduit(id, nouvellesDonnees) {
    const index = produits.findIndex(x => x.id === id);
    if (index !== -1) {
        produits[index] = {
            ...produits[index],
            nom: nouvellesDonnees.produit.trim(),
            prix: nouvellesDonnees.prix,
            quantite: nouvellesDonnees.quantite,
            categorie: nouvellesDonnees.categorie.trim()
        };
        sauvegarderProduits();
    }
}

function trouverProduitParId(id) {
    return produits.find(p => p.id === id);
}

function categorieSansRepetition() {
    const allCategories = produits.map(x => x.categorie);
    return [...new Set(allCategories)];
}

function filtrerProduits(categorie, texteRecherche) {
    const rechercheNettoyee = texteRecherche.toLowerCase().trim();
    return produits.filter(produit => {
        const correspondCategorie = (categorie === "Tous" || categorie === "") || 
                                    produit.categorie.toLowerCase() === categorie.toLowerCase();
        const correspondNom = produit.nom.toLowerCase().includes(rechercheNettoyee);
        return correspondCategorie && correspondNom;
    });
}

function compteurResultat(liste) {
    return liste.length;
}