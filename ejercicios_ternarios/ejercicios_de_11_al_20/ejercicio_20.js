// dia hábil o fin de semana: pedir al usuario un numero del 1 al 7 e indicar si es un dia habil (1-5) o un fin de semana (6-7).
prompt = require ('prompt-sync')();
const dia = parseInt(prompt('ingrese un numero del 1 al 7: '));
console.log( dia>=1 && dia <=5 ? 'dia hábil' :
    dia>=6 && dia <=7 ? 'fin de semana': 'no existe ese dia '
);