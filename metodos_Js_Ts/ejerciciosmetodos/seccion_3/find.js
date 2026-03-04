// Encuentra el primer número mayor que 5 en [3, 6, 2, 8].
let numeros= [3, 6, 2, 8];
let mayor= numeros.find(numero => numero > 5);
console.log(mayor);


// En [{id: 1, nombre: 'Ana'}, {id: 2, nombre: 'Luis'}], encuentra el objeto con id = 2.
const usuarios = [{id: 1, nombre: 'Ana'}, {id: 2, nombre: 'Luis'}];
const  idEncontrado= usuarios.find(usuario => usuario.id === 2);
console.log(idEncontrado);