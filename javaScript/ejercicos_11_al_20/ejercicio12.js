//par o impar: leer un numero e indicar si es par o impar.
prompt = require ('prompt-sync')();
const numero = parseFloat(prompt("ingrese un número: "));
if (numero %2 === 0){
    console.log(`el numero es par`)
}else{
    console.log(`el numero es impar`)
}
