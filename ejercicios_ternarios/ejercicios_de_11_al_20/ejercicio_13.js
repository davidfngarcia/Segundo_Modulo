//  dia de la semana: solicitar al usuario un numero del 1 al 7 e imprimir el dia de la semana correspondiente(1=lunes, 2=martes,..., 7=domingo).
prompt = require ('prompt-sync')();
const usuario= parseInt(prompt('ingrese un numero: '))
console.log( usuario == 1 ? "lunes" : 
    usuario == 2 ? "martes":
    usuario == 3 ? "miercoles": 
    usuario == 4 ? "jueves":
    usuario == 5 ? "viernes":
    usuario == 6 ? "sabado":
    usuario == 7 ? "domingo" : "no es un dia de la semana"
) ;