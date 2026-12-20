// Desarrolla aquí el ejercicio siguiendo el enunciado.
let boton = document.querySelector("#buscar");
boton.addEventListener("click", buscarMonumentos);
let monumentos = document.querySelector("#provincia");
let contenedorHTML = document.querySelector("#monumentos");
let mensaje = document.querySelector("#mensaje");
const ruta_base = "http://127.0.0.1:3000/monumentos/";
async function buscarMonumentos(){
    let rutaFinal=ruta_base+"?provincia="+encodeURIComponent(monumentos.value);
    boton.disabled=true;
    mensaje.textContent="Cargando monumentos...";
    try {
        const response = await fetch(rutaFinal, // fetch para que se utilice siempre que sea necesario, no siempre.
            {
                headers:{
                    "Accept": "application/json", // Obliga a recibir los datos mediante JSON.
                }
            }
        );
        let datos = await response.json();
        if (!response.ok) { // Comprueba si el estado es correcto o no.
            mensaje.textContent="No se han podido obtener los monumentos: "+response.status+"-"+datos.error;
            return;
        }
        mensaje.textContent="Se han cargado "+datos.length+" monumentos en "+monumentos.value+".";
        mostrarMonumentos(datos);
    } catch(error){
        mensaje.textContent = "No se ha podido conectar con el servidor";
    } finally{
        boton.disabled=false;
    }
}

function mostrarMonumentos(datos){
    contenedorHTML.replaceChildren();
    for (const monumento of datos) {
        let nombreMonumento=monumento.nombre;
        let localidad = monumento.localidad;
        let categoria = monumento.categoria;
        let imagen = monumento.imagen;
        
        let contenedor = document.createElement("div");
        contenedor.classList.add("col-12");
        contenedor.classList.add("col-md-6");
        contenedor.classList.add("col-lg-4");
        let contenedorCard = document.createElement("div");
        contenedorCard.classList.add("card");
        contenedorCard.classList.add("h-100");
        let elementoImagen = document.createElement("img");
        elementoImagen.classList.add("card-img-top");
        elementoImagen.setAttribute("src", imagen);
        elementoImagen.setAttribute("alt", nombreMonumento);
        let contenedorBody = document.createElement("div");
        contenedorBody.classList.add("card-body");
        let titulo = document.createElement("h5");
        titulo.classList.add("card-title");
        titulo.textContent=nombreMonumento;
        let parrafo1=document.createElement("p");
        parrafo1.classList.add("card-text");
        parrafo1.textContent="Localidad: "+localidad;
        let parrafo2=document.createElement("p");
        parrafo2.classList.add("card-text");
        parrafo2.textContent="Categoría: "+categoria;
        contenedorBody.append(titulo, parrafo1, parrafo2);
        contenedorCard.append(elementoImagen, contenedorBody);
        contenedor.append(contenedorCard);
        contenedorHTML.append(contenedor);
    }
}