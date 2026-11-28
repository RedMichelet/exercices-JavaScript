const moyenne = 13.5;

if (moyenne >= 16) {
  console.log("Mention : Très bien");
} else if (moyenne >= 14) {
  console.log("Mention : Bien");
} else if (moyenne >= 12) {
  console.log("Mention : Assez bien");
} else if (moyenne >= 10) {
  console.log("Mention : Passable");
} else {
  console.log("Ajourné");
}
// affiche : Mention : Assez bien

// switch : choix selon UNE valeur précise
const numeroJour = 3;
switch (numeroJour) {
  case 1: console.log("Lundi"); break;
  case 2: console.log("Mardi"); break;
  case 3: console.log("Mercredi"); break;
  case 4: console.log("Jeudi"); break;
  case 5: console.log("Vendredi"); break;
  case 6:
  case 7:
    console.log("Week-end");
    break;
  default:
    console.log("Numéro invalide");
}
// affiche : Mercredi

// Forme abrégée (à connaître, après avoir compris if/else) :
const statut = moyenne >= 10 ? "Admis" : "Ajourné";
console.log(statut);   // Admis