//promedio de cinco números
prompt = require ('prompt-sync')();
let num1 = parseFloat(prompt("Ingrese el primer numero: "));
let num2 = parseFloat(prompt("Ingrese el segundo numero: "));
let num3 = parseFloat(prompt("Ingrese el tercer numero: "));
let num4 = parseFloat(prompt("Ingrese el cuarto numero: "));
let num5 = parseFloat(prompt("Ingrese el quinto numero: "));
let suma= num1+num2+num3+num4+num5;
promedio= suma/5;
console.log(`el promedio de los numeros es de: ${promedio}`);