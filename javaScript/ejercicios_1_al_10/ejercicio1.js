// caluladora simple,
// const prompt = require ('prompt-sync')();
// function calculadora() {
//     const valor1 = parseFloat(prompt("ingrese un numero: "));
//     const valor2 = parseFloat(prompt("ingrese un numero: "));
// }
const prompt = require ('prompt-sync')();
let valor1 = parseFloat(prompt("Ingrese un número: "));
let valor2 = parseFloat(prompt("Ingrese otro número: "));
const suma = valor1 + valor2;
const resta = valor1 - valor2;
const multiplicacion = valor1 * valor2;
if (valor2 !== 0){
    division= valor1/valor2;
}else{
    division= 'no se puede dividir dentro de 0'
}
console.log (`el resultado del ${valor1} + ${valor2} es ${suma}`);
console.log (`el resultado del ${valor1} - ${valor2} es ${resta}`);
console.log (`el resultado del ${valor1} * ${valor2} es ${multiplicacion}`);
console.log (`el resultado del ${valor1} / ${valor2} es ${division}`);

