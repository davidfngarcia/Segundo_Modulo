// Escribe un programa que permita al usuario ingresar una lista de numeros y luego muetre la suma, el promedio, el numero mayor y menor de la lista.
const prompt = require('prompt-sync')();

let lista = [];
const usuario = parseInt(prompt("Ingrese la cantidad de numeros que va tener nuestra lista: "));
for (let i = 1; i <= usuario; i++) {
    lista.push(parseInt(prompt("Ingrese un numero :")));
};
let suma = lista.reduce(usuario);
let promedio = suma / usuario



suma = num1 + num2 + num3;
promedio = suma / 3
console.log(suma);
console.log(promedio);
if (num1 > num2 && num1 > num3) {
    console.log(`el numero mayor es: ${num1}`);
} else if (num2 > num1 && num2 > num3) {
    console.log(`el numero mayor es: ${num2}`);
} else if (num3 > num1 && num3 > num2) {
    console.log(`el numero mayor es: ${num3}`);
} else {
    console.log(`los tres numeros son iguales`);
}

console.log(``);
