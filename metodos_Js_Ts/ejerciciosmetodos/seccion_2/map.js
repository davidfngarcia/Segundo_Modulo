// Duplica cada número en [1, 2, 3] usando map.

numero =  [1, 2, 3];
const doble = numero.map(function(valor){
    return valor * 2
});

console.log(doble);

// Convierte un array de nombres ['ana', 'luis'] a mayúsculas usando map.
nombres= ['ana', 'luis'];
const nombresMayuscula= nombres.map(nombre => nombre.toUpperCase());
console.log(nombresMayuscula);