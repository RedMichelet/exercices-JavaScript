    let count = 1;
    
    function afficher() {
        console.log(`Secondes écoulées : ${count}s`);
        
        count++;
        if (count<=10) {
            setTimeout(afficher, 2000);
        }
    }
    setTimeout(afficher, 2000);
    