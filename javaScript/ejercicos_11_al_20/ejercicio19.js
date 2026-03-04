// divisibilidad por 5 y 3: leer un número e indicar si es visible por 5, por 3 o por ambos.
const prompt = require('prompt-sync')();
const  division= parseFloat (prompt("Ingree un numero: "));
if (division % 3 === 0 && division % 5 === 0){
    console.log(`el numero es divisible por ambas`)
}else if (division % 5 === 0){
    console.log(`es divisible por 5`);
}else if (division % 3 === 0){
    console.log(`es divisible por 3`);
}else{
    console.log(`no se puede dividir`);
}