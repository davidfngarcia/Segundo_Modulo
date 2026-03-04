// escribe un programa que genere un numero aleatorio entre 1 y 100 y permita al usuario adivinarlo intentar el programa debe dar pistas si el numero ingresado es mayor al numero aleatorio
const prompt = require ('prompt-sync')();

const numeroSecreto= Math.floor(Math.random()*100)+1;
let usuario;

do{
    usuario = parseInt(prompt("Ingrese un numero de 1 y 100: "));
    if(usuario > numeroSecreto){
        console.log('el numero es mayor, sigue intentando');
    }else if(usuario < numeroSecreto){
        console.log('el numero es menor, sigue intentando');
    }else{
        console.log('solo se aceptan numeros');
    }

}while(usuario !== numeroSecreto)
console.log(`¡¡Lo lograste adivinastes el numero oculto!!`);
