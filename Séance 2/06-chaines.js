const brut = "  Cahier A4  ";
console.log(brut.length);                // 13 (espaces compris)

const nom = brut.trim();                 // retire les espaces aux extrémités
console.log(nom);                        // "Cahier A4"
console.log(nom.toUpperCase());          // "CAHIER A4"
console.log(nom.toLowerCase());          // "cahier a4"
console.log(brut);                       // inchangée : "  Cahier A4  "

console.log(nom[0], nom.charAt(1));      // C a  (indices à partir de 0)
console.log(nom.indexOf("A4"));          // 7  (-1 si absent)
console.log(nom.includes("Cahier"));     // true
console.log(nom.startsWith("Ca"));       // true
console.log(nom.endsWith("A5"));         // false
console.log(nom.slice(0, 6));            // "Cahier" (fin exclue)
console.log(nom.replace("A4", "A5"));    // "Cahier A5"
console.log(nom.split(" "));             // ["Cahier", "A4"] : un tableau (séance 3)
console.log("-".repeat(10));             // "----------"
console.log(String(7).padStart(3, "0")); // "007"

// Comparaison : sensible à la casse
console.log("Cahier" === "cahier");                             // false
console.log("Cahier".toLowerCase() === "cahier".toLowerCase()); // true