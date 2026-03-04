//pedir al usuario una base y una altura de un rectanguloy calcular el area y perimetro
const prompt = require ('prompt-sync')();
let base = parseFloat(prompt("Ingrese la base: "));
let altura = parseFloat(prompt("Ingrese la altura: "));
area = base * altura;
console.log(`el resultado del area es:  ${area}`);
perimetro= 2 *(base+altura);
console.log(`el perimetro es de: ${perimetro}`);