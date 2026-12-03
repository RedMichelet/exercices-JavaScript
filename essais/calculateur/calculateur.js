const btn = document.getElementById("id_btn");
const txtEnter = document.getElementById("id_input");
const response = document.querySelector("p");

btn.addEventListener("click",() => {
    if (txtEnter.value == "") {
        response.textContent = "Erreur : champ vide !"
        response.style.color = "red";
    } else {
        response.textContent = "Résultat de " + txtEnter.value + " := " + eval(txtEnter.value);
        response.style.color = "blue";
    }    
    
})