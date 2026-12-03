const liste = document.querySelector("#liste");

const nouveau = document.createElement("li");   // créé, mais invisible
nouveau.textContent = "Classeur";
nouveau.classList.add("produit");
liste.append(nouveau);                          // maintenant visible, à la fin

const urgent = document.createElement("li");
urgent.textContent = "Clé USB";
urgent.classList.add("produit");
liste.prepend(urgent);                          // au début

// Insérer avant un élément précis, puis le supprimer
const reference = document.querySelector(".rupture");
const intrus = document.createElement("li");
intrus.textContent = "Règle";
intrus.classList.add("produit");
reference.before(intrus);
reference.remove();                             // « Souris optique » disparaît

// Générer une liste complète à partir d'un tableau
const noms = ["Gomme", "Taille-crayon", "Compas"];
liste.replaceChildren();                        // on vide la liste
noms.forEach((nom) => {
  const li = document.createElement("li");
  li.textContent = nom;
  li.classList.add("produit");
  liste.append(li);
});