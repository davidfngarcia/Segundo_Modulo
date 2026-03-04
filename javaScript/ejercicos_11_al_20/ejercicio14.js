// mayor de tres numeros: leer tres numeros e imprimir el mayor de ellos
prompt = require ('prompt-sync')();
const num1 = parseFloat(prompt("Ingrese un numero: "));
const num2 = parseFloat(prompt("Ingrese un número: "));
const num3 = parseFloat(prompt("Ingrese un numero: "));
if (num1>num2 && num1>num3){
    console.log(`el numero mayor es: ${num1}`);
}else if (num2>num1 && num2>num3){
    console.log(`el numero mayor es: ${num2}`);
}else if (num3>num1 && num3>num2){
    console.log(`el numero mayor es: ${num3}`);
}else{
    console.log(`los tres numeros son iguales`);
}