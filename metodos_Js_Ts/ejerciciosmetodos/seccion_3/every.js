// ¿Todos los números en [2, 4, 6] son pares?
let numeros = [2, 4, 6];
let pares= numeros.every(numero => numero % 2 === 0);
console.log(pares);


// En una lista de usuarios, ¿todos tienen nombre definido (no null)?

let usu= [ 1,2,3];
let todos= usu.every(usuario => typeof usuario === "null");
console.log(todos);