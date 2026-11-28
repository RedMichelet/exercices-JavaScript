const fruits = ["mangue", "litchi", "banane"];
console.log(fruits[0]);            // "mangue"
console.log(fruits.length);        // 3
console.log(fruits[5]);            // undefined (indice inexistant)

fruits.push("ananas");             // ajoute à la fin
fruits.unshift("papaye");          // ajoute au début
console.log(fruits);               // ["papaye","mangue","litchi","banane","ananas"]
const dernier = fruits.pop();      // "ananas"
const premier = fruits.shift();    // "papaye"
console.log(dernier, premier);
console.log(fruits);               // ["mangue","litchi","banane"]

fruits[1] = "pomme";               // modification par indice
console.log(fruits.indexOf("banane")); // 2
console.log(fruits.includes("kiwi"));  // false

fruits.splice(1, 1);               // supprime « pomme »
console.log(fruits);               // ["mangue","banane"]
fruits.splice(1, 0, "goyave");     // insère à l'indice 1, sans supprimer
console.log(fruits);               // ["mangue","goyave","banane"]

const portion = fruits.slice(0, 2);
console.log(portion);              // ["mangue","goyave"]
console.log(fruits.join(", "));    // "mangue, goyave, banane"

// Deux façons de parcourir
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]);
}
for (const fruit of fruits) {
  console.log(fruit);
}

// const protège la variable, pas le contenu du tableau
const nombres = [1, 2, 3];
nombres.push(4);                   // autorisé
// nombres = [9];                  // TypeError : réaffectation interdite

// Référence ou copie ?
const a = [1, 2, 3];
const b = a;                       // b désigne LE MÊME tableau
b.push(4);
console.log(a);                    // [1, 2, 3, 4]
const c = a.slice();               // véritable copie
c.push(5);
console.log(a.length, c.length);   // 4 5