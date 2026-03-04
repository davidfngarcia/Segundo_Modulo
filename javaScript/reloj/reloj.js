function reloj (){
    const datos = new Date();
    let horas = datos.getHours();
    let minutos = datos.getMinutes();
    let segundos = datos.getSeconds();
    horas = horas < 10 ? '0' +horas : horas;
    minutos = minutos < 10 ? '0' +minutos : minutos;
    segundos = segundos < 10 ? '0' +segundos : segundos;
    const tiempo = `${horas}:${minutos}:${segundos}`
    document.getElementById('hora').textContent = tiempo;
};

setInterval(reloj,100);
reloj();