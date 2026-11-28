function carre1(x) {              // fonction classique
    return x * x;
  }
  const carre2 = (x) => {           // fléchée avec accolades et return
    return x * x;
  };
  const carre3 = (x) => x * x;      // fléchée courte : return implicite
  const bonjour = () => "Bonjour";  // sans paramètre
  const sommeDe = (a, b) => a + b;  // deux paramètres
  
  console.log(carre1(5), carre2(5), carre3(5));   // 25 25 25
  console.log(bonjour(), sommeDe(2, 3));          // Bonjour 5