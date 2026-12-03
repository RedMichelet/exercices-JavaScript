let val = (1*7)%11;
let min = val;
let max = val;

for (let i = 0; i <= 10; i++) {
   val = (i*7)%11;
    
   if (val<min) {
        min = val;
   }
   if (val>max) {
        max = val;
   }   
}
 console.log("Max: ",max," Min: ",min);