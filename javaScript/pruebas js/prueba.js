// console.log ('hola mundo');

// // ejemplo de condicionales
// nota=85;
// let nota=85
// if (nota>=90){
//     console.log ('sobresaliente');
// }else if (nota>=70){
//     console.log ('bien');
// }else{
//     console.log ('insuficiente');
// }

// ejemplo de switch
// let dia= "lunes";
// switch  (dia) {
//     case "lunes":
//         console.log ('hoy es lunes');
//         break;

//         default:
//             console.log ('el valor proporcionado no es válido');
// }

// ejemplo de bucle while 
// let i=0;
// while(i< 5) {
//     console.log ('el valor de i:' +i);
//     i++;
// }

// ejemplo de bucle do while
// let i=5;
// do {
//     console.log ('hola a todos');
//     i++;
// }while (i<5);

// ejemplo de bucle for
// for (let i = 0; i < 0; i++) {
//     console.log ('el valor de i es; ji');
// }

// ejemplo de operadores and 
// const x=5;
// const y=10;

// if (x>0 && y>0) {
//     console.log ('ambos valores son positivos');
// }else{
//     console.log ('amboas variables no son positivas');
// }

// ejemplo de operadores or
// const edad=20;

// if (edad<10 || edad>65) {
//     console.log ('tienes una edad que te pueda beneficiar');
// }else{
//     console.log ('no calificar por la edad');
// }

// ejemplo de operadores not
// const llueves=false;

// if (!llueves) {
//     console.log ('no lleve paraguas');
// } else {
//     console.log ('lleve el paraguas');
// }   


//  function saludar(){
//     console.log ('hola soy una funcion ');
// }

// saludar()

//ejemplo de funciones declarativas
// function
//  saludarProfe(profesor) {
//     console.log(`Hola ${profesor}`);
// }

// saludarProfe('Diego de García');
// saludarProfe('Juan David');

// function suma (a,b) {
//     return a + b;
// }

// console.log(suma(5,20));

// ejemplo de funciones expresión
// const squars = function (number) {
//     return number * number;
// };

// var x= squars (4);
// console.log(x);

// const factorial = function fac(n){
//     return n<2 ? 1 : n * fac(n-1);
// };

// console.log(factorial(3));F

//ejemplo de funciones anonimas
// var saludar = function(nombre) {
//     return `hola ${nombre}`;
// }

// console.log(saludar('carlos'));
// const persona= {nombre:'carlos',
//      saludar: function (){
//         console.log(`hola mi nombre es ${this.nombre}`);

//      } 
// };

// persona.saludar();

// var lista =['ganso','perro',8];
//  console.log(lista[1]);

//  var lista = new Array('ganso','perro',8);
//  console.log(lista[0]);


// const persona = {
//     nombre: 'ariel',
//     edad: 25,
//     ciudad: 'lima',
//     hablar: function()
// };
// console.log('mi nombre es ')
 
// const producto= {
//     nombre: 'manzana',
//     categoria: 'frutas',
//     precio: 1.99,
//     nutrientes:{
//         carbohidratos:0.95,
//         grasas:0.3,
//         proteinas:0.2,
//     }
// };
// console.log(producto.nutrientes)

// const nombre = parseFloat(prompt("Ingrese el nombre del estudiante"))