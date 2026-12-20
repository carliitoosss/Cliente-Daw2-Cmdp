// Desarrolla aquí el ejercicio siguiendo el enunciado.
//Es importante que sigas los pasos, mires en los apuntes de clase
// y no le pidas la solución a la IA

//Recuperamos todos los nodos necesarios.
let formulario1 = document.querySelector("#formularioJSON"); // Formulario JSON
let formulario2 = document.querySelector("#formularioFormData") // Formulario FormData.
// Añade el mismo evento a los dos formularios al ser enviado.
formulario1.addEventListener("submit", formularioJson);
formulario2.addEventListener("submit", formularioFormData);
let estadoJSON = document.querySelector("#estadoJSON"); // Parrafo JSON
let estadoFormData = document.querySelector("#estadoFormData"); // Parrafo FormData

function formularioJson(e) {
    e.preventDefault(); // Eliminamos que se envie por defecto.
    // Recupera todos los datos con el name del HTML y la propiedad value.
    const cuerpo = {
        nombre : formulario1.elements.nombre.value,
        provincia : formulario1.elements.provincia.value,
        localidad : formulario1.elements.localidad.value,
        categoria : formulario1.elements.categoria.value,
        epoca : formulario1.elements.epoca.value,
        duracion : parseInt(formulario1.elements.duracion.value), // Pasamos a entero positivo, no sirve con Number porque se queda como se escriba "3.5"(Me ha pasado).
        descripcion : formulario1.elements.descripcion.value
    }
    let cabezera = {"Accept": "application/json","Content-Type": "application/json"}; // Cabezera que pasa por parametros a la función asincrona.
    let bodyJson = JSON.stringify(cuerpo); // Cuerpo que pasa por parametros a la función asincrona.
    

    envioDatos(formulario1, estadoJSON, cabezera, bodyJson); //Llama a la función asincrona con sus parametros
    
}

function formularioFormData(e) {
    e.preventDefault();
    const datos = new FormData(formulario2); // Forma de recuperar datos con FormData
    let cabezera = {"Accept": "application/json"} 
    let bodyFormData = datos;
    envioDatos(formulario2, estadoFormData, cabezera, bodyFormData);
}

async function envioDatos(formulario, estado, cabezera, body) { // Función asincrona que se le pasa los parametros para no volver a repetir código.
    const ruta="http://127.0.0.1:3000/monumentos"; // Ruta de la API.
    estado.textContent="Cargando..."; // Mensaje dependiendo el id de parrafo pasado
    let boton = formulario.querySelector("button"); // Coge el boton de registrar dependiendo del formulario pasado.
    boton.disabled=true; // Quita el boton temporalmente.
    try {
        // Método response dependiendo de los datos pasado por parametros.
        const response = await fetch(ruta, {
            method: "POST",
            headers: cabezera,
            body: body
        });
        let datos = await response.json(); // Recupera los datos y espera a que los tenga todos. Se pone encima del if para que recupere los datos y pueda dar más información si falla los datos recibidos.
        if (!response.ok) {
            throw new Error("HTTP: " + response.status + "-" + datos.error); // Lanza el error si da fallo el estado.
        }
        console.log(datos) // Muestra los datos por pantalla.
        estado.textContent="Monumento registrado correctamente."; // Mensaje cuando se haya registrado correctamente.
        formulario.reset(); // Resetea los datos escritos en el formulario(cuando se haya enviado y este correctamente).
    }catch (error) {
        estado.textContent = "Error : "+error.message; // Lanza el error de mensaje.
    }
    boton.disabled=false; // Volvemos a habilitar el botón.
}
// Carlos Martínez Del Pino.