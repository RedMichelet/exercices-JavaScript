const submit_btn = document.getElementById("submit");
const resultat = document.getElementById("resultat");
const email = document.getElementById("email");
const nom = document.getElementById("nom");
const age = document.getElementById("age");
const conditions = document.getElementById("conditions");

submit_btn.addEventListener("click",(e)=>{
    e.preventDefault();

    if (nom.value == "" || email.value == "" || age.value == "") {
        resultat.textContent = "veuillez remplir les champs!";
        resultat.classList.add("erreur");
        resultat.classList.remove("succes");

    } else if( !conditions.checked){
        resultat.textContent = "veuillez accepter les conditions!";
        resultat.classList.add("erreur");
        resultat.classList.remove("succes");
    }else {
        resultat.textContent = "inscription terminée avec succès!";
        resultat.classList.remove("erreur");
        resultat.classList.add("succes");
    }
})