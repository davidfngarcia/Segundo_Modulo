// categoria de edad: solicitar la edad de una persona y clasificarla en categorias: niños(0-12), adolescentes(13-17), adulto(18-64), adulto mayor (65 o mas).
const prompt = require('prompt-sync')();
const edad= parseFloat(prompt("Ingrese la edad de la persona: "))
if (edad >=0 && edad <=12){
    console.log(`niño/a`)
}else if (edad >= 13 && edad <= 17){
    console.log(`adolescente`)
}else if(edad >= 18 && edad <= 64){
    console.log(`adulto`)
}else if (edad >= 65 && edad <= 120){
    console.log(`adulto mayor`)
}else{
    console.log(`la edad no existe`)
}