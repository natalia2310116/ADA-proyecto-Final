export class Tarea {

    constructor(id, descripcion, prioridad, fecha) {

        this.id = Number(id);
        this.descripcion = descripcion;
        this.prioridad = prioridad;
        this.fecha = fecha;

    }

    obtenerValorPrioridad() {

        switch (this.prioridad) {

            case "Alta":
                return 3;

            case "Media":
                return 2;

            default:
                return 1;

        }

    }

}