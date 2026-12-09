const titulo = document.getElementById("titulo");
const aviso = document.getElementById(".aviso");

if (titulo) {
    console.log(titulo.textContent);
};

const tareas = document.querySelectorAll(".tarea");
tareas.forEach((tarea, indice) => {
    console.log(indice, tarea.textContent);
});

const textoU= document.querySelector("#textoU");
console.log(textoU);

const tareas1 = document.querySelectorAll(".tarea");

const elemento = document.querySelector(".tarea");
const padre = elemento.closest(".tarea");
console.log("el padre de tarea es:", padre);


//para obtener hijos de un elemento se usa children, devuelve coleccion de hijos.

const hijos = document.querySelector("#lista").children;
console.log(hijos);

//para obtener el primer hijo de un elemento se usa firstElementChild, devuelve el primer hijo.

const hijo = document.querySelector("#lista").firstElementChild;
console.log(hijo.textContent);

//para obtener el ultimo hijo de un elemento se usa lastElementChild, devuelve el ultimo hijo.

const hijoL = document.querySelector("#lista").lastElementChild;
console.log(hijoL.textContent);

const estatico = document.querySelectorAll(".item");
const dinamico = document.getElementsByClassName("item")

console.log("Antes estatico:", estatico.length);
console.log("Antes dinamico:", dinamico.length);

//Agregamos un elemento nuevo con la clase item al DOM.

const nuevo = document.createElement("p");
nuevo.className = "item";
nuevo.textContent = "Elemento 3";
document.getElementById("contenedor").appendChild(nuevo);

console.log("Despues estatico:", estatico.length);
console.log("Despues dinamico:", dinamico.length);

const entrada = "<strong>Aprender DOM</strong>";

const texto = document.querySelector("#textoU");
texto.innerHTML = entrada;
const campo = document.querySelector("#username");
if (campo) campo.value = "Aprendiz";

const tarea = document.querySelector(".tarea");
tarea.classList.add("destacada");
tarea.classList.remove("destacada");
tarea.classList.toggle("hecha", true);
console.log(tarea.classList.contains("destacada"));

const tarea2= document.querySelector(".tarea");
tarea2.dataset.id = "42";
tarea2.setAttribute("title", "Tarea de practica");
console.log(tarea2.dataset.id);
console.log(tarea2.getAttribute("title"));

const lista = document.querySelector("#lista");
const item = document.createElement("li");
item.classList.add("tarea");
item.textContent = "Construir DOM";
lista.appendChild(item);


const titulo1 = document.querySelector("#titulo");
titulo1.textContent = "Plan de aprendizaje";

// Cuando exista <input id="nombre">:

const campo1 = document.querySelector("#nombre");

if (campo1) campo1.value = "Estudiar eventos";
const lista1 = document.querySelector("#lista1");


lista2.addEventListener("click", (event) => {
console.log(event.type);
console.log(event.target);
console.log(event.currentTarget);

});

document.querySelector("#lista2")
    .addEventListener("click", () => {
        console.log("click llegó a la lista");
    });

//Delegar en el contenedor

const lista2 = document.querySelector("#lista2");
lista2.addEventListener("click", (event) => {

const boton = event.target.closest("button");

if (!boton || !lista2.contains(boton)) return;
const item = boton.closest("li");

if (item) item.remove();

});

//

const formulario = document.querySelector("#formulario-tareas");
const campo2 = document.querySelector("#campo-tarea");
const mensaje = document.querySelector("#mensaje-error");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const texto = campo2.value.trim();
    if (texto !== "") {
        mensaje.textContent = "escriba una tarea"
        campo2.focus();
        return;
    }
    mensaje.textContent = "";
    console.log(texto);

const nuevaTarea = document.createElement("li");   
//const nuevaTarea = document.querySelector("li");
nuevaTarea.textContent = texto;
lista.appendChild(nuevaTarea);

});  