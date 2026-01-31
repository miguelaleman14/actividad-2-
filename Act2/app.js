class Tarea {
  constructor(nombre) {
    this.nombre = nombre;
    this.completa = false;
  }

  completar() {
    this.completa = !this.completa;
  }

  editar(nuevoNombre) {
    this.nombre = nuevoNombre;
  }
}

class GestorDeTareas {
  constructor() {
    this.tareas = [];
  }

  agregarTarea(nombre) {
    const tarea = new Tarea(nombre);
    this.tareas.push(tarea);
    this.render();
  }

  eliminarTarea(index) {
    this.tareas.splice(index, 1);
    this.render();
  }

  render() {
    listaTareas.innerHTML = "";

    this.tareas.forEach((tarea, index) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <span>${tarea.nombre}</span>
        <button class="editar">Editar</button>
        <button class="eliminar">Eliminar</button>
      `;

      li.querySelector(".editar").addEventListener("click", () => {
        const nuevoNombre = prompt("Editar tarea:", tarea.nombre);
        if (nuevoNombre) {
          tarea.editar(nuevoNombre);
          this.render();
        }
      });

      li.querySelector(".eliminar").addEventListener("click", () => {
        this.eliminarTarea(index);
      });

      listaTareas.appendChild(li);
    });
  }
}

// DOM
const input = document.getElementById("nueva-tarea");
const boton = document.getElementById("agregar-tarea");
const listaTareas = document.getElementById("lista-tareas");

const gestor = new GestorDeTareas();

boton.addEventListener("click", () => {
  const texto = input.value.trim();
  if (texto !== "") {
    gestor.agregarTarea(texto);
    input.value = "";
  }
});
