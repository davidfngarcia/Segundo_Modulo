let valor = 0;
const contador = document.getElementById("contador");
 
document.getElementById("btnAumentar").addEventListener("click", function() {
    valor++;
    contador.textContent = valor;
});
document.getElementById("btnDisminuir").addEventListener("click" , function() {
    valor--;
    contador.textContent = valor;
});
document.getElementById("btnResetear").addEventListener("click" , function() {
    valor = 0;
    contador.textContent = valor;
});