const ruta_base="http://127.0.0.1:3000/monumentos";

async function cargarDatos() {
    try {
        const response = await fetch(ruta_base,
            {
                headers: {
                    "Accept":"application/json"
                }
            }
        );
        if (!response.ok) {
            throw new Error("HTTP: " + response.status);
        }  
        
        let data=await response.json();
        mostrarDatos(data);
    } catch (error) {
        console.error(error_message);
    }
}

function mostrarDatos(datos){
    for (const monumento of datos) {
        console.log(monumento);
    }
    
}

cargarDatos();