// rango de numeros: leer un numero e indicar si se encuentra en el rango de 1 a 10
prompt = require ('prompt-sync')();
const usuario = parseInt(prompt('ingrese un numero: '));
(usuario >1 && usuario<=10 ) ? console.log('esta en el rago de 1 a 10') : console.log('no esta en el rango');; 
