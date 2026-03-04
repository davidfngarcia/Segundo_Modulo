//determinar un producto si se puede comprar un producto con un descuento el carro vale 1500 y el descuento es 25%
// const Precio_Producto = 1500;
// const Descuento = 0.25;

// if (Precio_Producto >|1125 && Descuento >= 0.25) {
//     console.log("el producto se puede comprar");
//     } else {
//         console.log("el producto no se puede comprar");
// }

//si la temperatura es mayor a 20° o si no esta lloviendo si una de las dos condicones es verdadera aregsr un mensaje que diga es un buen dia para pasear  o si otro mensaje que diga mejor quedarse en casa
//  const  temperatura=20;
//  const lloviendo= false;
//  if (temperatura<20 || !lloviendo ) {
//     console.log("es un buen dia para salir");
// } else {
//     console.log ("es mejor quedarse en casa");
// }

//crea un pequeño programa que indique si un usuario a iniciado o no esta autenticado, sino esta autenticado imprimir por consola, acceso denegado si esta autenticado,imprimir bienvenido.

// const usuario_autenticado = true;

// if (!usuario_autenticado) {
//     console.log("acceso denegado");
// }else{
//     console.log("Bienvenido");
// }

//escribe un programa que pida al usuario una palabra o frase y cuenta cuantas vocales contiene al final, muestre el resultao por consola con un mensaje que diga: la cantidad de vocales y cuantos vocales. 

// const prompt = require('prompt-sync')();

// function contarVocales(frase) {
//     let contador= 0;

//     for (let i=0 ; i<frase.length; i++) {
//         let cantidadVocales = frase[i];
//         if ( cantidadVocales === "a" || cantidadVocales==="e" || cantidadVocales === "i" || cantidadVocales==="o" || cantidadVocales === "u" ){
//             contador ++;
//         } 
//     };

//     return `La frase tiene ${contador} vocales.`;
// }

// const palabra = prompt('Ingrese una palabra o frase: ').toLocaleLowerCase();
// console.log(contarVocales(palabra));

//crea 3 variables uno que tenga tu nombre que sea de tipo string , dos la edad de tipo numero y tres tipo buleano template literals que incluya las tres variables yo me llamo {nombre} tengo {edad} años y me gusta programar.

// const nombre = "mariandre";
// const edad = 18;
// const gustaProgramar = true;
// const mensaje = `Me llamo ${nombre} tengo ${edad} años y me gusta programar ${gustaProgramar}`;
// console.log(mensaje);




// escribe un programa que tenga una variable con el número de la semana muestre por consola el dia correspondiente si el numero es menor que 1 o mayor que 7 que diga dia invalido.

// var diaSemana = 5 ;
// switch (diaSemana) {
//     case 1:
//         console.log("lunes")
//         break;
//     case 2:
//         console.log("Martes");
//         break;
//     case 3:
//         console.log("miércoles");
//         break;
//     case 4:
//         console.log("Jueves");
//         break;
//     case 5:
//         console.log("viernes");
//         break;
//     case 6:
//         console.log("sábado");
//         break;
//     case 7:
//         console.log("domingo");
//         break;
//     default:
//         console.log("Día Inválido")

// }


//imprime por cosola los numeros del uno al diez solo los numero pares.
// let i=1
// while (i<=10) {
//     if (i%2==0) {
//         console.log(i)
//         }
//         i++;
// }


//crea una funcion llamada area rectangulo que reciba dos parametros base por altura y que devuelva area incluya una validacion si algun parametro no es un numero positivo la funcion debe devolver null.

// function validarParametros (base, altura) {
//     if (base <=0 || altura <=0){
//         return null
//     }
//     return base * altura
// }
// console.log (validarParametros(5, 0));
    
// partiendo del array const numeros = {3,7,2,9,5}; usa el metodo map para obtener un nuevo array con cada numero multiplicado por 2 usa el metodo filter para quedarte solo con los mayores que 5, usa el metodo reduce para sumar todos los valores del array  imprime los tres resultados por consola.
      

// const numeros = [3,7,2,9,5];
// const metodo1 = numeros.map (function(multiplo2){
//     return multiplo2 *2;
// });
// console.log(metodo1);

// const numeros2 = [3,8,2,9,5];
// const metodo2 = numeros.filter( multiplo3 => multiplo3 > 5);
// console.log(metodo2)

// const numeros3 = [3,7,2,9,5];
// const metodo3 = numeros.reduce((sumar,numeros) => sumar + numeros, 1);
// console.log(metodo3);


//crea  un objeto llamado persona con las siguientes propiedades nombre, edad, hobbys, saludar (el metodo que devuelva hola soy nombre, edad, despues añade un nuevo hobby al array, ejecuta el metodo saludar e imprime los resultados)
// const persona = {
//     nombre : "mariandre",
//     edad: 18,
//     hobby: ["escuchar música", "leer"],
//     saludar: function(){
//         return `Hola soy ${this.nombre}, tengo ${this.edad} años`;
//         } 
// }
// persona.hobby.push("ver kdramas");
// console.log(persona.hobby);