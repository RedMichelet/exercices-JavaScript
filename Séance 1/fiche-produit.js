const nomProduit = "cahier A4";
const quantite = 10;
const prixHT = 2500;
const tauxTVA  = 0.2;

console.log("Produit : " + nomProduit);
const totalHT = (prixHT * quantite)*(1-10/100);
const totalTTC = totalHT * (1 + tauxTVA);
console.log("Total TTC : " + totalTTC.toFixed(2));