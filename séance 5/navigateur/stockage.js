function sauvegarder(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
    return true;
  } catch (erreur) {
    console.error("Sauvegarde impossible :", erreur.name);
    return false;
  }
}

function charger(cle, valeurParDefaut) {
  try {
    const texte = localStorage.getItem(cle);
    if (texte === null) {
      return valeurParDefaut;           // clé absente : première utilisation
    }
    return JSON.parse(texte);
  } catch (erreur) {
    return valeurParDefaut;             // JSON corrompu ou stockage inaccessible
  }
}