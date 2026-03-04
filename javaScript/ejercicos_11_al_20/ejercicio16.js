// Rango de numeros: leer un numero e indicar si se encuentra en el rango de 1 a 10.

const prompt = require('prompt-sync')();
const numero = parseFloat(prompt("Ingrese un número del 1 al 10: "));

if (numero >= 1 && numero <= 10) {
  console.log("Este número está en el rango del 1 al 10");
} else {
  console.log("El número no está en el rango");
}

let estaEnRango = false;
for (let i = 1; i<=10; i++) {
  if (numero ===i) {
    estaEnRango = true;
    break; 
  }
}

if (estaEnRango == true){
  console.log("esta en el rango")
}else {
  console.log("No está en el rango")
}