// on va écrire la fonction valeurDuStock(liste)
function valeurDuStock(liste){
    if (liste.length != 0) {
        let total = 0;
        liste.forEach(produit => {
        total = total + (produit.prix * produit.quantite);
    });

    return total;
    } else {
       return 0; 
    }
}
console.log(valeurDuStock(produits));
 
// on va écrire la fonction prixMoyen(liste)
function prixMoyen(liste){
    if (liste.length === 0) {
        return 0;
    } else {
        let total = 0;

        liste.forEach(prixProduit => {
            total = total + prixProduit.prix;
        });
        return total/liste.length;
    }
}
console.log(prixMoyen(produits));

// on va écrire la fonction produitLePlusCher(liste) et produitLeMoinsCher(liste)

function produitLePlusCher(liste){
    if (liste.length ===0 ) {
        return undefined;
    } else {
        let produitCher = liste[0].prix
        for (let i = 1; i < liste.length; i++) {
            let temp = liste[i].prix
            if (produitCher < temp) {
                produitCher = temp;
            }
        }
        return liste.filter((x) => x.prix === produitCher);
    }
}
function produitLeMoinsCher(liste){
    if (liste.length ===0 ) {
        return undefined;
    } else {
        let produitMoinsCher = liste[0].prix
        for (let i = 1; i < liste.length; i++) {
            let temp = liste[i].prix
            if (produitMoinsCher > temp) {
                produitMoinsCher = temp;
            }
        }
        return liste.filter((x) => x.prix === produitMoinsCher);
    }
}
console.log(produitLePlusCher(produits));
console.log(produitLeMoinsCher(produits));

// on va écrire la fonction compterRuptures(liste)
function compterRuptures(liste){
    let compteur = 0;
    liste.forEach(produit => {
        if (produit.quantite === 0) {
            compteur++;
        }
    });
  return compteur;
}
console.log(compterRuptures(produits));

// on va écrire la fonction compterParCategorie(liste)
function compterParCategorie(liste){
    const nbrCategorie = {};

      for (let i = 0; i < liste.length; i++) {
        const categorie = liste[i].categorie;

        if (nbrCategorie[categorie]) {
            nbrCategorie[categorie] += 1;
        } else {
            nbrCategorie[categorie] = 1;
        }
    }
    return nbrCategorie;
    }
console.log(compterParCategorie(produits));

// on va écrire la fonction statistiques(liste)
function statistiques(liste){
    return {
        valeurTotale: valeurDuStock(liste),
        prixMoyen: prixMoyen(liste),
        produitLePlusCher: produitLePlusCher(liste),
        produitLeMoinsCher: produitLeMoinsCher(liste),
        ruptures: compterRuptures(liste),
        parCategorie: compterParCategorie(liste)
    };
}
console.log(statistiques(produits));