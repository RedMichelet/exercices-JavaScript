function estNoteValide(note) {
    return !Number.isNaN(note) && note >= 0 && note <= 20;
  }
  
  function calculerMoyenne(note1, note2, note3) {
    return (note1 + note2 + note3) / 3;
  }
  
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
  
  // Programme principal
  const n1 = Number(prompt("Note 1 :"));
  const n2 = Number(prompt("Note 2 :"));
  const n3 = Number(prompt("Note 3 :"));
  
  if (!estNoteValide(n1) || !estNoteValide(n2) || !estNoteValide(n3)) {
    console.log("Erreur : chaque note doit être un nombre entre 0 et 20.");
  } else {
    const moyenne = calculerMoyenne(n1, n2, n3);
    console.log(`Moyenne : ${moyenne.toFixed(2)}`);
    console.log(`Mention : ${attribuerMention(moyenne)}`);
  }