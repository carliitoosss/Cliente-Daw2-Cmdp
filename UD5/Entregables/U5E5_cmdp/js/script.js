
// APARTADO C: añade aquí el código necesario para:
// 1. Mostrar la fecha seleccionada en #resultadoFecha.
// 2. Mostrar el color seleccionado en #resultadoColor.
// 3. Mostrar el valor del deslizador en #resultadoTamano y
//    cambiar el tamaño de #textoMuestra (en píxeles).
// Utiliza querySelector, addEventListener y manejadores separados.

let fecha = document.querySelector("#fecha");
let color = document.querySelector("#color");
let tamano = document.querySelector("#tamano");
let resultadoFecha = document.querySelector("#resultadoFecha");
let resultadoColor = document.querySelector("#resultadoColor");
let resultadoTamano = document.querySelector("#resultadoTamano");
let textoMuestra = document.querySelector("#textoMuestra");

function actualizarFecha() {
    resultadoFecha.textContent = fecha.value || "Sin seleccionar";
}

function actualizarColor() {
    resultadoColor.textContent = color.value;
}

function actualizarTamano() {
    resultadoTamano.textContent = tamano.value + " px";
    textoMuestra.style.fontSize = tamano.value + "px";
}

fecha.addEventListener("change", actualizarFecha);
color.addEventListener("input", actualizarColor);
tamano.addEventListener("input", actualizarTamano);

// APARTADO D: después de añadir el botón en index.html,
// incorpora aquí la comprobación de disponibilidad de showPicker().
// Si no existe, coloca el foco en el campo de fecha.

const fechaD = document.querySelector("#fecha");
const boton = document.querySelector("#abrirCalendario");

boton.addEventListener("click", abrirCalendario);

function abrirCalendario() {
    if (typeof fecha.showPicker === "function") {
        fecha.showPicker();
    } else {
        fecha.focus();
    }
}
