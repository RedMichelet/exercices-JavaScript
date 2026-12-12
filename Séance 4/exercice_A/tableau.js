// on va créer d'abord une fonction qui genere une cellule td ou th
function creerCellule(balise, texte) {
  const cellule = document.createElement(balise);
  cellule.textContent = texte;
  return cellule;
}

// on va maintenant écrire la fonction creerTableau(liste)
function creerTableau(liste){
    const table = document.createElement("table");

    // on crée l'entete du tableau
    const thead = document.createElement("thead");
    const trh = document.createElement("tr");
    const column = ["Nom","Prix","Stock"];

    for (const titre of column) {
        trh.appendChild(creerCellule("th", titre));
    }
    thead.appendChild(trh);
    table.appendChild(thead);

    // on crée le tbody du tableau
    const tbody = document.createElement("tbody");
    let valeurTotal = 0;

    liste.forEach(produit => {
        // on crée la ligne qu'on va ajouter les cellules de chaque produit
        const trb = document.createElement("tr");

        // on met la classe 'rupture' si le stock est à 0
        if (produit.stock == 0) {
            trb.classList.add("rupture");
        }
        // on ajoute les produits dans chaque cellule
        trb.appendChild(creerCellule("th", produit.nom));
        trb.appendChild(creerCellule("td", produit.prix));
        trb.appendChild(creerCellule("td", produit.stock));

        tbody.appendChild(trb);
        // on calcule la valeur total
        valeurTotal += produit.prix * produit.stock;
    });

    // on va finir par la création de tfoot
    const tfoot = document.createElement("tfoot");
    const trf = document.createElement("tr");

    const cellule1 = creerCellule("th", "Valeur total du stock : ");
    cellule1.colSpan = 2;
    const cellule2 = creerCellule("td", valeurTotal);
    trf.appendChild(cellule1);
    trf.appendChild(cellule2);
    tfoot.appendChild(trf);

     table.appendChild(thead);
     table.appendChild(tbody);
     table.appendChild(tfoot);

     return table;
} 

const zoneTableau = document.getElementById("zone-tableau");
zoneTableau.replaceChildren(creerTableau(produits));