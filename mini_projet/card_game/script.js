const body = document.querySelector("body");
const tabNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const dblTab = tabNumber.concat(tabNumber);


function melangerTableau(tableau) {
  // On parcourt le tableau de la fin vers le début
  for (let i = tableau.length - 1; i > 0; i--) {
    // On choisit un index aléatoire entre 0 et i
    const j = Math.floor(Math.random() * (i + 1));
    
    // On échange les deux éléments de place
    [tableau[i], tableau[j]] = [tableau[j], tableau[i]];
  }
  return tableau;
}

melangerTableau(dblTab);
console.log(dblTab);
dblTab.forEach(element => {
const div = document.createElement("div");
div.dataset.cardContent = element;
body.appendChild(div);
});