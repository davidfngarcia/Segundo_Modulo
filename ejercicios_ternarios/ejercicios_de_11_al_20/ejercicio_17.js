// categoria de edad: solicitar la edad de una persona y clasificarla en categorias: nño(0-12), adolescente(13-17),adulto(18-64), adulto mayor(65 o mas )
prompt = require ('prompt-sync')();
const edad = parseInt(prompt('ingrese una edad: '))
console.log( edad > 0 && edad <= 12 ? "niño":
    edad >= 13 && edad <=17 ? "adolescente":
    edad >= 18 && edad <=64 ? "adulto":
    edad >= 64 && edad <=150 ? "adulto mayor":"ya esta muerto"
);