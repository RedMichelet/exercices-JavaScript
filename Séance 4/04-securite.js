const zone = document.querySelector(".info");
const saisie = '<img src="x" onerror="console.log(\'code injecté exécuté\')">';

zone.textContent = saisie;      // SÛR : le texte est affiché tel quel
// zone.innerHTML = saisie;     // DANGEREUX : le code injecté s'exécute