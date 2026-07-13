export class Vista {

    obtenerFormulario() {

        return {

            id: document.getElementById("id").value,

            descripcion: document.getElementById("descripcion").value,

            prioridad: document.getElementById("prioridad").value,

            fecha: document.getElementById("fecha").value

        };

    }

    limpiarFormulario() {

        document.getElementById("formTarea").reset();

    }

    mostrarTabla(lista) {

        const tabla = document.getElementById("tablaTareas");

        tabla.innerHTML = "";

        lista.forEach(tarea => {

            tabla.innerHTML += `

                <tr>

                    <td>${tarea.id}</td>

                    <td>${tarea.descripcion}</td>

                    <td>${tarea.prioridad}</td>

                    <td>${tarea.fecha}</td>

                </tr>

            `;

        });

    }

}