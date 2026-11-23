//Nodo del contenedor
let contenedor=document.querySelector("#contenedor");
// Crear la tarjeta.
let tarjeta=document.createElement("div");
// Añadir la clase card
tarjeta.classList.add("card");
// Crear la imagen.
let img = document.createElement("img");
// Añadir la ruta
img.setAttribute("src", "img/alhambra.jpg");
// Añadir el alt
img.setAttribute("alt", "La Alhambra")
// Añadir la clase card-img-top
img.classList.add("card-img-top");

// Crear el div del cuerpo.
let cuerpo=document.createElement("div");

//Añadir la clase card-body
cuerpo.classList.add("card-body");

// Crear el título.
const titulo = document.createElement("h5");

//Añadir la clase card-title
titulo.classList.add("card-titile");

//Añadir el textContent
titulo.textContent="La Alhambra";

// Crear la descripción (es un p).
let parrafo=document.createElement("p");
//Añadir la clase card-text
parrafo.classList.add("card-text");


//Añadir el textContent
parrafo.textContent="Monumento histórico de Granada";
// Construir la tarjeta. Añadir al cuerpo el título y la descripción
cuerpo.append(parrafo, titulo);

// Añadir a la tarjeta, la imagen y el cuerpo;
tarjeta.append(img, cuerpo);

// Añadir la tarjeta al contenedor 

contenedor.append(tarjeta);