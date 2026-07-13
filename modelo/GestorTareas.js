import { Heap } from "./Heap.js";

export class GestorTareas {

    constructor() {

        this.heap = new Heap();

    }

    agregarTarea(tarea) {

        this.heap.insertar(tarea);

    }

    completarTareaPrioritaria() {

        return this.heap.extraerMaximo();

    }

    obtenerTodas() {

        return this.heap.obtenerElementos();

    }

}