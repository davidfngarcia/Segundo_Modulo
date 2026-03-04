// calculadora de descuento: leer el precio de un producto y determinar si aplica un descuento del 10%. si es asi, calcular e imprimir el precio final.solo aplica el descuento si el precio es mayor a 100
const prompt = require('prompt-sync')();
const producto= parseFloat(prompt("ingrese el precio del producto: "));
const descuento= producto / 10;
if (producto >= 100){
    console.log(`El descuento del producto es de: ${descuento}`);
    const precioPagar= producto - descuento;
    console.log(`El precio total a pagar es de: ${precioPagar}`);
}else{
    console.log(`El descuento solo aplica a productos mayor de 100`);
}