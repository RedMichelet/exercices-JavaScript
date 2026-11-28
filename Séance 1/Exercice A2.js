const saisieA = prompt("Entrez un montant en Ariary: ");
const saisieE = prompt("Entrez un montant en Euro: ");

const A = Number(saisieA);
const E = Number(saisieE);

console.log(`${E} EUR → ${E*5000} Ar ; ${A} Ar → ${(A/5000).toFixed(2)} EUR.`);