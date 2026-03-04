// minutos a horas
prompt = require ('prompt-sync')();
const minutos= parseFloat(prompt("lngrese la cantidad de minutos: "));
const hora= minutos/60;
console.log(`la cantidad de minutos a horas es de: ${hora}`);