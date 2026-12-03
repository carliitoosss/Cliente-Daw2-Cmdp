actualizar();
let elementos_lista = document.querySelectorAll("#talleres>li");
let lista_reservas = document.querySelector("#reservas");
let botonReservar = document.querySelector("#btnReservar");
botonReservar.addEventListener("click", reservar);
let botonCancelar = document.querySelector("#btnBorrar");
botonCancelar.addEventListener("click", cancelar);
let parrafoResumen=document.querySelector("#resumen");

for (const elemento of elementos_lista) {
    elemento.addEventListener("click", marcar);
    elemento.addEventListener("mouseover", mostrar);
    elemento.addEventListener("mouseout", mostrar);
}

function marcar(e){
    e.currentTarget.classList.toggle("marcado");
}

function mostrar(e){
    let nombre = e.currentTarget.textContent;
    let duracion = e.currentTarget.getAttribute("data-minutos");
    let parrafo = document.querySelector("#detalle");

    if(duracion === null){
        duracion = "Duración sin confirmar";
    }else{
        duracion = duracion + " min";
    }

    parrafo.textContent = nombre + " · " + duracion;
}

function ocultarDetalle(){
    document.querySelector("#detalle").textContent = "Pasa el ratón sobre un taller";
}

function reservar(e){
    let marcados = document.querySelectorAll("#talleres > li.marcado");
    for (const elemento of marcados) {
        elemento.classList.remove("marcado");
        let nuevo = document.createElement("li");
        nuevo.textContent=elemento.textContent;
        nuevo.setAttribute("data-codigo", elemento.getAttribute("data-codigo"));
        let minutos = elemento.getAttribute("data-minutos");
        if (minutos!==null){
            nuevo.setAttribute("data-minutos", minutos);
        }
        nuevo.addEventListener("click", marcar);
        nuevo.addEventListener("mouseover", mostrar);
        lista_reservas.append(nuevo);
    }
    let reservas = document.querySelectorAll("#reservas>li");
    let duracion=0;
    for (const reserva of reservas) {
       duracion += Number(reserva.getAttribute("data-minutos")); 
    }
    let contador = reservas.length;
    parrafoResumen.textContent=contador+" reservas ·"+duracion+" min";
    actualizar();
}

function cancelar(e){
    let marcados = document.querySelectorAll("#reservas li.marcado");
    for (const elemento of marcados) {
        elemento.remove();
    }
    actualizar();
}

function actualizar(){
    let reservas = document.querySelectorAll("#reservas > li");
    let duracion = 0;

    for (const reserva of reservas){
        duracion += Number(reserva.getAttribute("data-minutos"));
    }

    let contador = reservas.length;

    parrafoResumen.textContent = contador + " reservas · " + duracion + " min";
}