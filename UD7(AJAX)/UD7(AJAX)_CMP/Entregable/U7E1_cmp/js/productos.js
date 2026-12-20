// Escribe aquí el código JavaScript de la actividad.
let cargar = document.querySelector("#cargar");
let limpiar = document.querySelector("#limpiar");
cargar.addEventListener("click", cargarProductos);
limpiar.addEventListener("click", quitarProductos);
let mensaje = document.querySelector("#mensaje");
let tabla = document.querySelector("#productos");
let datos;
async function cargarProductos() {
    mensaje.classList.remove("cargando","exito","error");
    mensaje.classList.add("cargando");
    mensaje.textContent="Cargando...";
    try{
        const response = await fetch(
            "https://fakestoreapi.com/products"
        );
        if (!response.ok) {
            throw new Error("HTTP: " + response.status);
        }
        datos = await response.json();
        mostrarDatos(datos);
        mensaje.classList.remove("cargando","exito","error");
        mensaje.classList.add("exito");
        mensaje.textContent=datos.length+" productos mostrados.";
    }catch (error){
        mensaje.classList.remove("cargando","exito","error");
        mensaje.classList.add("error");
        mensaje.textContent="Error : "+ error.message;
    }
}

function mostrarDatos(datos){
    tabla.replaceChildren();
    for (const productos of datos) {
        let tr = document.createElement("tr");
        let tdId = document.createElement("td");
        let tdTitle = document.createElement("td");
        let tdDescription = document.createElement("td");
        let tdPrice = document.createElement("td");
        let tdCategory = document.createElement("td");
        let tdImage = document.createElement("td");
        tdId.textContent=productos.id;
        tdTitle.textContent=productos.title;
        tdDescription.textContent=productos.description;
        tdPrice.textContent=productos.price;
        tdCategory.textContent=productos.category;
        let img=document.createElement("img");
        img.setAttribute("src", productos.image);
        img.setAttribute("alt", productos.title);
        tdImage.append(img);
        tr.append(tdId, tdTitle, tdDescription, tdPrice, tdCategory, tdImage);
        tabla.append(tr);
    }
}
function quitarProductos(){
    tabla.replaceChildren();
    mensaje.classList.remove("cargando","exito","error");
    mensaje.replaceChildren();
}

// Carlos Martínez Del Pino.