// Suma todos los números en [1, 2, 3, 4].
let numeros= [1, 2, 3, 4];
let suma= numeros.reduce((acumulador,num)=> acumulador + num, 0);
console.log(suma);


// Cuenta cuántas veces aparece la letra 'a' en ['a', 'b', 'a', 'c', 'a'].
let letras= ['a', 'b', 'a', 'c', 'a'];
let contador = letras.reduce((contador,letra) => contador + Number(letra==='a'),0)
console.log(contador);