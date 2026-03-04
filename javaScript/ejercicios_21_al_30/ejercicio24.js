// Adivina el Número: Genera un número aleatorio entre 1 y 100. Pide al usuario que adivine el número y para continuar pidiendo intentos hasta que adivine correctamente.
prompt = require ('prompt-sync')();

const numeroSecreto= Math.floor(Math.random()*10)+1;

do {
    numero =  parseFloat(prompt("Ingrese un numero: "));
    if (numero > numeroSecreto){
        console.log('el numero es demasiado alto')
    }else if (numero <numeroSecreto){
        console.log('el numero es demasiado bajo' )
    }
}while (numero!= numeroSecreto);

console.log(`lo lograste ,el numero era ${numeroSecreto}`);