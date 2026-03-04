// Dia de la semana: solicitar al usuario un número del 1 al 7 e imprimir el dia de la semana correspondiente (1= lunes 2= martes,...,7= Domigo)
prompt = require ('prompt-sync')();
const diaSemana= parseFloat(prompt("ingrese un numero del 1 al 7: "))
switch (diaSemana){
    case 1:
        console.log(`1=lunes`);
        break
    case 2:
        console.log(`2=martes`);
        break
    case 3:
        console.log(`3=miércoles`);
        break    
    case 4:
        console.log(`4=jueves`);
        break
    case 5:
        console.log(`5=viernes`);
        break
    case 6:
        console.log(`6=sábado`);
        break
    case 7:
        console.log(`7 = Domingo`);       
    default:
        console.log(`el numero no es válido`);
}