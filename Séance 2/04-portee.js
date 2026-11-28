const taux = 0.2;                       // globale

function ttc(prix) {
  const total = prix * (1 + taux);      // « total » est locale à ttc
  return total;
}
console.log(ttc(1000));                 // 1200
// console.log(total);                  // ReferenceError : total n'existe pas ici

if (true) {
  let x = 1;                            // visible seulement dans ce bloc
}
// console.log(x);                      // ReferenceError

// Historique : var n'a PAS de portée de bloc (raison de l'éviter)
function testVar() {
  if (true) {
    var v = "visible partout dans la fonction";
  }
  console.log(v);
}
testVar();

// Masquage : une variable locale cache la globale du même nom
let message = "global";
function afficherMessage() {
  let message = "local";
  console.log(message);                 // local
}
afficherMessage();
console.log(message);                   // global