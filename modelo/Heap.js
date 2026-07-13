export class Heap {

    constructor() {

        this.heap = [];

    }

    obtenerPadre(i) {

        return Math.floor((i - 1) / 2);

    }

    obtenerIzquierdo(i) {

        return (2 * i) + 1;

    }

    obtenerDerecho(i) {

        return (2 * i) + 2;

    }

    intercambiar(i, j) {

        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];

    }

    insertar(tarea) {

        this.heap.push(tarea);

        this.heapifyUp();

    }

    heapifyUp() {

        let indice = this.heap.length - 1;

        while (indice > 0) {

            let padre = this.obtenerPadre(indice);

            if (
                this.heap[indice].obtenerValorPrioridad() >
                this.heap[padre].obtenerValorPrioridad()
            ) {

                this.intercambiar(indice, padre);

                indice = padre;

            } else {

                break;

            }

        }

    }

    extraerMaximo() {

        if (this.heap.length === 0)
            return null;

        if (this.heap.length === 1)
            return this.heap.pop();

        const maximo = this.heap[0];

        this.heap[0] = this.heap.pop();

        this.heapifyDown();

        return maximo;

    }

    heapifyDown() {

        let indice = 0;

        while (true) {

            let mayor = indice;

            let izquierdo = this.obtenerIzquierdo(indice);

            let derecho = this.obtenerDerecho(indice);

            if (
                izquierdo < this.heap.length &&
                this.heap[izquierdo].obtenerValorPrioridad() >
                this.heap[mayor].obtenerValorPrioridad()
            ) {

                mayor = izquierdo;

            }

            if (
                derecho < this.heap.length &&
                this.heap[derecho].obtenerValorPrioridad() >
                this.heap[mayor].obtenerValorPrioridad()
            ) {

                mayor = derecho;

            }

            if (mayor === indice)
                break;

            this.intercambiar(indice, mayor);

            indice = mayor;

        }

    }

    obtenerElementos() {

        return this.heap;

    }

}