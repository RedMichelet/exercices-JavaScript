//  on va écrire la fonction prochainId(liste)
function prochainId(liste){
    if (liste.length === 0) {
        return 1;
    } else {
        let maxId = liste[0].id;
        for (let i = 1; i < liste.length; i++) {
            let temp = liste[i].id;
            if (maxId < temp) {
                maxId = temp;
            }   
        }
        return maxId + 1;
    }   
}
    console.log(prochainId(produits));

// on va écrire la fonction ajouterProduit(liste, nom, prix, quantite, categorie)
// on va d'abord créer la fonction validerProduit(nom, prix, quantite)
function validerProduit(nom, prix, quantite, categorie){
    let nomProduit = nom.trim();
    let categorieProduit = categorie.trim();
    
    if (nomProduit.length < 2) {
        return "Erreur: nom doit au moins 2 caractères";
    } else if(prix <= 0) {
        return "Erreur: prix doit être supérieur à 0";
    }else if(quantite < 0){
        return "Erreur: quantité doit être supérieur ou égal à 0";
    }else if(categorieProduit.length < 3){
        return "Erreur: catégorie doit au moins 2 caractères";
    }
}

function ajouterProduit(liste, nom, prix, quantite, categorie){
    validerProduit(nom, prix, quantite, categorie);
    const produit = {id: prochainId(liste), nom: nom, prix: prix, categorie: categorie};
    liste.push(produit);
    return `""`;
}
console.log(ajouterProduit(produits,"Personal computer", 45000, 9, "informatique"));

// on va écrire la fonction supprimerProduit(liste, id)
function supprimerProduit(liste, id){
    const index = liste.findIndex((x) => x.id === id);
    if (index !== -1) {
        liste.splice(index, 1);
        return true;
    } else {
        return false;
    }
}
console.log(supprimerProduit(produits, 5));
// console.log(produits);
// on va écrire la fonction produitsEnJSON(liste) et produitsDepuisJSON(texte)
function produitsEnJSON(liste){
    return JSON.stringify(liste);
}
function produitsDepuisJSON(texte){
    try {
        return JSON.parse(texte)
    } catch (erreur) {
        return [];
    }
}
console.log(produitsDepuisJSON(produitsEnJSON(produits)));
;