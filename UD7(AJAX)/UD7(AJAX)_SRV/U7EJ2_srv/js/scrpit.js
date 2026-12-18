let bloque = document.querySelector("#resultado");
let data;
async function cargarDatos() {
    try {
        const response = await fetch(
            "https://pokeapi.co/api/v2/pokemon"
        );
        if (!response.ok) {
            throw new Error("HTTP: " + response.status);
        }
        data = await response.json();
        let total = document.createElement("p");
        total.textContent= "El total de los Pókemon son: " + data.count;
        bloque.append(total);
        for (const dato of data.results) {
            let parrafo = document.createElement("p");
            parrafo.textContent = dato.name;
            parrafo.classList.add("alert");
            parrafo.classList.add("alert-success");
            bloque.append(parrafo);
        }
        
    } catch (error) {
        console.error(error.message);
    }
}
cargarDatos();