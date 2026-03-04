//conversion de temperatura de °c a °f
prompt = require ('prompt-sync')();
let celcius = parseFloat(prompt("ingrese la temperatura en °c: "));
let farenge=  celcius*(9/5)+32;
console.log(`la temperatura de °c a °f es de: ${farenge}`);
