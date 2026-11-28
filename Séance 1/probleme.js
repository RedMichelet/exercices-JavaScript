// probleme.js : devis d'un produit (CONTIENT 6 ERREURS)
const nomProduit = "Cahier";
let prixUnitaire = 2500;
const quantite = "3";
const tauxTVA = 0.2;

console.log("Produit : " + nomProduit); //Erreur de syntaxe
const totalHT = prixUnitaire * Number(quantite); //Erreur de type => convertissement de la variable "quantite" oublié
const totalTTC = totalHT * (1 + tauxTVA);//Erreur de reference => l'écriture "tauxTVA" est différent de "tauxTva"
console.log("Total TTC : " + totalTTC); //Erreur de syntaxe => "console" au lieu de "consol"
//nomProduit = "Stylo";//Une constante ne peut etre reaffecter
const moyenne = (12 + 15) / 2;//Il faut preciser les calculs à effectuer en premier avec une "()"
console.log("Moyenne des deux notes : ", + moyenne);//