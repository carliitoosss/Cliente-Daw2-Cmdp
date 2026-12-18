// Escribe aquí el código JavaScript de la actividad.

let botonCargar = document.querySelector("#cargar");
let botonLimpiar = document.querySelector("#limpiar");
let divMensaje = document.querySelector("#mensaje");
let tabla = document.querySelector("#tabla-productos");
let cuerpoTabla = document.querySelector("#productos");

botonCargar.addEventListener("click", cargarDatos);
botonLimpiar.addEventListener("click", limpiarDatos);


async function cargarDatos() {
    try {
        const response = await fetch(
            "https://fakestoreapi.com/products"
        );
        if (!response.ok) {
            throw new Error("HTTP: " + response.status);
        }

        divMensaje.classList.remove("cargando", "exito", "error");
        divMensaje.classList.add("cargando");
        divMensaje.textContent = "Cargando ...";
        
        const data = await response.json();
        divMensaje.classList.remove("cargando", "exito", "error");
        divMensaje.classList.add("exito");
        
        divMensaje.textContent = "El numero total de productos: " + data.length;
    
        
        for (const dato of data) {
            let lineatabla = document.createElement("tr");
            let id = document.createElement("td");
            id.textContent = dato.id;
            lineatabla.append(id);

            let titulo = document.createElement("td");
            titulo.textContent = dato.title;
            lineatabla.append(titulo);

            let descripcion = document.createElement("td");
            descripcion.textContent = dato.description;
            lineatabla.append(descripcion);
            
            let precio = document.createElement("td");
            precio.textContent = dato.price;
            lineatabla.append(precio);

            let categoria = document.createElement("td");
            categoria.textContent = dato.category;
            lineatabla.append(categoria);

            let imagenTabla = document.createElement("td");
            let imagen = document.createElement("img");
            imagen.setAttribute("src", dato.image);
            imagen.setAttribute("alt", dato.title);

            imagenTabla.append(imagen);
            lineatabla.append(imagenTabla);

            cuerpoTabla.append(lineatabla);
        }
        
    } catch (error) {
        divMensaje.classList.remove("cargando", "exito", "error");
        divMensaje.classList.add("error");
        divMensaje.append(error);
    }
}

function limpiarDatos() {
    cuerpoTabla.replaceChildren();
}