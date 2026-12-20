// Desarrolla aquí el ejercicio siguiendo el enunciado.
let formulario1 = document.querySelector("#formularioJSON");
let formulario2 = document.querySelector("#formularioFormData");
let contenedorHTML = document.querySelector("#ultimoMonumento");
formulario1.addEventListener("submit", formularioJSON);
formulario2.addEventListener("submit", formularioFormData);
function formularioJSON(e){
    e.preventDefault();
    const cuerpo = {
        nombre : formulario1.elements.nombre.value,
        provincia : formulario1.elements.provincia.value,
        localidad : formulario1.elements.localidad.value,
        categoria : formulario1.elements.categoria.value,
        epoca : formulario1.elements.epoca.value,
        duracion : parseInt(formulario1.elements.duracion.value), // Pasamos a entero positivo, no sirve con Number porque se queda como se escriba "3.5"(Me ha pasado).
        descripcion : formulario1.elements.descripcion.value
    }
    let bodyJSON = JSON.stringify(cuerpo);
    let cabezera = {
        "Accept": "application/json",
        "Content-Type": "application/json"
    };
    let estadoJSON=document.querySelector("#estadoJSON");
    envioDatos(formulario1, estadoJSON, cabezera, bodyJSON);
}
function formularioFormData(e) {
    e.preventDefault();
    const datos = new FormData(formulario2);
    let bodyFormData = datos;
    let cabezera={
        "Accept": "application/json"
    };
    let estadoFormData = document.querySelector("#estadoFormData");
    envioDatos(formulario2, estadoFormData, cabezera, bodyFormData);
}
async function envioDatos(formulario, estado, cabezera, body) {
    estado.textContent = "Registrando monumentos...";
    let boton = formulario.querySelector("button");
    boton.disabled=true;
    try{
        const response = await fetch("http://127.0.0.1:3000/monumentos", {
            method: "POST",
            headers: cabezera,
            body: body
        });
        let datos = await response.json();
        if (!response.ok) {
            estado.textContent="HTTP: " + response.status + "-" + datos.error; // Lanza el error si da fallo el estado.
            return;
        }
        console.log(datos);
        estado.textContent="Monumento "+ datos.id +" registrado correctamente.";
        formulario.reset();
        ultimoMonumento(datos);
    }catch (error){
        estado.textContent="No se ha podido conectar con el servidor";
    }finally{
        boton.disabled=false;
    }
}
function ultimoMonumento(datos){
    contenedorHTML.replaceChildren();
    let contenedorCol = document.createElement("div");
    contenedorCol.classList.add("col-12");
    contenedorCol.classList.add("col-md-6");
    let contenedorCard = document.createElement("div");
    contenedorCard.classList.add("card");
    contenedorCard.classList.add("h-100");
    let imagen=document.createElement("img");
    imagen.classList.add("card-img-top");
    imagen.setAttribute("src", datos.imagen);
    imagen.setAttribute("alt", datos.nombre);
    let contenedorBody = document.createElement("div");
    contenedorBody.classList.add("card-body");
    let titulo= document.createElement("h5");
    titulo.classList.add("card-title");
    titulo.textContent=datos.nombre;
    let parrafo = document.createElement("p");
    parrafo.classList.add("card-text");
    parrafo.textContent="ID: "+datos.id + " · Provincia: "+datos.provincia;
    contenedorBody.append(titulo, parrafo);
    contenedorCard.append(imagen, contenedorBody);
    contenedorCol.append(contenedorCard);
    contenedorHTML.append(contenedorCol);
}