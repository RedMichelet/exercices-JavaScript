const nomProduit = "Cahier A4";   // texte
let prixHT = 12000;               // nombre, modifiable
const TAUX_TVA = 0.2;             // constante : 20 %

console.log("Produit :", nomProduit);

const montantTVA = prixHT * TAUX_TVA;
console.log("TVA :", montantTVA);            // 2400

prixHT = 15000;                              // let autorise la réaffectation
console.log("Nouveau prix HT :", prixHT);    // 15000

// Littéral de gabarit : texte entre accents graves, valeurs insérées avec ${ }
console.log(`Prix TTC : ${prixHT * (1 + TAUX_TVA)}`);   // 18000

// Décommenter la ligne suivante pour provoquer l'erreur :
// TAUX_TVA = 0.25;   // TypeError: Assignment to constant variable.