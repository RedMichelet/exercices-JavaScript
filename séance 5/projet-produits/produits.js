// fonction sauvegarderTaLocalStorage(cle, valeur)
function sauvegarderTaLocalStorage(cle, valeur) {
    localStorage.setItem(cle, JSON.stringify(valeur));
}

// fonction chargerLocalStorage()
function chargerLocalStorage() {
    const items = localStorage.getItem("produits-v1");
    return items ? JSON.parse(items) : [];
}
// le tableau qui va contenir les données du localStorate()
const produits = chargerLocalStorage();
/*[
  { id: 1, nom: "Cahier A4",      prix: 2500,  quantite: 40,  categorie: "papeterie" },
  { id: 2, nom: "Stylo bleu",     prix: 500,   quantite: 120, categorie: "papeterie" },
  { id: 3, nom: "Clé USB 32 Go",  prix: 25000, quantite: 15,  categorie: "informatique" },
  { id: 4, nom: "Souris optique", prix: 18000, quantite: 0,   categorie: "informatique" },
  { id: 5, nom: "Classeur",       prix: 4000,  quantite: 25,  categorie: "papeterie" }
];
*/

// function valeurTotal(produits)
const VALEURTOTAL = function (donnees) {
    let val = 0;
    for (const produit of donnees) {
       val +=   produit.prix * produit.quantite;
    }
    return val
}

// function validerProduit(produits)
function validerProduit(donnees){
  const erreurs = {};

  if (donnees.produit.trim().length < 2) {
    erreurs.produit = "Le nom de produit doit contenir au moins 2 caractères.";
  }
  if (Number.isNaN(donnees.prix) || donnees.prix <= 0) {
    erreurs.prix = "Le prix de produit est invalide.";
  }
  if (!Number.isInteger(donnees.quantite) || donnees.quantite < 0) {
    erreurs.quantite = "La quantite de produit est invalide.";
  }
  if (donnees.categorie.trim().length < 2) {
    erreurs.categorie = "La catégorie de produit doit contenir au moins 2 caractères.";
  }
  return erreurs;
}

// fonction ajoutProduit(produit)
function ajoutProduit(produit) {
    const idProduit = produits.length > 0 
        ? Math.max(...produits.map(p => p.id)) + 1 
        : 1;

    produits.push({
        id: idProduit,
        nom: produit.produit.trim(),
        prix: produit.prix,
        quantite: produit.quantite,
        categorie: produit.categorie.trim().toLowerCase()
    });
    return "";
}
// fonction supprimer(id)
function supprimerProduit(id){
  const index = produits.findIndex(x => x.id === id);
  if (index !== -1) {
    produits.splice(index, 1);
    return ""
  }
}

// fonction modifierProduit(id, produit, prix, quantite, categorie)
function modifierProduit(id, nouvellesDonnees){
    const index = produits.findIndex(x => x.id === id);

    if (index !== -1) {
        produits[index] = {
            ...produits[index], // Conserve l'id existant
            nom: nouvellesDonnees.produit.trim(), // Ou 'produit:' selon le nom de votre clé
            prix: nouvellesDonnees.prix,
            quantite: nouvellesDonnees.quantite,
            categorie: nouvellesDonnees.categorie.trim().toLowerCase()
        }
    }
}

// fonction filtrerParCategorie(produits);
// fonction qui retourne des valeurs uniques des catégories
  function categorieSansRepetition() {
    const Allcategories = produits.map(x => x.categorie)
    const categories = [...new Set(Allcategories)];
    return categories;
  }

// fonction pour filtrer les produits selon la catégorie ET le texte recherché
function filtrerProduits(categorie, texteRecherche) {
    const rechercheNettoyee = texteRecherche.toLowerCase().trim();

    return produits.filter(produit => {
        const correspondCategorie = (categorie === "Tous" || categorie === "") 
            || produit.categorie.toLowerCase() === categorie.toLowerCase();
            
        const correspondNom = produit.nom.toLowerCase().includes(rechercheNettoyee);

        return correspondCategorie && correspondNom;
    });
}

// fonction compteurResultat(liste)
function compteurResultat(liste){
  const nbr = liste.length;
  return nbr;
}

// fonction quitterModeModification() pour annuler la modification
function quitterModeModification() {
    idProduitEnModification = null;
    titreFormulaire.textContent = "AJOUT PRODUIT :";
    boutonSubmit.textContent = "Ajout";
    btnAnnuler.style.display = "none";
    effacerErreurs();
    form.reset();
}
