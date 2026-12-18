let data;
let bloque = document.querySelector("#resultado");

async function cargarDatos() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
            throw new Error("HTTP: " + response.status);
        }
        data = await response.json();
        for (const dato of data) {
            let parrafo = document.createElement("p");
            parrafo.textContent = dato.name;
            bloque.append(parrafo);
        }
        
    } catch (error) {
        console.error(error.message);
    }
}
cargarDatos();




