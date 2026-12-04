let listaCatalago = document.querySelectorAll("#miLista li"); // recupera los elementos de la lista.
let imagenACambiar = document.querySelector("#imagenVista"); // recupera la imagen que tenemos que cambiar.
let listaCompleta = document.querySelector("#miLista"); // recupera la lista completa para poder añadir los nuevos li que se dupliquen.
let botonDes = document.querySelector("#deseleccionarTodos"); // recupera el boton de deseleccionar.
botonDes.addEventListener("click", desseleccionar); // añade evento al boton de deseleccionar.
let botonEli = document.querySelector("#eliminarSeleccionados"); // recupera el boton de eliminar.
botonEli.addEventListener("click", eliminar); // añade evento al boton de eliminar.



for (const elemento of listaCatalago) { // recorre los elementos de la lista.
    elemento.addEventListener("click", seleccionar); // añade evento al clickar.
    elemento.addEventListener("mouseenter", entra); // añade evento al entrar en la sección.
    elemento.addEventListener("mouseleave", sale); // añade evento al salir de la sección.
    elemento.addEventListener("dblclick", duplicar); // añade evento al doble click.
}

function seleccionar(e){ // funcion con event.
    e.currentTarget.classList.remove("hover");// elimina la clase hover en el elemento que seleccionas.
    e.currentTarget.classList.toggle("seleccionado"); // alterna la clase seleccionado en el elemento que seleccionas.
}

function entra(e){ // funcion con event.
    e.currentTarget.classList.add("hover"); // añade la clase hover.
    if(e.currentTarget.getAttribute("data-imagen")!==null){ // comprueba si el atributo de data-imagen es distinto de null.
        // si se cumple hace lo siguiente:
        let imagenNueva=e.currentTarget.getAttribute("data-imagen"); // consigue el atributo del elemento que entra.
        imagenACambiar.setAttribute("src", "img/"+imagenNueva); // cambia la imagen por la correspondiente del elemento.
    }else{ // si no se cumple.
        imagenACambiar.setAttribute("src", ""); // deja la cadena vacía.
    }
}

function sale(e){ // funcion con event.
    if(e.currentTarget.classList.contains("hover")){ // comprueba si contiene la clase hover.
        e.currentTarget.classList.remove("hover"); // si se cumple la borra.
    }
}

function duplicar(e){ // funcion con event.
    let nuevo=document.createElement("li"); // crea nuevo elemnto de tipo li.
    nuevo.textContent=e.currentTarget.textContent; // le añade el valor de texto igual que al elemento seleccionado.
    if(e.currentTarget.getAttribute("data-imagen")!==null){
     nuevo.setAttribute("data-imagen", e.currentTarget.getAttribute("data-imagen"));   
    }else{
        nuevo.setAttribute("src", "");
    }
    // añade los mismos eventos que tienen los li ya existentes.
    nuevo.addEventListener("click", seleccionar);
    nuevo.addEventListener("mouseenter", entra);
    nuevo.addEventListener("mouseleave", sale);
    listaCompleta.append(nuevo); // lo mete en la lista.
}

function desseleccionar(){ 
    let seleccionados = document.querySelectorAll(".seleccionado"); // recupera todos los que contengan la clase seleccionado.
    for (const elemento of seleccionados) { // recorre esa lista de seleccionados.
        elemento.classList.remove("seleccionado"); // le borra la clase a los elementos que contienen esa clase seleccionado.
    }
}

function eliminar(){
    let seleccionados = document.querySelectorAll(".seleccionado");
    for (const elemento of seleccionados) {
        elemento.remove(); // En vez de eliminar la clase seleccionado, borra el elemento completo.
    }
}

// Carlos Martínez Del Pino.