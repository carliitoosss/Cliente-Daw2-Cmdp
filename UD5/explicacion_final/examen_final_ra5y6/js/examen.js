// Selecciona los <li> que son hijos directos de #listaVideojuegos.
// querySelectorAll devuelve una NodeList estática con los elementos
// que coinciden en el momento de la consulta.
let elementos_lista=document.querySelectorAll("#listaVideojuegos>li");

// querySelector devuelve el primer elemento que coincide con el selector.
let imagen=document.querySelector("#vistaJuego");
let botonLimpiar= document.querySelector("#btnLimpiar");

// Pasamos la función limpiar para que el navegador la ejecute al hacer clic.
botonLimpiar.addEventListener("click", limpiar);

// Guardamos el contenedor para añadirle las copias más adelante.
let lista=document.querySelector("#listaVideojuegos")
let botonCarrito=document.querySelector("#btnCarrito");
botonCarrito.addEventListener("click", duplicar);


// Registra tres eventos en cada juego que ya existe al cargar el script.
for (const elemento of elementos_lista) {
    // Un clic alterna su estado de selección.
    elemento.addEventListener("click", alternar);

    // Al entrar con el ratón, aplica el resaltado y muestra la carátula.
    elemento.addEventListener("mouseover", ponerClase);

    // Al salir con el ratón, retira el resaltado.
    elemento.addEventListener("mouseout", quitarClase);
}

function alternar(e){
    // console.log(e.currentTarget);

    // currentTarget es el <li> donde registramos el evento.
    // Quita la clase temporal del ratón antes de cambiar la selección.
    e.currentTarget.classList.remove("hover");

    // Si ya tiene seleccionado, toggle lo quita. Si falta, lo añade.
    e.currentTarget.classList.toggle("seleccionado");
}

function ponerClase(e){
    // Añade hover al juego que ha recibido el evento.
    e.currentTarget.classList.add("hover");

    // data-cover guarda el nombre del archivo, por ejemplo zelda.jpg.
    let nombre_imagen=e.currentTarget.getAttribute("data-cover");

    // Anteponemos img/ para obtener una ruta como img/zelda.jpg.
    let ruta="img/"+nombre_imagen;

    // Cambia el src de la imagen que ya existe en la vista previa.
    imagen.setAttribute("src", ruta);

}

function quitarClase(e){
    // Quita el resaltado temporal. La vista previa conserva su imagen
    // hasta que ponerClase cambie el src al pasar por otro juego.
    e.currentTarget.classList.remove("hover");
}

function limpiar(e){
    // Consulta qué elementos tienen la clase seleccionado justo al hacer clic.
    // La consulta incluye las copias que estén seleccionadas en ese momento.
    let seleccionados = document.querySelectorAll(".seleccionado");

    // remove elimina cada elemento seleccionado del DOM.
    // La NodeList es estática, así que las bajas no alteran el recorrido.
    for (const elemento of seleccionados) {
        elemento.remove();
    }

    // El bucle comentado recorrería los elementos de la consulta inicial.
    // Por eso dejaría fuera las copias creadas después.
    // for (const elemento of elementos_lista) {
    //     if(elemento.classList.contains("seleccionado")){
    //         elemento.remove();
    //     }
    // }
}

function duplicar(e){
    // Obtiene los elementos que están seleccionados al pulsar el botón.
    let seleccionados = document.querySelectorAll(".seleccionado");

    for (const elemento of seleccionados) {
        // Quita seleccionado del original. Sigue en el DOM y conserva sus eventos.
        elemento.classList.remove("seleccionado");

        // Crea un <li> nuevo que todavía está fuera del documento.
        // Como se crea desde cero, empieza sin clases.
        let nuevo = document.createElement("li");

        // Copia el texto visible y el atributo que identifica la carátula.
        nuevo.textContent=elemento.textContent;
        nuevo.setAttribute("data-cover", elemento.getAttribute("data-cover"));

        // Cada copia recibe sus propios eventos. Así puede seleccionarse
        // y mostrar su carátula igual que los elementos iniciales.
        nuevo.addEventListener("click", alternar);
        nuevo.addEventListener("mouseover", ponerClase);
        nuevo.addEventListener("mouseout", quitarClase);

        // Al insertarlo, el <li> aparece al final de la misma lista.
        lista.append(nuevo);
    }
}
// Carlos Martínez Del Pino.