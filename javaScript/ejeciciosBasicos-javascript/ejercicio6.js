//costo de llamada telefonica
prompt = require ('prompt-sync')();
let minutos = parseFloat(prompt("Ingrese la cantidaden minutos: "));
let llamada = 0.50* minutos;
console.log(`el costo de la llamada telefónica es de: ${llamada}`);
