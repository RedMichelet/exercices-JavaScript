for (let i = 1; i <= 5; i++) {
    console.log("i vaut", i);          // 1 2 3 4 5
  }
  
  // Table de multiplication
  const nombre = 7;
  for (let i = 1; i <= 10; i++) {
    console.log(`${nombre} x ${i} = ${nombre * i}`);
  }
  
  // Somme des entiers de 1 à 100 (accumulateur)
  let somme = 0;
  for (let i = 1; i <= 100; i++) {
    somme += i;
  }
  console.log("Somme :", somme);        // 5050
  
  // while : combien de divisions par 2 pour passer sous 1 ?
  let valeur = 1000;
  let etapes = 0;
  while (valeur >= 1) {
    valeur = valeur / 2;
    etapes++;
  }
  console.log("Étapes :", etapes);      // 10
  
  // continue : ne garder que les nombres impairs
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
      continue;
    }
    console.log(i);                     // 1 3 5 7 9
  }
  
  // break : premier k tel que k*k dépasse 50
  let k = 1;
  while (true) {
    if (k * k > 50) {
      break;
    }
    k++;
  }
  console.log("k =", k);                // 8