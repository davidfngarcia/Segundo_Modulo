const input = document.getElementById("tareaInput");
const btnAgregar = document.getElementById("btnAgregar");
const lista = document.getElementById("listaTareas");

// const btnEliminarTodasHTML = `<button id="btnEliminarTodas" class="boton"> Eliminar listas</button>`;
// document.body.insertAdjacentHTML('beforeend',btnEliminarTodasHTML);
// const btnEliminarTodas = document.getElementById("btnEliminarTodas");

function crearTarea(texto){
    const li = document.createElement('li');
    li.textContent = texto;
 
    // const btnEditar = document.createElement('button');
    // btnEditar.innerHTML = `Editar`;
    // btnEditar.addEventListener('click', () => {
    //     const nuevoTexto = prompt('Editar una tarea: ', li.firstChild.textContent);
    //     if (nuevoTexto !== null && nuevoTexto.trim() !=="" ){
    //         li.firstChild.textContent = nuevoTexto;

    //     }
    // });

    const btnEliminar = document.createElement('button');
    btnEliminar.innerHTML = `Eliminar`;
    btnEliminar.addEventListener('click', () =>{
        li.remove();
        
    })

    // li.appendChild(document.createTextNode(' '));
    // li.appendChild(btnEditar);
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
