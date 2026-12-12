// 01-evenements.js
const bouton = document.querySelector("#bouton");
const compteurClics = document.querySelector("#compteur-clics");
let nombreClics = 0;

bouton.addEventListener("click", () => {
  nombreClics++;
  compteurClics.textContent = `${nombreClics} clic(s)`;
});

const recherche = document.querySelector("#recherche");
const apercu = document.querySelector("#apercu");
recherche.addEventListener("input", (event) => {
  apercu.textContent = event.target.value;          // mis à jour à chaque frappe
});

const choix = document.querySelector("#choix");
choix.addEventListener("change", (event) => {
  console.log("Catégorie choisie :", event.target.value);
});

// Fonction nommée : on peut la réutiliser
function direBonjour() {
  console.log("Bonjour !");
}
bouton.addEventListener("click", direBonjour);      // on passe la fonction, SANS parenthèses
// bouton.addEventListener("click", direBonjour()); // ERREUR : appelle la fonction tout de suite