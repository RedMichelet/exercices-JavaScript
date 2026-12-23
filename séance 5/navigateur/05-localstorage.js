const visites = charger("compteur-visites", 0) + 1;

sauvegarder("compteur-visites", visites);
console.log(`Visite numéro ${visites}`);          // augmente à chaque rechargement

sauvegarder("preferences", { theme: "sombre", langue: "fr" });
console.log(charger("preferences", {}));          // { theme: "sombre", langue: "fr" }

localStorage.removeItem("preferences");
console.log(localStorage.getItem("preferences")); // null