const tareas = [
    { id: 1, descripcion: "Hacer mercado", completada: true },
    { id: 2, descripcion: "Estudiar para la prueba", completada: false },
    { id: 3, descripcion: "Sacar a pasear a Tobby", completada: false }
];

const inputTarea = document.querySelector("#nuevaTareaInput");
const btnAgregar = document.querySelector("#btnAgregar");
const tbodyTareas = document.querySelector("#listaTareas");
const spanTotal = document.querySelector("#totalTareas");
const spanRealizadas = document.querySelector("#totalRealizadas");

const actualizarResumen = () => {
    spanTotal.textContent = tareas.length;
    const realizadas = tareas.filter(tarea => tarea.completada === true).length;
    spanRealizadas.textContent = realizadas;
};

const renderizarTareas = () => {
    console.log(tareas);
    let html = "";
    
    tareas.forEach(tarea => {
        const claseTexto = tarea.completada ? "completada" : "";
        const isChecked = tarea.completada ? "checked" : "";

        html += `
            <tr>
                <td>${tarea.id}</td>
                <td class="${claseTexto}">${tarea.descripcion}</td>
                <td>
                    <input type="checkbox" ${isChecked} onchange="cambiarEstado(${tarea.id})">
                </td>
                <td>
                    <button class="btn-eliminar" onclick="borrarTarea(${tarea.id})">X</button>
                </td>
            </tr>
        `;
    });

    tbodyTareas.innerHTML = html;
    actualizarResumen();
};

btnAgregar.addEventListener("click", () => {
    const descripcionNueva = inputTarea.value;

    if (descripcionNueva.trim() !== "") {
        const nuevoId = tareas.length > 0 
            ? tareas[tareas.length - 1].id + 1 
            : 1;
        
        tareas.push({
            id: nuevoId,
            descripcion: descripcionNueva,
            completada: false
        });
        
        inputTarea.value = ""; 
        renderizarTareas(); 
    } else {
        alert("Escribe una tarea");
    }
});

const borrarTarea = (id) => {
    const index = tareas.findIndex(tarea => tarea.id === id);
    if (index !== -1) {
        tareas.splice(index, 1);
        renderizarTareas();
    }
};

const cambiarEstado = (id) => {
    const index = tareas.findIndex(tarea => tarea.id === id);
    if (index !== -1) {
        tareas[index].completada = !tareas[index].completada;
        renderizarTareas();
    }
};

renderizarTareas();