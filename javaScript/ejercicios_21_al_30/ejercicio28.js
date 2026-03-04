// Adivina el Número (Repetir Hasta Acertar): Genera un número aleatorio entre 1 y 50. Pide al usuario que adivine el número y repite el proceso hasta que adivine correctamente. Muestra el número de intentos al final.
prompt = require ('prompt-sync')();
const numeroSecreto= Math.floor(Math.random()*50)+1;
let intentos = 0;
do {
    numero =  parseFloat(prompt("Ingrese un numero: "));
    if (numero > numeroSecreto){
        console.log('el numero es demasiado alto')
        intentos++
    }else if (numero <numeroSecreto){
        console.log('el numero es demasiado bajo' )
        intentos++
    }
}while (numero!= numeroSecreto);

console.log(`lo lograste en ${intentos} intentos`);
