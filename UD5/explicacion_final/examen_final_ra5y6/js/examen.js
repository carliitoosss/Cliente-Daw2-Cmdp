let elementos_lista=document.querySelectorAll("#listaVideojuegos>li");
let imagen=document.querySelector("#vistaJuego");
let botonLimpiar= document.querySelector("#btnLimpiar");
botonLimpiar.addEventListener("click", limpiar);
let lista=document.querySelector("#listaVideojuegos")
let botonCarrito=document.querySelector("#btnCarrito");
botonCarrito.addEventListener("click", duplicar);


for (const elemento of elementos_lista) {
    elemento.addEventListener("click", alternar);
    elemento.addEventListener("mouseover", ponerClase);
    elemento.addEventListener("mouseout", quitarClase);
}

function alternar(e){
    // console.log(e.currentTarget);
    e.currentTarget.classList.remove("hover");
    e.currentTarget.classList.toggle("seleccionado");
}

function ponerClase(e){
    e.currentTarget.classList.add("hover");
    let nombre_imagen=e.currentTarget.getAttribute("data-cover");
    let ruta="img/"+nombre_imagen;
    imagen.setAttribute("src", ruta);
    
}

function quitarClase(e){
    e.currentTarget.classList.remove("hover");
}

function limpiar(e){
    let seleccionados = document.querySelectorAll(".seleccionado");
    for (const elemento of seleccionados) {
        elemento.remove();
    }
    // for (const elemento of elementos_lista) {
    //     if(elemento.classList.contains("seleccionado")){
    //         elemento.remove();
    //     }
    // }
}

function duplicar(e){
    let seleccionados = document.querySelectorAll(".seleccionado");
    for (const elemento of seleccionados) {
        elemento.classList.remove("seleccionado");
        let nuevo = document.createElement("li");
        nuevo.textContent=elemento.textContent;
        nuevo.setAttribute("data-cover", elemento.getAttribute("data-cover"));
        nuevo.addEventListener("click", alternar);
        nuevo.addEventListener("mouseover", ponerClase);
        nuevo.addEventListener("mouseout", quitarClase);
        lista.append(nuevo);
    }
}