// calculadora de descuento:leer el precio de un producto y determinar si aplica un descuento del 10%.si es asi,calcular e imprimir el precio final.solo aplica el descuento si el precio es mayor a 100
prompt = require('prompt-sync')();
const precio = parseInt(prompt('ingrese el precio del producto: '))
const producto = precio / 10
const precioFinal = precio - producto
console.log(precio > 100 ? `El descuento aplicado seria del ${producto} y el valor final del producto seria de ${precioFinal}` : 'El descuento se aplica únicamente a productos mayores  100');