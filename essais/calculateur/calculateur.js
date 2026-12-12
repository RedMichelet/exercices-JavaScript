const btn = document.getElementById("id_btn");
const txtEnter = document.getElementById("id_input");
const response = document.querySelector("p");
txtEnter.addEventListener("input", () => {
    txtEnter.value = txtEnter.value.replace(/[^0-9+*/.-]/g, '');
})
btn.addEventListener("click", () => {
    if (txtEnter.value === "") {
        response.textContent = "Erreur : champ vide !";
        response.style.color = "red";
    } else {
        try {
            const resultat = eval(txtEnter.value);
            response.textContent = `Résultat de ${txtEnter.value} := ${resultat}`;
            response.style.color = "blue";
        } catch (error) {
            response.textContent = "Erreur : calcul invalide !";
            response.style.color = "red";
        }
    }  
    
})