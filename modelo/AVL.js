import { NodoAVL } from "./NodoAVL.js";

export class AVL {

    constructor() {

        this.raiz = null;

    }

    altura(nodo){

        return nodo ? nodo.altura : 0;

    }

    balance(nodo){

        if(!nodo)

            return 0;

        return this.altura(nodo.izquierda)-this.altura(nodo.derecha);

    }

    rotacionDerecha(y){

        let x = y.izquierda;

        let t2 = x.derecha;

        x.derecha = y;

        y.izquierda = t2;

        y.altura = Math.max(

            this.altura(y.izquierda),

            this.altura(y.derecha)

        )+1;

        x.altura = Math.max(

            this.altura(x.izquierda),

            this.altura(x.derecha)

        )+1;

        return x;

    }

    rotacionIzquierda(x){

        let y = x.derecha;

        let t2 = y.izquierda;

        y.izquierda = x;

        x.derecha = t2;

        x.altura = Math.max(

            this.altura(x.izquierda),

            this.altura(x.derecha)

        )+1;

        y.altura = Math.max(

            this.altura(y.izquierda),

            this.altura(y.derecha)

        )+1;

        return y;

    }

    insertar(tarea){

        this.raiz = this._insertar(

            this.raiz,

            tarea

        );

    }
    _insertar(nodo,tarea){

        if(nodo==null)

            return new NodoAVL(tarea);

        if(tarea.id<nodo.tarea.id)

            nodo.izquierda=this._insertar(

                nodo.izquierda,

                tarea

            );

        else if(tarea.id>nodo.tarea.id)

            nodo.derecha=this._insertar(

                nodo.derecha,

                tarea

            );

        else

            return nodo;

        nodo.altura=1+

        Math.max(

            this.altura(nodo.izquierda),

            this.altura(nodo.derecha)

        );

        let balance=this.balance(nodo);

        // Izquierda Izquierda

        if(balance>1 && tarea.id<nodo.izquierda.tarea.id)

            return this.rotacionDerecha(nodo);

        // Derecha Derecha

        if(balance<-1 && tarea.id>nodo.derecha.tarea.id)

            return this.rotacionIzquierda(nodo);

        // Izquierda Derecha

        if(balance>1 && tarea.id>nodo.izquierda.tarea.id){

            nodo.izquierda=

            this.rotacionIzquierda(

                nodo.izquierda

            );

            return this.rotacionDerecha(nodo);

        }

        // Derecha Izquierda

        if(balance<-1 && tarea.id<nodo.derecha.tarea.id){

            nodo.derecha=

            this.rotacionDerecha(

                nodo.derecha

            );

            return this.rotacionIzquierda(nodo);

        }

        return nodo;

    }

    buscar(id){

        return this._buscar(

            this.raiz,

            id

        );

    }

    _buscar(nodo,id){

        if(nodo==null)

            return null;

        if(id==nodo.tarea.id)

            return nodo.tarea;

        if(id<nodo.tarea.id)

            return this._buscar(

                nodo.izquierda,

                id

            );

        return this._buscar(

            nodo.derecha,

            id

        );
    }
}