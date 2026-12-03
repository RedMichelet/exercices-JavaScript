// TODO : déclarer le tableau etudiants
const etudiants = [
    {nom:"Rakoto", notes:[10, 14, 9]},
    {nom:"Ravo", notes:[10, 11, 7]},
    {nom:"Nirina", notes:[10, 14, 13]}
];

// TODO : écrire calculerMoyenne(notes)
function calculerMoyenne(note) {
    if (!Array.isArray(note) || note.length === 0) {
    return 0;
  }
  let somme = 0;
  for (let i = 0; i < note.length; i++) {
    somme +=  note[i]; 
  }  
  return (somme/note.length);
}

// Reprise de la séance 2 : attribuerMention
function attribuerMention(moyenne) {
  if (moyenne >= 16) {
    return "Très bien";
  }
  if (moyenne >= 14) {
    return "Bien";
  }
  if (moyenne >= 12) {
    return "Assez bien";
  }
  if (moyenne >= 10) {
    return "Passable";
  }
  return "Ajourné";
}

// TODO : écrire ajouterEtudiant(liste, nom, notes)
function ajouterEtudiant(liste,nom, notes) {
  liste.push({nom,notes})
}
ajouterEtudiant(etudiants,"Red",[19,19]);
ajouterEtudiant(etudiants,"Matrix",[19,19, 20]);


// afficher chaque etudiant avec foreach
etudiants.forEach(etudiant => {
  const moyenne = calculerMoyenne(etudiant.notes);
  const mention = attribuerMention(moyenne);
  console.log(`nom: ${etudiant.nom}, (${mention})`);
  
});
// f° qui trouve les meilleurs etudiants
function trouverMeilleur(liste) {
  let meilleur = liste[0];
  
  let meilleurMoyenne = calculerMoyenne(meilleur.notes);

  for (let i = 1; i < liste.length; i++) {
    const moyenneActuelle = calculerMoyenne(liste[i].notes);
    
    if (moyenneActuelle > meilleurMoyenne) {
      meilleurMoyenne = moyenneActuelle;
      meilleur = liste[i];
    }
  }
  return meilleur;
}
const meilleurEtudiant = trouverMeilleur(etudiants);

console.log(`Meilleur : ${meilleurEtudiant ? meilleurEtudiant.nom : "Aucun"}`);

// TODO : obtenir et afficher les admis avec filter et map

const admis = etudiants
.filter(x => calculerMoyenne(x.notes) >= 10)
.map(x => x.nom);
const listeAdmin = JSON.stringify(admis);
console.log(listeAdmin);