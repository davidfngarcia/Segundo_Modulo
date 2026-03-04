//Aprobado o reprobado: Pedir al usuario su calificación y determinar si esta aprobado (calificación mayor o igual a 60 o reprobado).
prompt = require ('prompt-sync')();
const calificacion = parseFloat(prompt("ingrese la calificación: "));
if (calificacion>= 60){
    console.log(`Aprobado`);
}else {
    console.log(`Reprobado`);
}