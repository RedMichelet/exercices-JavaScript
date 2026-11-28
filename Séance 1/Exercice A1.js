const saisieA = prompt("Entrez une temperature en °C");

const C = Number(saisieA);

const F = C * 9 / 5 + 32;
const K = C + 273.15;

console.log(`${C} °C → ${F} °F → ${K} K.`);
