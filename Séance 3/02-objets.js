const produit = {
  id: 1,
  nom: "Cahier A4",
  prix: 2500,
  quantite: 40,
  decrire() {
    return `${this.nom} : ${this.prix} Ar (stock : ${this.quantite})`;
  }
};

console.log(produit.nom);          // "Cahier A4"  (notation pointée)
console.log(produit["prix"]);      // 2500         (notation à crochets)
const cle = "quantite";
console.log(produit[cle]);         // 40           (clé dans une variable)

produit.prix = 2700;               // modification
produit.categorie = "papeterie";   // ajout
console.log(produit.decrire());    // "Cahier A4 : 2700 Ar (stock : 40)"

delete produit.quantite;           // suppression
console.log(produit.quantite);     // undefined
console.log(Object.keys(produit)); // ["id","nom","prix","categorie","decrire"]

// Comparaison d'objets : par référence
// console.log({ a: 1 } === { a: 1 });  // false (deux objets distincts)
const autre = produit;
console.log(autre === produit);      // true  (même objet)