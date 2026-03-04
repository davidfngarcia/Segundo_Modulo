// Aprobado o Reprobado: pedir al usuario su calificación y determinar si esta aprobado (calificación mayor o igual a 60 o reprobado)
prompt = require ('prompt-sync')();
const usuario = parseInt(prompt('ingree su calificacion: '));
(usuario >= 60) ? console.log('Aprobado') : console.log('Reprobado');;