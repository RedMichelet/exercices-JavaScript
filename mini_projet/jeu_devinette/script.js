let nbrUse = document.querySelector("#id_nombre");
let btn = document.querySelector("#id_btn");
let message = document.querySelector("#id_message");
let restart = document.querySelector(".class_recommencer");

// on va generer un nombre aleatoire de 1 à 100
let nbrAleatoire = Math.floor(Math.random() * 100);

function nbrVerify() {
    if (nbrUse.value == "") {
        message.textContent = "Erreur: le champ est vide!";
        message.classList.add("error")
    } else {
        if (nbrUse.value > nbrAleatoire) {
        message.textContent = `Le nombre ${nbrUse.value} est plus grand que le nombre à devinner!`;
        message.classList.add("error");
        nbrUse.value = "";
        } else if(nbrUse.value < nbrAleatoire){
        message.textContent = `Le nombre ${nbrUse.value} est plus petit que le nombre à devinner!`;
        message.classList.add("error");
        nbrUse.value = "";
        }else{
        message.textContent = `Felicitations vous avez devinné(e) le nombre ${nbrAleatoire} avec succès!`;
        message.classList.add("success");
        message.classList.remove("error");
        nbrUse.disabled = true;
        restart.style.display = "block"
        }
    }

}
btn.addEventListener("click",nbrVerify)
console.log(nbrAleatoire);
