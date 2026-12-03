const produits = [
  { id: 1, nom: "Cahier A4",      prix: 2500,  quantite: 40,  categorie: "papeterie" },
  { id: 2, nom: "Stylo bleu",     prix: 500,   quantite: 120, categorie: "papeterie" },
  { id: 3, nom: "Clé USB 32 Go",  prix: 25000, quantite: 15,  categorie: "informatique" },
  { id: 4, nom: "Souris optique", prix: 18000, quantite: 0,   categorie: "informatique" },
  { id: 5, nom: "Classeur",       prix: 4000,  quantite: 25,  categorie: "papeterie" }
];

const all_name = produits.map((p) => p.nom);

const name_number = all_name.filter((n) => n.includes("l"));

console.log(name_number.length);

const quantity = produits.filter((p) => p.quantite > 0).map((p) => p.nom);

console.log(quantity);

const price = produits.filter((p) => p.quantite > 0).map((p) => p.prix * (1-10/100));

console.log(price.filter((p) => p>20000));
