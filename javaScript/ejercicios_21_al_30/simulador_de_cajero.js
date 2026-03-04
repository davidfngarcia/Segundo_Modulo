prompt = require('prompt-sync')();

let usuario ="mariandre";
const pin = 1234 ;
let intentos = 0;


let saldoActual = 1000;
let salir = false;

while (intentos < 2) {
    let usuarioprompt = prompt(`Ingrese el nombre del usuario: `);
    let pinprompt = parseInt(prompt("Ingrese el pin: "));
    intentos++
    if (usuario == usuarioprompt && pin === pinprompt) {
        while (salir == false) {
            console.log("1.saldo Actual \n2.Depositar \n3.Retirar \n4.salir")
            let menu = parseInt(prompt(`Elija una de las 4 opciones: `));
            switch (menu) {
                case 1:
                    console.log(`saldo Actual de su cuenta es de: ${saldoActual}`);
                    prompt('presione enter para regresar al menu')
                    break
                case 2:
                    let depositar = parseInt(prompt("ingrese el monto:"));
                    saldoActual += depositar
                    console.log(`el saldo actual es de: ${saldoActual}`);
                    prompt("presione enter para regresar al menu ");
                    break
                case 3:
                    let retirar = parseInt(prompt(`Ingrese el monto a retirar: `));
                    if (saldoActual <= 0){
                        console.log(`No se puede retirar`);
                    }else if(retirar > saldoActual){
                        console.log(`Saldo insuficiente para retirar`);
                    }else{
                        saldoActual -= retirar;
                        console.log(`su saldo actual es de:${saldoActual}`);
                    }
                    prompt("presione enter para regresar al menu ");
                    break
        
                default:
                    console.clear();
                    console.log("¡Feliz Dia!");
                    salir = true;
            }
        }
    } else if (intentos < 2) {
        console.log("intente nuevamente");
    } else {
        console.log(("bloqueo de tarjeta"));
    }
};
