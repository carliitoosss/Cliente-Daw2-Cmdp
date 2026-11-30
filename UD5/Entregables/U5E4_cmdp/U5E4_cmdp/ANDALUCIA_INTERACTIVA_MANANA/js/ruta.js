// ANDALUCÍA INTERACTIVA · MAÑANA · EQUIPO 6
// El HTML, CSS, datos.js y navegacion.js ya están preparados.
// Usad las etiquetas, clases y atributos indicados en estos comentarios.
// No modifiquéis los archivos de los demás equipos.
// Los eventos deben utilizar funciones manejadoras independientes.
// No se permite innerHTML, appendChild ni document.write.
// NOMBRES DE VARIABLES AL UNIR LOS OCHO ARCHIVOS
// Todos los <script> de index.html comparten el ámbito global.
// Si declaramos arriba del archivo "const contenedor" y otro equipo hace lo
// mismo, al integrar habrá un error: el identificador ya existe.
// REGLA: las variables declaradas FUERA de funciones llevarán el prefijo
// de este equipo (ru). Ejemplos: ruContenedor, ruLista, ruIndice.
// Las variables declaradas DENTRO de una función pueden llamarse tarjeta,
// imagen, boton, lista... aunque otro equipo use esos nombres en sus funciones.
// Conservad los nombres de las funciones que ya aparecen escritas abajo.
// No introduzcáis variables globales innecesarias.
// CONSEJO PARA ESTE EQUIPO: El array de la ruta también contiene identificadores, pero SOLO en memoria: NO se almacena en localStorage.
// ESTRUCTURA HTML Y CSS: Cada visita será <div class="route-item"> con <img>, <div class="grow"> y botón <button class="small-remove" data-id="...">. Cuando no haya visitas, <p class="empty-state">.
// COMPROBACIÓN: Tras cada alta o baja, calculad otra vez la duración. Las variables locales dentro de mostrarRuta() pueden llamarse visita, fila o minutos.

// EQUIPO 6 — MI RUTA TURÍSTICA
// HTML: #ru-select, #ru-anadir, #ru-lista y #ru-total.
// Clases CSS: route-item, grow, small-remove y empty-state.
// En este ejercicio la ruta NO se almacena en localStorage.
const ruSelect = document.querySelector("#ru-select");
const ruAnadir = document.querySelector("#ru-anadir");
const ruLista = document.querySelector("#ru-lista");
const ruTotal = document.querySelector("#ru-total");
let elementosLista= document.querySelectorAll("#ru-lista>div");




// PASO 1. Preparad un array vacío para guardar identificadores de visitas.
const ruVisitas = [];

// PASO 2. Rellenad #ru-select con ocho elementos <option>, uno por
//         cada uno de los OCHO primeros monumentos.


for (let i = 0; i <= 7; i++) {
    let option = document.createElement("option");    
    option.textContent = monumentos[i].nombre;
    option.value = monumentos[i].id;
    ruSelect.append(option);
}

ruAnadir.addEventListener("click", anadirRuta);

// PASO 3. Programad el evento del botón «Añadir visita».

function anadirRuta() {
    // PASO 4. Averiguad el identificador seleccionado.
    let idMonumento = Number(ruSelect.value);
    // PASO 5. Añadidlo solo si todavía no está incluido en la ruta.
    if(!ruVisitas.includes(idMonumento)){
        ruVisitas.push(idMonumento);
    }
    // PASO 6. Actualizad visualmente la lista y el total.
    mostrarRuta();
}

function eliminarRuta(event) {
    // PASO 7. Averiguad qué identificador corresponde al botón pulsado.
    let id=Number(event.currentTarget.getAttribute("data-id"));
    // PASO 8. Quitadlo del array y volved a construir la ruta.
    let posicion = ruVisitas.indexOf(id);
    let eliminados= ruVisitas.splice(posicion, 1);
    mostrarRuta();
}
ruAnadir.addEventListener("click", mostrarRuta);
function mostrarRuta() {
    // PASO 9. Vaciad #ru-lista y preparad un acumulador de minutos.
    let contador=0;
    let duracionTotal=0;
    // PASO 10. Por cada visita del array, cread un <div class="route-item"> con:
    //          <img> (src y alt), <div class="grow"> con <h5> y <p>,
    //          y <button class="small-remove"> con texto «Eliminar».
    //          El botón llevará el atributo "data-id" con el identificador.
    //          El botón debe identificar la visita y tener su evento.
    ruLista.replaceChildren();

    if(ruVisitas.length<=0){
        let parrafoVacio=document.createElement("p");
        parrafoVacio.classList.add("empty-state");
        parrafoVacio.textContent="Añade visitas para tener una experiencia innolvidable";
        ruLista.append(parrafoVacio);
    }else{
        for (const  id of ruVisitas) {
        let monumento = monumentos.find(m=>m.id===id);
        let elemento=document.createElement("div");
        elemento.classList.add("route-item");
        let imagen=document.createElement("img");
        let ruta= monumento.imagen;
        imagen.setAttribute("src", ruta);
        let titulo= document.createElement("h5");
        titulo.textContent=monumento.nombre;
        imagen.setAttribute("alt", titulo);
        elemento.append(imagen);
        ruLista.append(elemento);
        let contenedor = document.createElement("div");
        contenedor.classList.add("grow");
        let parrafo = document.createElement("p");
        parrafo.textContent=monumento.duracion+" minutos";
        contenedor.append(titulo, parrafo);
        elemento.append(contenedor);
        let btn= document.createElement("button");
        btn.classList.add("small-remove");
        btn.setAttribute("data-id", monumento.id);
        btn.textContent="Eliminar";
        btn.addEventListener("click", eliminarRuta);
        elemento.append(btn);
        contador++;
        duracionTotal+=monumento.duracion;
    }
    }   
    // PASO 11. Sumad las duraciones de todas las visitas.
    // PASO 12. Actualizad #ru-total: «N visitas · H h M min».
    ruTotal.textContent= contador+" visitas · "+duracionTotal+" min";
    // PASO 13. Si está vacía, cread un <p class="empty-state">.
}

// PASO 14. Mostrad el estado inicial (ruta vacía).
mostrarRuta();
// COMPROBAD: dos visitas, intento duplicado, eliminación y total de cero.
