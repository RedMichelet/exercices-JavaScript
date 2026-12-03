const titre = document.querySelector("#titre");       // par identifiant
const premier = document.querySelector(".produit");   // premier élément de classe produit
const tous = document.querySelectorAll(".produit");   // tous

console.log(titre);                 // <h1 id="titre">
console.log(premier.textContent);   // "Cahier A4"
console.log(tous.length);           // 3

tous.forEach((li) => {              // forEach existe sur NodeList
  console.log(li.textContent);
});

const rupture = document.querySelectorAll(".produit.rupture");
console.log(rupture.length);        // 1

// Élément inexistant : null, pas d'erreur
const inconnu = document.querySelector("#inexistant");
console.log(inconnu);               // null
// console.log(inconnu.textContent);   // TypeError : Cannot read properties of null