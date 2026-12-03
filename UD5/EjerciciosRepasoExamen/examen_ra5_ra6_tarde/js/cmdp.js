// Busca todas las tarjetas y todos los botones de añadir al carrito.
let tarjetas = document.querySelectorAll(".tarjeta");
let botonesAnadir = document.querySelectorAll(".btn-carrito");

// Recorre los botones y conecta cada clic con la función anadir.
for (const boton of botonesAnadir) {
    boton.addEventListener("click", anadir);
}

// Guarda la imagen y el párrafo de la vista previa.
let imagen = document.querySelector("#imagen-vista");
let parrafo = document.querySelector("#nombre-vista");

// Guarda el contenedor donde se muestran los productos del carrito.
let listaCarrito = document.querySelector("#lista-carrito");

// Permite borrar con un clic los productos que ya estaban en el HTML.
for (const elemento of listaCarrito.querySelectorAll("li")) {
    elemento.addEventListener("click", borrar);
}

// Guarda el elemento que muestra cuántos productos hay en el carrito.
let contador = document.querySelector("#contador");

// Conecta el botón de vaciar con la función que limpia el carrito.
let botonVaciar = document.querySelector("#btn-vaciar");
botonVaciar.addEventListener("click", vaciar);

// Ejecuta resalta tanto al entrar con el ratón en una tarjeta como al salir.
for (const tarjeta of tarjetas) {
    tarjeta.addEventListener("mouseenter", resalta);
    tarjeta.addEventListener("mouseleave", resalta);
}

function resalta(e){
    // e.currentTarget es la tarjeta a la que se le asignó el evento.
    // Comprueba si la tarjeta ya tiene la clase resaltada.
    if(e.currentTarget.classList.contains("resaltada")){
        // Si ya la tiene, quita el resaltado.
        e.currentTarget.classList.remove("resaltada");
    }else{
        // Si no la tiene, aplica el resaltado.
        e.currentTarget.classList.add("resaltada");
    }
}

function anadir(e){
    // Lee el nombre y la ruta de la imagen del botón pulsado.
    let datoNombre = e.currentTarget.getAttribute("data-nombre");
    let datoImg = e.currentTarget.getAttribute("data-imagen");

    // Actualiza la imagen y el nombre que se ven en la vista previa.
    imagen.setAttribute("src", datoImg);
    parrafo.textContent = datoNombre;

    // Crea una fila para el producto y escribe su nombre.
    let nuevo = document.createElement("li");
    nuevo.textContent = datoNombre;

    // Conecta el borrado de la fila nueva y después la añade al carrito.
    nuevo.addEventListener("click", borrar);
    listaCarrito.append(nuevo);

    // Vuelve a buscar los <li> después de añadir para incluir la fila nueva.
    let elementosListaCarrito = document.querySelectorAll("#lista-carrito li");

    // length indica cuántas filas hay y textContent muestra ese número.
    contador.textContent = elementosListaCarrito.length;
}

function borrar(e){
    // Elimina el <li> al que se le asignó el evento de clic.
    e.currentTarget.remove();

    // Cuenta las filas que quedan después de eliminar la pulsada.
    contador.textContent = document.querySelectorAll("#lista-carrito li").length;
}

function vaciar(e){
    // Quita todos los hijos de la lista y deja el contenedor vacío.
    listaCarrito.replaceChildren();

    // Recupera la ruta guardada en data-inicial y restaura la imagen.
    let imgOriginal = imagen.getAttribute("data-inicial");
    imagen.setAttribute("src",imgOriginal);

    // Restaura el mensaje inicial y pone el contador a cero.
    parrafo.textContent = "Añade un videojuego al carrito";
    contador.textContent = "0";
}
// Carlos Martínez Del Pino.