const taches = chargerLocalStorage();
let prochainId = taches.length > 0 ? Math.max(...taches.map(x => x.id))+1 : 0;

function sauvegardeTaches() {
    sauvegarderTaLocalStorage("taches-v1", taches);
}

// 1 - on va écrire la fonction validerTitre(titre)
function validerTitre(titre) {
    const titreValide = titre.trim();

    if (titreValide === "") {
        return "Ce champs est obligatoire!";
    }else if(titreValide.length > 100){
        return "100 caractères maximum!";
    }
        return "";
}

// 2 - on va écrire la fonction ajouterTache(titre)
function ajouterTache(titre){
    const erreur = validerTitre(titre);

    if (erreur !== "") {
        return erreur;
    }
    const tache = {id: prochainId++, titre: titre.trim(), terminee: false};

    try {
        taches.push(tache);
        sauvegardeTaches();
        return "";
    } catch (error) {
        return `Erreur de l'ajout: ${error}`;
    }
}

// 3 - on va écrire la fonction basculerTache(id)
function basculerTache(id){
     const tache = taches.find(x => x.id === id);
     
        if (tache) {
            if (tache.terminee == true) {
                tache.terminee = false;
            }else{
                tache.terminee = true;
            }
        }
        sauvegardeTaches();
}

// 4 - on va écrire la fonction modifierTache(id, nouveauTitre)
function modifierTache(id, nouveauTitre){
    const erreur = validerTitre(nouveauTitre);
    
   if (erreur !== "") return erreur;

    const tacheCherche = taches.find(x => x.id === id);
        if (tacheCherche) {
            tacheCherche.titre = nouveauTitre.trim();
            sauvegardeTaches();
            return "";
        }
}

// 5 - on va écrire la fonction supprimerTache(id)
function supprimerTache(id){
    const index = taches.findIndex((x) => x.id === id);
    if (index !== -1) {
        taches.splice(index, 1);
        sauvegardeTaches();
        return "";
    }
}

// 6 - on va écrire la fonction afficherTaches()
function afficherTaches(){
    const ul = document.querySelector("#liste-taches");
    ul.replaceChildren();
    taches.forEach(tache => {
        const li = document.createElement("li");
        li.textContent = tache.titre;

        const btnTerminee = document.createElement("button");
        btnTerminee.textContent = tache.terminee ? "Annuler" : "Terminée";
        // evenement sur click du bouton btnTerminee
        btnTerminee.addEventListener("click", () => {
        basculerTache(tache.id);
        afficherTaches();
        });
        // si btnTerminee vaut False, ajout de la classe "termineeFalse"
        !tache.terminee ? btnTerminee.classList.add("termineeFalse") : btnTerminee.classList.add("termineeTrue");

        const btnModifier = document.createElement("button");
        btnModifier.textContent = "Modifier";

        const btnSupprimer = document.createElement("button");
        btnSupprimer.textContent = "Supprimer"


       btnModifier.addEventListener("click", () => {
       const nouveauTitre = prompt("Nouveau titre :", tache.titre);
        if (nouveauTitre !== null) { 
        modifierTache(tache.id, nouveauTitre);
        afficherTaches();
        }
       });

        btnSupprimer.addEventListener("click",()=>{
         supprimerTache(tache.id);
         afficherTaches();
         });

        ul.appendChild(li);
        li.append(btnTerminee,btnModifier,btnSupprimer);
    });
    const tachesTerminees = taches.filter(x => x.terminee === true);
    const compteur = document.querySelector("#compteur-taches");
    compteur.textContent = `Tache(s) terminee(s) : ${tachesTerminees.length}`;    
}
afficherTaches();

const form = document.querySelector("#form-tache");
const input = document.querySelector("#titre-tache");
const erreur = document.querySelector("#erreur-tache");

const btn = document.createElement("button");
btn.textContent = "Ajouter";
btn.setAttribute("type", "submit");
form.prepend(btn);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const messageErreur = ajouterTache(input.value); 
    
    if (messageErreur !== "") {
        erreur.textContent = messageErreur;
        erreur.classList.add("error");
    } else {
        erreur.textContent = "";
        input.value = "";
        sauvegardeTaches();
        afficherTaches();
    }
});


