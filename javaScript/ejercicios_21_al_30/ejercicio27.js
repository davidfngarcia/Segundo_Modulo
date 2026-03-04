// Suma de Números Pares: Pide al usuario que ingrese números. Suma solo los números pares y repite el proceso mientras el usuario desee continuar ingresando números.
prompt = require ('prompt-sync')();
// let numero;
// let suma = 0;
// // do{
//     numero = parseFloat(prompt("ingrese un numero: "));
    
//     if (numero %2 === 0){
//         suma += numero; 
//         console.log(`la suma actual es: ${suma}`)
//     }
// }while(numero % 2 === 0  );
// console.log(`la suma de numeros pares es: ${suma}`);

let suma = 0; 
let  numero= parseInt(prompt("Ingrese un numero: "));

while (numero % 2 === 0){
    if (numero % 2 === 0){
        suma += numero;
        console.log(`la suma actual es: ${suma}`);
        numero= parseInt(prompt("Ingrese un numero: "));
    }
}
console.log(`la suma total de numeros pares es: ${suma}`);