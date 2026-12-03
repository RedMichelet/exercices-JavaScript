const produit = { id: 1, nom: "Cahier A4", prix: 2500, enStock: true };

const texte = JSON.stringify(produit);
console.log(texte);          // {"id":1,"nom":"Cahier A4","prix":2500,"enStock":true}
console.log(typeof texte);   // "string"
console.log(JSON.stringify(produit, null, 2));   // version indentée, lisible

const objet = JSON.parse(texte);
console.log(objet.nom);      // "Cahier A4"

// Ce que JSON ne conserve pas
const special = { a: 1, b: undefined, f() { return 1; } };
console.log(JSON.stringify(special));            // {"a":1}

console.log(JSON.stringify([1, "a", true, null])); // [1,"a",true,null]

// JSON invalide : try/catch évite l'arrêt du programme
const invalide = "{ nom: 'Stylo', prix: 500, }";
try {
  JSON.parse(invalide);
  console.log("Cette ligne ne s'exécute pas");
} catch (erreur) {
  console.log("JSON invalide :", erreur.name);   // SyntaxError
}
console.log("Le programme continue.");