// Numero positivo o negativo: pedir al usuario un numero e imprimir si es negativo o positivo. 
prompt = require ('prompt-sync')();
const numero = parseFloat(prompt("ingrese un número: "));
if (numero>=0){
    console.log(`el número es positivo`);
}else{
    console.log(`El número es negativo`);
}