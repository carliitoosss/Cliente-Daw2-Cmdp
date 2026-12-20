// Desarrolla aquí el código JavaScript de la actividad. 
// Intenta hacerlo por tus medios, usando los apuntes de clase, pero no 


//lo resuelvas con la IA.
let continentes = document.querySelector("#continente");
let mensaje = document.querySelector("#mensaje");
let contenedorPaises = document.querySelector("#paises");
let boton=document.querySelector("#obtenerPaises");
boton.addEventListener("click", mostrarPaises);

const ruta_base="https://countries.dev/region/"; // Añade la ruta predefinida de la api.

async function mostrarPaises(){ // función Asincrona cuando pulsemos el botón.
    let ruta_final=ruta_base+continentes.value; // Ruta final, depende del valor seleccionado del usuario.
    mensaje.textContent="cargando..." // Mensaje hasta que tenga los datos recibido.
    try{
        const response = await fetch(ruta_final, // fetch para que se utilice siempre que sea necesario, no siempre.
            {
                headers:{
                    "Accept": "application/json", // Obliga a recibir los datos mediante JSON.
                }
            }
        );
        if (!response.ok) { // Comprueba si el estado es correcto o no.
            throw new Error("HTTP: " + response.status); // si el estado no es correcto lanza un error.
        }
        let data = await response.json(); // Await es importante ya que hace que javaScript se espere hasta que no tenga los datos en formato json recibido.
        mensaje.textContent="Hay un total de "+ data.length + " países."; // Mensaje cuando tenemos los paises.
        mostrarDatos(data);//Llamamos a la función para mostrar las cards.
    }catch(error){
        mensaje.textContent=error.message; // Mensaje cuando lanze el erro de estado o cualquier otro.
    }
}

function mostrarDatos(datos){ // función para conventir de datos JSON a cards en html através del DOM.
    contenedorPaises.replaceChildren();
    for (const paises of datos) {
        let nombrePais=paises.name;
        let capitalPais=paises.capital;
        let urlBandera=paises.flags.png;
        let contenedorCards=document.createElement("div");
        contenedorCards.classList.add("col-12");
        contenedorCards.classList.add("col-md");
        contenedorCards.classList.add("col-lg-4");
        let card=document.createElement("div");
        card.classList.add("card");
        card.classList.add("h-100");
        let imagen=document.createElement("img");
        imagen.setAttribute("src", urlBandera);
        imagen.classList.add("card-img-top");
        imagen.setAttribute("alt", "bandera de "+nombrePais);
        let cardBody=document.createElement("div");
        cardBody.classList.add("card-body");
        let titulo=document.createElement("h5");
        titulo.classList.add("card-tittle");
        titulo.textContent=nombrePais;
        let parrafo=document.createElement("p");
        parrafo.classList.add("card-text");
        parrafo.textContent="Capital: "+capitalPais;
        card.append(imagen,cardBody, titulo, parrafo);
        contenedorCards.append(card);
        contenedorPaises.append(contenedorCards);
    }
}

//Carlos Martínez Del Pino.