// je vais créer simplement une liste à l'aide d'une fonction
function creerElementProduit(produit) {
  const li = document.createElement("li");

  li.textContent = `Produit: ${produit.nom}; Prix: ${produit.prix}; Stock: ${produit.stock}`
  li.classList.add("produit");

  if (produit.stock <= 0) {
    li.classList.remove("produit");
    li.classList.add("rupture");
  }
  return li;
} 

function afficherListe(liste) {
  // je recupere d'abord les elements mère qui va contenir le nombre et les listes des produits
  const compteur = document.querySelector("#compteur");
  const listeEl = document.querySelector("#liste-produits");

  // on vide les listes
  listeEl.replaceChildren();
  
  // j'ajoute tous les produits dispo
  liste.forEach(produit => {
    const element = creerElementProduit(produit);
    listeEl.appendChild(element);
  });
  compteur.textContent = `Le nombre des produits: ${liste.length}`;
}

// on appelle la fonction afficherListe(produits)
afficherListe(produits);