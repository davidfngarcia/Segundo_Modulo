// Suma de Números Positivos: Pide al usuario que ingrese números positivos repetidamente. Continúa sumándolos hasta que el usuario ingrese un número negativo. Luego, muestra la suma total.
prompt = require ('prompt-sync')();
let numero ;
let suma= 0;

do {
    numero = parseFloat(prompt("Ingrese un numero: "));
    suma += numero  ;
} while (numero >=0);

console.log(`la suma total es de: ${suma}`);