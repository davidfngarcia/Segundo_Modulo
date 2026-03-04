// Dia habil o Fin de semana: pedir al usuario un número del (1-5) e indicar si es un dia habil o un fin de semana (6-7).
const prompt = require('prompt-sync')();
const diaSemana = parseFloat(prompt("ingrese un numero del 1 al 7: "));
if (diaSemana >= 1 && diaSemana <= 5){
    console.log(`dia hábil`);
}else if (diaSemana >= 6 && diaSemana <=7){
    console.log(`Fin de semana`);
}else{
    console.log(`Día no válido`);
}
