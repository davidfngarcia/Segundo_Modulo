// Validación de Contraseña: Solicita al usuario que ingrese una contraseña. Continúa pidiendo la contraseña hasta que coincida con una contraseña predefinida. Luego, imprime un mensaje de acceso concedido.
prompt = require ('prompt-sync')();
let contrasenia= 'imaginacion';
let usuario;

do{
    usuario = prompt("Ingrese la contraseña: ");
    if(usuario !== contrasenia ){
        console.log("contrasenia invalida");
    }
} while (usuario !== contrasenia);
console.log("Acceso Concedio");