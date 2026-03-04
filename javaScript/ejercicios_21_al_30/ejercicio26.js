//Numero positivo: pide al usuario que un número. Repite el procesomientras el número ingresado sea negativo. Al final, imprime el número positivo obtenido.
prompt = require ('prompt-sync')();
let numero ;
let suma= 0;

do {
    numero = parseFloat(prompt("Ingrese un numero: "));
    suma += numero ;
} while (numero < 0);

console.log(`la suma total es de: ${suma}`);