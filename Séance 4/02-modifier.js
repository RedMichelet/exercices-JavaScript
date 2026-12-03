const titre = document.querySelector("#titre");
titre.textContent = "Catalogue des produits";           // remplace le texte

const info = document.querySelector(".info");
console.log(info.textContent);                          // "Trois produits disponibles."
info.textContent = "<b>Pas de gras ici</b>";            // affiché tel quel, sans interprétation

const lien = document.querySelector("#lien");
console.log(lien.getAttribute("href"));                 // "https://example.org"
lien.setAttribute("href", "https://developer.mozilla.org");

const champ = document.querySelector("#champ");
console.log(champ.value);                               // "test"
champ.value = "";                                       // vide le champ

// Classes CSS
titre.classList.add("mis-en-avant");
console.log(titre.classList.contains("mis-en-avant"));  // true
titre.classList.toggle("mis-en-avant");                 // retire (car présente)
console.log(titre.classList.contains("mis-en-avant"));  // false
titre.classList.toggle("mis-en-avant", true);           // force la présence
titre.classList.remove("mis-en-avant");