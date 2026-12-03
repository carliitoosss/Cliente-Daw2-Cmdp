// ANDALUCÍA INTERACTIVA · MAÑANA · EQUIPO 6
// El HTML, CSS, datos.js y navegacion.js ya están preparados.
// Los eventos usan funciones manejadoras independientes.
// El enunciado prohíbe innerHTML, appendChild y document.write.
// Las variables globales del equipo llevan el prefijo ru para evitar
// conflictos con las declaraciones de otros scripts de index.html.

// Referencias a los elementos del HTML que usa la ruta.
const ruSelect = document.querySelector("#ru-select");
const ruAnadir = document.querySelector("#ru-anadir");
const ruLista = document.querySelector("#ru-lista");
const ruTotal = document.querySelector("#ru-total");

// Captura los div que son hijos directos de la lista en ese momento.
// querySelectorAll devuelve una lista estática. Esta variable no se usa.
let elementosLista= document.querySelectorAll("#ru-lista>div");

// Guarda los identificadores de los monumentos añadidos, en orden.
// const permite cambiar el contenido del array con push y splice.
// El array vive en memoria y empieza vacío cada vez que se recarga la página.
const ruVisitas = [];

// Crea una opción por cada uno de los ocho primeros monumentos.
// El índice empieza en cero, así que las posiciones 0 a 7 son ocho.
for (let i = 0; i <= 7; i++) {
    let option = document.createElement("option");

    // textContent es lo que ve el usuario. value identifica el monumento.
    option.textContent = monumentos[i].nombre;
    option.value = monumentos[i].id;
    ruSelect.append(option);
}

// Registra la función que se ejecutará al pulsar «Añadir visita».
ruAnadir.addEventListener("click", anadirRuta);

function anadirRuta() {
    // El select devuelve su valor como texto. Number lo convierte a número
    // para trabajar con el mismo tipo que los identificadores del catálogo.
    let idMonumento = Number(ruSelect.value);

    // includes comprueba si el identificador ya está en la ruta.
    // Si falta, push lo añade al final del array.
    if(!ruVisitas.includes(idMonumento)){
        ruVisitas.push(idMonumento);
    }

    // Dibuja el estado actual. Si era un duplicado, el array sigue igual.
    mostrarRuta();
}

function eliminarRuta(event) {
    // currentTarget es el botón donde se registró este manejador.
    // data-id identifica el monumento de esa fila.
    let id=Number(event.currentTarget.getAttribute("data-id"));

    // indexOf devuelve la posición del identificador dentro del array.
    // splice elimina un elemento desde esa posición y devuelve un array
    // con lo eliminado. Aquí se guarda en eliminados, que después no se usa.
    let posicion = ruVisitas.indexOf(id);
    let eliminados= ruVisitas.splice(posicion, 1);

    // Reconstruye la ruta y recalcula el total después de la baja.
    mostrarRuta();
}

// Este segundo manejador también llama a mostrarRuta en cada clic.
ruAnadir.addEventListener("click", mostrarRuta);

function mostrarRuta() {
    // Cada render empieza a contar y sumar desde cero.
    let contador=0;
    let duracionTotal=0;

    // Borra los hijos de la lista, incluido un posible mensaje de ruta vacía.
    // El propio contenedor #ru-lista sigue en el HTML.
    ruLista.replaceChildren();

    if(ruVisitas.length<=0){
        // Si el array está vacío, crea el mensaje en lugar de las filas.
        let parrafoVacio=document.createElement("p");
        parrafoVacio.classList.add("empty-state");
        parrafoVacio.textContent="Añade visitas para tener una experiencia innolvidable";
        ruLista.append(parrafoVacio);
    }else{
        for (const  id of ruVisitas) {
            // El array guarda IDs. find recupera el objeto del catálogo
            // para acceder a su nombre, imagen y duración.
            let monumento = monumentos.find(m=>m.id===id);

            // Crea la fila y configura la imagen del monumento.
            let elemento=document.createElement("div");
            elemento.classList.add("route-item");
            let imagen=document.createElement("img");
            let ruta= monumento.imagen;
            imagen.setAttribute("src", ruta);

            // Crea el título. Aquí alt recibe el nodo h5 completo.
            let titulo= document.createElement("h5");
            titulo.textContent=monumento.nombre;
            imagen.setAttribute("alt", titulo);

            // Inserta la imagen en la fila y la fila en la lista.
            elemento.append(imagen);
            ruLista.append(elemento);

            // Agrupa el título y la duración en el bloque de texto.
            let contenedor = document.createElement("div");
            contenedor.classList.add("grow");
            let parrafo = document.createElement("p");
            parrafo.textContent=monumento.duracion+" minutos";
            contenedor.append(titulo, parrafo);
            elemento.append(contenedor);

            // Cada botón nuevo guarda el ID de su visita y recibe su evento.
            // Se registra aquí porque los botones se crean en cada render.
            let btn= document.createElement("button");
            btn.classList.add("small-remove");
            btn.setAttribute("data-id", monumento.id);
            btn.textContent="Eliminar";
            btn.addEventListener("click", eliminarRuta);
            elemento.append(btn);

            // Acumula una visita y sus minutos para el resumen.
            contador++;
            duracionTotal+=monumento.duracion;
        }
    }

    // Actualiza el resumen también cuando la ruta está vacía.
    // Esta línea muestra la duración acumulada en minutos.
    ruTotal.textContent= contador+" visitas · "+duracionTotal+" min";
}

// Dibuja la ruta vacía al cargar, antes de que el usuario pulse un botón.
mostrarRuta();
// COMPROBAD: dos visitas, intento duplicado, eliminación y total de cero.

//Carlos Martínez Del Pino, Saúl Rodríguez Varilla.