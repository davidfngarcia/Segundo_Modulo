// mayor de tres numeros:leer tres numeros e imprimir el mayor de ellos
prompt = require ('prompt-sync')();
const num1= parseInt(prompt('ingrese un numero: '));
const num2= parseInt(prompt('ingrese un numero: '));
const num3= parseInt(prompt('ingrese un numero: '));

console.log( num1 > num2 && num1 >num3 ? `${num1} es el mayor` : 
    num2 > num1 && num2 > num3 ? `${num2} es el mayor`:
    num3 > num1 && num3 > num2 ? `${num3} es el mayor`:
    num1 === num2 && num1 === num3 ? `${num1} y ${num2} son iguales`:
    num2 === num1 && num2 === num3 ? `${num2} y ${num3} son iguales`:
    num3 === num1 && num3 === num2 ? `${num1} y ${num2} son iguales` : "todos son iguales"
);