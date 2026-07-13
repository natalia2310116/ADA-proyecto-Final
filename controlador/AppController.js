import { Vista } from "../vista/Vista.js";
import { GestorTareas } from "../modelo/GestorTareas.js";
import { Tarea } from "../modelo/Tarea.js";

const vista = new Vista();
const gestor = new GestorTareas();

document
    .getElementById("formTarea")
    .addEventListener("submit", agregarTarea);

document
    .getElementById("btnPrioridad")
    .addEventListener("click", completar);

function agregarTarea(e) {

    e.preventDefault();

    const datos = vista.obtenerFormulario();

    const tarea = new Tarea(

        datos.id,

        datos.descripcion,

        datos.prioridad,

        datos.fecha

    );

    gestor.agregarTarea(tarea);

    vista.mostrarTabla(

        gestor.obtenerTodas()

    );

    vista.limpiarFormulario();

}

function completar() {

    const tarea = gestor.completarTareaPrioritaria();

    if (tarea == null) {

        alert("No existen tareas.");

        return;

    }

    alert(

        "Tarea completada:\n\n" +

        tarea.descripcion

    );

    vista.mostrarTabla(

        gestor.obtenerTodas()

    );

}
