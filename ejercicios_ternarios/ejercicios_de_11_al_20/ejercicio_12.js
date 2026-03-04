//par o impar: leer un numero e indicar si es par o impar.
prompt = require ('prompt-sync')();
const usuario= parseInt(prompt('ingrese un numero: '));
(usuario %2==0) ? console.log('par') : console.log('impar');