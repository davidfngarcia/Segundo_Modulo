// Filtra los números pares de [1, 2, 3, 4, 5].
const numeros= [1, 2, 3, 4, 5];
const pares= numeros.filter(function(numero){
    return numero % 2 === 0;
});
console.log(pares);

// De un array de edades [12, 18, 25, 16], obtén solo las >= 18.
const edades = [12, 18, 25, 16];
const mayores= edades.filter(function(edad){
    return edad >= 18;
});
console.log(mayores);