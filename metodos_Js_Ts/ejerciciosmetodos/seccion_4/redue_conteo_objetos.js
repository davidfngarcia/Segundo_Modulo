// Cuenta elementos por categoría: ['fruta', 'verdura', 'fruta'] → { fruta: 2, verdura:1 }.
const categorias = ['fruta', 'verdura', 'fruta'];
const conteo = categorias.reduce((contador, categoria) => {
    contador[categoria] = (contador[categoria] || 0) + 1
    return contador
}, {})
console.log(conteo);


// Encuentra la palabra más larga en ['hola', 'JavaScript', 'mundo'] usando reduce.
const palabras = ['hola', 'JavaScript', 'mundo'];
const resultado = palabras.reduce((acumulador, palabraActual) => {
    return palabraActual.length > acumulador.length ? palabraActual : acumulador;
}, '');
console.log(resultado);