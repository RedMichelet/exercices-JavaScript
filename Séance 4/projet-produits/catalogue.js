// D'abord créer une fonction qui crée une cellule
function createTd(balise, texte) {
  const cellule = document.createElement(balise);
  cellule.textContent = texte;
  return cellule;
}

// Création de table
function createTable(liste) {
  const table = document.createElement("table");

  // --- 1. Création de thead (Entête dynamique) ---
  const thead = document.createElement("thead");
  const trh = document.createElement("tr");
  
  // Récupère les clés du premier objet si la liste n'est pas vide
  const entete = liste.length > 0 ? Object.keys(liste[0]) : [];

  for (const titre of entete) {
    // Met la première lettre en majuscule (ex: "nom" -> "Nom")
    const titreFormate = titre.charAt(0).toUpperCase() + titre.slice(1);
    trh.appendChild(createTd("th", titreFormate));
  }
  thead.appendChild(trh);

  // --- 2. Création de tbody (Cellules dynamiques) ---
  const tbody = document.createElement("tbody");

  liste.forEach(produit => {
    const trb = document.createElement("tr");
    trb.classList.add("produit");

    // Génère les cellules automatiquement depuis les valeurs de l'objet
    Object.values(produit).forEach((valeur, index) => {
      // La 1ère colonne (index 0) est un "th", les autres sont des "td"
      const balise = index === 1 ? "th" : "td";
      trb.appendChild(createTd(balise, valeur));
    });

    // Change la classe de la ligne si la quantité est 0
    if (produit.quantite === 0) {
      trb.classList.add("rupture");
      trb.classList.remove("produit");
    }
    tbody.appendChild(trb);
    
  });

  // --- 3. Création de tfoot ---
  const tfoot = document.createElement("tfoot");
  const trf = document.createElement("tr");
  const cageA = createTd("th", "VALEUR TOTAL DU STOCK : ");
  const cageB = createTd("td", statistiques(liste).valeurTotale);

  // Adapte le colSpan dynamiquement selon le nombre de colonnes (minimum 1)
  cageA.colSpan = entete.length > 1 ? entete.length - 1 : 1;
  
  trf.appendChild(cageA);
  trf.appendChild(cageB);
  tfoot.appendChild(trf);

  // Assemblage final de la table
  table.appendChild(thead);
  table.appendChild(tbody);
  table.appendChild(tfoot);

  return table;
}

// Création de la fonction compteur
function compteurLigne(rows) {
  return rows.length;
}

// --- Exécution et affichage dans le DOM ---
const ZoneTable = document.getElementById("zone-tableau");
const compteur = document.querySelector(".compteur");
const liste = document.querySelector(".liste");

compteur.textContent = `Le nombre de produit : ${compteurLigne(produits)}`;
ZoneTable.replaceChildren(createTable(produits));

// 1. On appelle la fonction statistiques une seule fois
const stats = statistiques(produits);

// 2. On liste les textes à afficher dans un tableau
const lignesStats = [
  `VALEUR DU STOCK : ${stats.valeurTotale}`,
  `PRIX MOYEN : ${stats.prixMoyen}`,
  `NOMBRE DE RUPTURE : ${stats.ruptures}`
];

// 3. On boucle pour créer et ajouter chaque <li>
lignesStats.forEach(texte => {
  // On réutilise ta fonction createTd qui crée n'importe quelle balise !
  liste.appendChild(createTd("li", texte));
});