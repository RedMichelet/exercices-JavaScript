// Étape 2 : /.../ est une expression régulière, test() retourne true ou false
// ^[^\s@]+ : début, au moins un caractère sans espace ni @
// @        : un arobase
// [^\s@]+\.[^\s@]+$ : un domaine contenant au moins un point, jusqu'à la fin
function estEmailValide(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function estPrenomValide(prenom) {
    return /^[A-ZÀ-Ÿ][a-zà-ÿ]*(?:[\s-][A-ZÀ-Ÿ][a-zà-ÿ]*)*$/u.test(prenom);
}
// Étape 3 : validation pure, facile à tester
function validerInscription(donnees) {
  const erreurs = {};
  if (donnees.nom.trim().length < 2) {
    erreurs.nom = "Le nom doit contenir au moins 2 caractères.";
  }
  if (!estPrenomValide(donnees.prenom.trim())) {
    erreurs.prenom = "Le prenom doit contenir un majuscule au début.";
  }
  if (!estEmailValide(donnees.email.trim())) {
    erreurs.email = "Adresse email invalide.";
  }
  if (!Number.isInteger(donnees.age) || donnees.age < 16 || donnees.age > 120) {
    erreurs.age = "L'âge doit être un entier entre 16 et 120.";
  }
  if (!donnees.conditions) {
    erreurs.conditions = "Vous devez accepter les conditions.";
  }
  return erreurs;
}

// Étape 4 : l'écouteur
const formulaire = document.querySelector("#form-inscription");
const resultat = document.querySelector("#resultat");

function effacerErreurs() {
  document.querySelectorAll(".erreur").forEach((zone) => {
    zone.textContent = "";
  });
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();                       // pas de rechargement de la page
  effacerErreurs();

  const donnees = {
    nom: document.querySelector("#nom").value,
    prenom: document.querySelector("#prenom").value,
    email: document.querySelector("#email").value,
    age: Number(document.querySelector("#age").value),
    conditions: document.querySelector("#conditions").checked
  };

  const erreurs = validerInscription(donnees);
  const champsEnErreur = Object.keys(erreurs);
  
  if (champsEnErreur.length > 0) {
    champsEnErreur.forEach((champ) => {
      document.querySelector(`#erreur-${champ}`).textContent = erreurs[champ];
    });
    document.querySelector(`#${champsEnErreur[0]}`).focus();
    resultat.textContent = "";
    return;
  }

  // Étape 5 : succès
  resultat.textContent = `Inscription enregistrée pour ${donnees.prenom.trim()}.`;
  formulaire.reset();
});

// Tests rapides de la fonction pure (visibles dans la console)
console.log(validerInscription({ nom: "A",prenom: "fdsqdq", email: "x", age: 10, conditions: false }));
// { nom: ..., email: ..., age: ..., conditions: ... }
console.log(validerInscription({ nom: "Aina",prenom: "Azerty", email: "aina@exemple.mg", age: 20, conditions: true }));
// {}

