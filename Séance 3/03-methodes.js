const produits = [
  { id: 1, nom: "Cahier A4",      prix: 2500,  quantite: 40,  categorie: "papeterie" },
  { id: 2, nom: "Stylo bleu",     prix: 500,   quantite: 120, categorie: "papeterie" },
  { id: 3, nom: "Clé USB 32 Go",  prix: 25000, quantite: 15,  categorie: "informatique" },
  { id: 4, nom: "Souris optique", prix: 18000, quantite: 0,   categorie: "informatique" },
  { id: 5, nom: "Classeur",       prix: 4000,  quantite: 25,  categorie: "papeterie" }
];

// forEach : parcourir, sans résultat
produits.forEach((p) => {
  console.log(`${p.nom} : ${p.prix} Ar`);
});

// find : un seul élément
const cle = produits.find((p) => p.id === 3);
console.log(cle);                         // l'objet « Clé USB 32 Go »
console.log(produits.find((p) => p.id === 99));   // undefined

// filter : plusieurs éléments
const papeterie = produits.filter((p) => p.categorie === "papeterie");
console.log(papeterie.length);            // 3
const enStock = produits.filter((p) => p.quantite > 0);
console.log(enStock.length);              // 4

// map : transformer
const noms = produits.map((p) => p.nom);
console.log(noms);       // ["Cahier A4","Stylo bleu","Clé USB 32 Go","Souris optique","Classeur"]
const prixTTC = produits.map((p) => p.prix * 1.2);
console.log(prixTTC);    // [3000, 600, 30000, 21600, 4800] (aux arrondis près)

// map vers des objets : les parenthèses distinguent l'objet d'un bloc
const resume = produits.map((p) => ({ nom: p.nom, prixTTC: p.prix * 1.2 }));
console.log(resume[0]);                   // { nom: "Cahier A4", prixTTC: 3000 }

// Enchaînement : noms des produits disponibles
console.log(produits.filter((p) => p.quantite > 0).map((p) => p.nom));
// ["Cahier A4","Stylo bleu","Clé USB 32 Go","Classeur"]