// divisibilidad por 5 y 3: ller un numero e indicar si es divisible por 5, por 3 o por ambos.
prompt = require ('prompt-sync')();
const division = parseInt(prompt('ingrese un numero: '));
console.log(division % 3 === 0 && division %5 === 0? 'se puede dividir por ambas':
    division %5 === 0 ? 'se puede divir por 5 ':
    division %3 === 0 ?'se puede diviir por 3 ' : 'no se puede dividir por ninguno' );