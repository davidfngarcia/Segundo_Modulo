const input = document.getElementById("tareaInput");
const btnAgregar = document.getElementById("btnAgregar");
const lista = document.getElementById("listaTareas");

function crearTarea(texto){
    const li = document.createElement('li');
    li.textContent = texto;

    const btnEliminar = document.createElement('button');
    btnEliminar.innerHTML = `Eliminar`;
    btnEliminar.addEventListener('click', () =>{
        li.remove();
        
    })

    li.appendChild(document.createTextNode(' '));
    li.appendChild(btnEliminar);

    lista.appendChild(li);

}

btnAgregar.addEventListener('click', () => {
    const texto = input.value.trim();
    if(texto !== "" ){
        crearTarea(texto);
        input.value = '';
        input.focus();
    }
});

btnEliminarTodas.addEventListener('click', () =>{
    const tareas = document.querySelectorAll("#listaTareas li");
    tareas.forEach(tarea => tarea.remove())
})
