// numero positivo o negativo: pedir al usuario un numero e imprimir si es positivo  o negativo 

prompt = require ('prompt-sync')();
const num = parseInt(prompt('ingrese un numero:'));
(num>=0) ? console.log('positivo') :console.log('negativo');