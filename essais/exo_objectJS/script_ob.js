// une f° qui calcule la moyenne
function calculerMoyenneEleve(notes) {
    let somme = 0;

    if (notes.length === 0) {
        return 0;
    } else {
        for (let i = 0; i < notes.length; i++) {
        somme += notes[i];
    }
    return somme / notes.length;
    }
}

// f° attribuerMention des eleves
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

eleves.forEach(eleve => {
    let moyenne = calculerMoyenneEleve(eleve.notes);
    let mention = attribuerMention(moyenne);
    console.log(`${eleve.nom} => moyenne :(${moyenne.toFixed(2)}) avec une mention : ${mention}`);
});

// afficher le meilleur eleve
function trouverMeilleurEleve(eleve) {
    let meilleur = eleve[0];
    let temp = calculerMoyenneEleve(meilleur.notes);
    
    for (let i = 1; i < eleve.length; i++) {
        const meilleur2 = calculerMoyenneEleve(eleve[i].notes);
        
        if (meilleur2 > temp) {
            temp = meilleur2;
            meilleur = eleve[i];
        }
    }
return meilleur;
}
const meilleurEleve = trouverMeilleurEleve(eleves);

console.log(`MEILLEUR DES ELEVES : ${meilleurEleve?meilleurEleve.nom:"AUCUN"}`);

// on affiche le rang des eleves avec une function
function attribuerRangEleve(eleve) {
let temp = 0;

 for (let i = 0; i < eleve.length; i++) {
        for (let j = i+1; j < eleve.length; j++) {
            if (calculerMoyenneEleve(eleve[i].notes)<calculerMoyenneEleve(eleve[j].notes)) {
                temp = eleve[i];
                eleve[i] = eleve[j];
                eleve[j] = temp;
            }
            
        }
        
    }
    
    return eleve;
}
const rang = attribuerRangEleve(eleves);
for (let i = 0; i < rang.length; i++) {
    console.log(`RANG ${i+1} : ${rang[i].nom}`); 
}
