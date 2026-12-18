// Desarrolla aquí el código JavaScript de la actividad. 
// Intenta hacerlo por tus medios, usando los apuntes de clase, pero no 
//lo resuelvas con la IA.

let contenedorMensaje = document.querySelector("#mensaje");
let contendorPaises = document.querySelector("#paises");
let botonObtener = document.querySelector("#obtenerPaises");
botonObtener.addEventListener("click", cargarDatos);

async function cargarDatos() {
    let seleccionRegion = document.querySelector("#continente");
    seleccionRegion = seleccionRegion.value;
    let url = "https://countries.dev/region/" + seleccionRegion; 
    try {
        const response = await fetch(
           url
        );
        if (!response.ok) {
            throw new Error("HTTP: " + response.status);
        }

        const data = await response.json();
        
        for (const dato of data) {
            let bloque1Pais = createElement("div");

            let parrafoNombre = document.createElement("p");
            let nombre = dato.name;
            parrafoNombre.append(nombre);
            bloque1Pais.append(parrafoNombre);

            let parrafoCapital = document.createElement("p");
            let capital = dato.capital;
            parrafoCapital.append(capital);
            bloque1Pais.append(parrafoCapital);

            let imagenBandera = document.createElement("img");
            let rutaImagen = dato.flags.png;
            imagenBandera.setAttribute("src", rutaImagen);
            bloque1Pais.append(imagenBandera);

            contendorPaises.append(bloque1Pais);


        }
        
    } catch (error) {
        console.error(error);
    }
}
