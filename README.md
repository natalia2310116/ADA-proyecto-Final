# Gestión_Univalle

## Sistema de Gestión de Tareas Académicas

**Gestión_Univalle** es una aplicación web desarrollada en **JavaScript**, utilizando el patrón de arquitectura **MVC (Modelo - Vista - Controlador)**, diseñada para gestionar tareas académicas de estudiantes de la Universidad del Valle.

El proyecto implementa dos estructuras de datos fundamentales estudiadas en el curso:

* **Montículo Binario (Max Heap)** para administrar las tareas según su prioridad.
* **Árbol AVL** para indexar y buscar tareas eficientemente mediante un identificador único.

---

# Integrantes

* Yoselin Natalia Cardona S
* Sebastian Orejuela Albornoz

---

# Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript (ES6 Modules)
* Visual Studio Code
* Live Server (Extensión de Visual Studio Code)

---

# Arquitectura del Proyecto

El proyecto sigue el patrón de diseño **MVC**.

```text
Gestion_Univalle
│
├── index.html
│
├── css
│   ├── estilos.css
│   └── responsive.css
│
├── modelo
│   ├── Tarea.js
│   ├── Heap.js
│   ├── NodoAVL.js
│   ├── AVL.js
│   └── GestorTareas.js
│
├── controlador
│   └── AppController.js
│
├── vista
│   └── Vista.js
│
├── img
│
└── pruebas
    ├── pruebaHeap.js
    ├── pruebaAVL.js
    └── pruebaSistema.js
```

---

# Funcionalidades

La aplicación permite:

* Agregar tareas académicas.
* Asignar prioridades (Alta, Media y Baja).
* Registrar fecha de vencimiento.
* Buscar tareas mediante su ID.
* Obtener la tarea de mayor prioridad.
* Completar tareas.
* Eliminar tareas del sistema.
* Mantener sincronizados el Heap y el Árbol AVL.

---

# Estructuras de Datos Implementadas

## Max Heap

El montículo binario administra las tareas según su prioridad.

Operaciones implementadas:

* Inserción
* Extracción de la tarea más prioritaria
* Heapify Up
* Heapify Down

Complejidad:

| Operación      | Complejidad |
| -------------- | ----------- |
| Insertar       | O(log n)    |
| Extraer        | O(log n)    |
| Obtener máximo | O(1)        |

---

## Árbol AVL

El árbol AVL indexa las tareas utilizando el identificador único.

Operaciones implementadas:

* Inserción
* Búsqueda
* Eliminación
* Rotación simple izquierda
* Rotación simple derecha
* Rotación doble izquierda-derecha
* Rotación doble derecha-izquierda

Complejidad:

| Operación | Complejidad |
| --------- | ----------- |
| Buscar    | O(log n)    |
| Insertar  | O(log n)    |
| Eliminar  | O(log n)    |

---

# Requisitos

Antes de ejecutar el proyecto se debe tener instalado:

* Visual Studio Code
* Navegador web actualizado (Google Chrome, Microsoft Edge o Mozilla Firefox)
* Extensión **Live Server** para Visual Studio Code

No es necesario instalar Node.js ni librerías externas, ya que el proyecto utiliza únicamente HTML, CSS y JavaScript.

---

# Instalación

1. Descargar o clonar el repositorio.

```bash
git clone <URL_DEL_REPOSITORIO>
```

2. Abrir la carpeta **Gestion_Univalle** en Visual Studio Code.

3. Instalar la extensión **Live Server** si aún no está instalada.

4. Verificar que la estructura del proyecto se encuentre completa.

---

# Ejecución del Proyecto

1. Abrir el proyecto en Visual Studio Code.

2. Localizar el archivo:

```text
index.html
```

3. Hacer clic derecho sobre el archivo.

4. Seleccionar:

```text
Open with Live Server
```

5. El navegador abrirá automáticamente la aplicación.

Si no se abre automáticamente, copiar la dirección generada por Live Server, normalmente:

```text
http://127.0.0.1:5500/
```

o

```text
http://localhost:5500/
```

y abrirla en el navegador.

---

# Casos de Prueba

## Inserción

Agregar varias tareas con prioridades diferentes y verificar que el Heap conserve el orden de prioridad.

## Eliminación

Completar tareas y verificar que sean eliminadas correctamente tanto del Heap como del Árbol AVL.

## Búsqueda

Buscar tareas mediante su ID y comprobar que la búsqueda sea eficiente.

## Balanceo

Insertar una secuencia ordenada de identificadores y verificar que el Árbol AVL mantenga su equilibrio mediante las rotaciones correspondientes.

---

# Ejemplo de Uso

1. Agregar una tarea con prioridad Alta.
2. Agregar una tarea con prioridad Media.
3. Agregar una tarea con prioridad Baja.
4. Buscar una tarea por su ID.
5. Completar la tarea de mayor prioridad.
6. Verificar que la lista de tareas se actualice correctamente.

---

# Objetivos Académicos

Este proyecto permite comprender:

* El funcionamiento de las colas de prioridad mediante montículos binarios.
* La implementación de árboles AVL con rebalanceo automático.
* La aplicación del patrón MVC en el desarrollo de aplicaciones web.
* La optimización de búsquedas mediante estructuras de datos avanzadas.
* El análisis de complejidad temporal de operaciones fundamentales.

---

# Licencia

Proyecto desarrollado con fines académicos la Universidad del Valle.

