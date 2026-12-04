// Elementos del HTML
const contenedorSlides = document.querySelector(".carrusel-slides");
const slides = document.querySelectorAll(".carrusel-slide");
const botonAnterior = document.querySelector(".carrusel-flecha-anterior");
const botonSiguiente = document.querySelector(".carrusel-flecha-siguiente");

// Variables
let indiceActual = 0;
const tiempoEspera = 5000; // 5 segundos
let temporizador = null;

// Muestra la imagen número "indice"
function mostrarSlide(indice) {
  // De la última pasa a la primera y viceversa
  if (indice >= slides.length) {
    indice = 0;
  }
  if (indice < 0) {
    indice = slides.length - 1;
  }

  indiceActual = indice;

  contenedorSlides.scrollTo({
    left: contenedorSlides.clientWidth * indiceActual,
    behavior: "smooth"
  });

  // Cada vez que cambia la imagen, el tiempo vuelve a cero
  reiniciarTemporizador();
}

// Temporizador: Siempre borra el anterior antes de crear uno nuevo
function reiniciarTemporizador() {
  clearInterval(temporizador);
  temporizador = setInterval(function () {
    mostrarSlide(indiceActual + 1);
  }, tiempoEspera);
}

// Flechas
botonSiguiente.addEventListener("click", function () {
  mostrarSlide(indiceActual + 1);
});

botonAnterior.addEventListener("click", function () {
  mostrarSlide(indiceActual - 1);
});

// Arrancamos al cargar la página
reiniciarTemporizador();