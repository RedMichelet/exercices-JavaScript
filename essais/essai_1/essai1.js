const container = document.querySelector(".container");

const input = document.createElement("input");
const h2 = document.createElement("h2");

h2.textContent = "Ceci est un titre:";

input.setAttribute("type","text");
input.setAttribute("id","id_input");


container.append(h2,input);

input.addEventListener("keyup",(e) =>{
    h2.textContent = `Voici un nouveau titre: ${e.target.value}`;
})