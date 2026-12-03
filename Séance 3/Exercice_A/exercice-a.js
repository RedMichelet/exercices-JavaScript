// on va ecrire la fonction decrireProduit(p)
function decrireProduit(p) {
    let i = 0;
    const nom = p[i].nom;
    const prix = p[i].prix;
    const stock = p[i].quantite;
    return txt = `"${nom} : ${prix} (stock : ${stock})"`;
}
console.log(decrireProduit(produits));

// on va ecrire la fonction trouverProduitParId(id)
function trouverProduitParId(id) {
    return produit = produits.find((p) => p.id == id);
}
console.log(trouverProduitParId(5));

// on va écrire la fonction rechercherParNom(texte)
function rechercherParNom(texte){
    return produits.filter((p) => p.nom.toLocaleLowerCase().trim().includes(texte.trim().toLocaleLowerCase()));
}
console.log(rechercherParNom("CL   "));

// on va écrire la fonction produitsEnStock()
function produitsEnStock(){
    return produits.filter((p) => p.quantite > 0)
}
console.log(produitsEnStock());

// on va écrire la fonction filtrerParCategorie(categorie)
function filtrerParCategorie(categorie){
    return produits.filter((p) => p.categorie == categorie)
}
console.log(filtrerParCategorie("informatique"));

// on va écrire la fonction filtrerParPrix(min, max)
function filtrerParPrix(min, max){
    return produits.filter((p) => p.prix >= min && p.prix <= max);
}
console.log(filtrerParPrix(1000, 20000));
