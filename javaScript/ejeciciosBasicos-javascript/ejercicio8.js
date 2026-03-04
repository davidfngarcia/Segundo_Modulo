// dias a segundo.
prompt = require ('prompt-sync')();
const dias= parseFloat(prompt("Ingrese la cantidad en dias:"));
const segundos= 3600/dias;
console.log(`la cantidad de dias a segundos es de: ${segundos}`)