// calculo de descuento: precio original,descuento del producto y precio a pagar.
prompt = require ('prompt-sync')();
const producto = parseFloat(prompt("Ingrese el pr ecio del producto: "));
console.log(`El precio del producto original es de: ${producto}`);
const descuentoProducto = producto/10;
console.log(`El decuento del producto es de: ${descuentoProducto}`);
const precioPagar = producto - descuentoProducto;
console.log(`El precio a pagar del producto es de: ${precioPagar}`) 
