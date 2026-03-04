//edad en dias
prompt = require ('prompt-sync')();
let edad = parseFloat(prompt("Ingrese la edad: "))
let dias = 365*edad;
console.log(`La edad en dias es de: ${dias}`);