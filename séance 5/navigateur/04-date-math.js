const maintenant = new Date();                 // date et heure actuelles
console.log(maintenant.getFullYear());         // par exemple 2026

const d = new Date(2026, 0, 15);               // ATTENTION : les mois commencent à 0
console.log(d.getMonth());                     // 0  (janvier)
console.log(d.getDate());                      // 15 (jour du mois)
console.log(d.getDay());                       // 4  (jeudi ; 0 = dimanche)
console.log(d.toLocaleDateString("fr-FR"));    // "15/01/2026"

// Différence en jours entre deux dates
const debut = new Date(2026, 0, 15);
const fin = new Date(2026, 2, 1);
const jours = Math.round((fin - debut) / (24 * 60 * 60 * 1000));
console.log(jours);                            // 45

console.log(Date.now());                       // millisecondes depuis le 1er janvier 1970

// Math
console.log(Math.round(2.5), Math.floor(2.9), Math.ceil(2.1), Math.trunc(-2.9)); // 3 2 3 -2
console.log(Math.abs(-5), Math.max(3, 9, 4), Math.min(3, 9, 4));                  // 5 9 3
console.log(Math.sqrt(81), Math.pow(2, 10), Math.PI);                              // 9 1024 3.14159…
console.log(Math.max(...[3, 9, 4]));           // 9 : « ... » déploie le tableau en arguments

// Entier aléatoire entre 0 et 2 inclus
const alea = Math.floor(Math.random() * 3);
console.log(alea);