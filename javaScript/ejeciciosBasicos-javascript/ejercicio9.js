// circunferencia y area de un circulo
prompt = require ('prompt-sync')();
const radio = parseFloat(prompt("Ingrese el radio de un circulo: "));
const circunferencia = 2* 3.14159 * radio;
const area = 3.14159 * radio**2;
console.log(`la circunferencia es de: ${circunferencia}`);
console.log(`El area es de: ${area}`);