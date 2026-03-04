// Verifica si hay algún número negativo en [1, -2, 3].

const numeros = [1, -2, 3];
const negativo = numeros.some(number => number < 0);
console.log(negativo);  

// En una lista de tareas [{completada: true}, {completada: false}], ¿hay al menos una incompleta?
let tareas= [{completada: true}, {completada: false}];
let resultado= tareas.some(tarea => !tarea.completada);
console.log(resultado);