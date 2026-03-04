// Convierte [1, 2, 3] en "1, 2, 3" usando map (innecesario aquí, pero válido) + join.
const numero =  [1, 2, 3];
const doble = numero.map(function(valor){
    return valor * 2
});
const cadena= doble.join(",")

console.log(cadena);

// Formatea nombres: de ['ana', 'luis'] a "ANA, LUIS".
const nombres= ['ana', 'luis'];
const resultado= nombres.map(nombre => nombre.toUpperCase()).join(",");
console.log(resultado);