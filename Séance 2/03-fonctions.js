// Fonction qui AFFICHE (effet de bord) : ne retourne rien
function direBonjour(prenom) {
    console.log(`Bonjour ${prenom} !`);
  }
  
  // Fonction qui RETOURNE une valeur : réutilisable
  function additionner(a, b) {
    return a + b;
  }
  
  direBonjour("Aina");             // Bonjour Aina !
  const somme = additionner(2, 3);
  console.log(somme);              // 5
  
  // Paramètre avec valeur par défaut
  function calculerTTC(prixHT, taux = 0.2) {
    return prixHT * (1 + taux);
  }
  console.log(calculerTTC(10000));       // 12000
  console.log(calculerTTC(10000, 0.1));  // 11000
  
  // DIFFÉRENCE afficher / retourner
  function carreAffiche(x) {
    console.log(x * x);            // affiche, mais ne retourne rien
  }
  function carreRetourne(x) {
    return x * x;
  }
  const r1 = carreAffiche(4);      // affiche 16
  console.log(r1 * 2);             // NaN  (r1 vaut undefined)
  const r2 = carreRetourne(4);
  console.log(r2 * 2);             // 32