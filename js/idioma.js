const botonIdioma = document.getElementById("idioma-boton");
const menuIdioma = document.getElementById("idioma-menu");

function cerrarMenuIdioma() {
  menuIdioma.classList.remove("abierto");
  botonIdioma.setAttribute("aria-expanded", "false");
}

// Clic en el icono: abre o cierra la lista
botonIdioma.addEventListener("click", function (evento) {
  evento.stopPropagation(); // evita que el clic llegue al document y lo cierre
  const estaAbierto = menuIdioma.classList.toggle("abierto");
  botonIdioma.setAttribute("aria-expanded", estaAbierto);
});

// Clic en cualquier otro lado: se cierra
document.addEventListener("click", cerrarMenuIdioma);