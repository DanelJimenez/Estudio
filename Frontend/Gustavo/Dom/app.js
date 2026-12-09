const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#tarea");
const lista = document.querySelector("#lista");
const mensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");

function actualizarContador() {
    contador.textContent = lista.children.length + " tareas";
}

function crearTarea(texto) {

    const tarea = document.createElement("li");
    const nombre = document.createElement("span");

    nombre.textContent = texto;

    const completar = document.createElement("button");

    completar.type = "button";
    completar.textContent = "Completar";
    completar.dataset.accion = "completar";
    completar.setAttribute("aria-pressed", "false");

    const eliminar = document.createElement("button");

    eliminar.type = "button";
    eliminar.textContent = "Eliminar";
    eliminar.dataset.accion = "eliminar";

    tarea.append(nombre, completar, eliminar);

    return tarea;
}

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const texto = campo.value.trim();

    if (texto === "") {

        mensaje.textContent = "Escribe una tarea válida.";
        campo.focus();

        return;
    }

    const nuevaTarea = crearTarea(texto);

    lista.append(nuevaTarea);

    actualizarContador();

    formulario.reset();

    campo.focus();

    mensaje.textContent = "Tarea agregada correctamente.";
});

lista.addEventListener("click", function(evento) {

    const boton = evento.target.closest("button");

    if (!boton || !lista.contains(boton)) {
        return;
    }

    const tarea = boton.closest("li");

    if (!tarea) {
        return;
    }

    if (boton.dataset.accion === "eliminar") {

        tarea.remove();

        mensaje.textContent = "Tarea eliminada correctamente.";

        campo.focus();

    } else if (boton.dataset.accion === "completar") {

        const completada = tarea.classList.toggle("hecha");

        boton.setAttribute("aria-pressed", String(completada));

        if (completada) {

            mensaje.textContent = "Tarea completada.";

        } else {

            mensaje.textContent = "Tarea pendiente.";
        }
    }

    actualizarContador();
});