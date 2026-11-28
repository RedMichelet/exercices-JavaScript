const eleve = {
    nom:"MICHELET",
    prenom:"red",
    age:25,
    salutation() {
        console.log(`Bonjour et bienvenu Mr ${this.nom} ${this.prenom}`); 
    }
}
 
const etudiant = eleve;

etudiant.age = 22;

console.log(eleve === etudiant);
