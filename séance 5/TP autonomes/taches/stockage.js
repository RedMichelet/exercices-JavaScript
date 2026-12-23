function sauvegarderTaLocalStorage(cle, valeur) {
    localStorage.setItem(cle, JSON.stringify(valeur));
}

function chargerLocalStorage() {
    const items = localStorage.getItem("taches-v1");
    return items ? JSON.parse(items) : [];
}