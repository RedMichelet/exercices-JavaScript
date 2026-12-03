const tab = ["one","two","three","four","five","six","seven"];

const UnListe = document.querySelector("ul");



tab.forEach(element => {
    const liste = document.createElement("li");
    liste.classList.add("classList");
    liste.textContent = element;
    UnListe.appendChild(liste);
});
