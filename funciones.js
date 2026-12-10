
const boton = document.getElementById("botonAbrir");

const carta = document.getElementById("carta");

const sobre = document.getElementById("sobre");

boton.addEventListener("click", function() {

    carta.hidden = false;

    sobre.style.display = "none";

    boton.textContent = "¡My gift for you, my love! ❤️";

});
// Visor de fotografías
const visor = document.getElementById("visor");
const imagenAmpliada = document.getElementById("imagenAmpliada");
const cerrar = document.getElementById("cerrar");

const fotografias = document.querySelectorAll(".marco img");

// Ampliar fotografía
fotografias.forEach(function(foto) {
    foto.addEventListener("click", function() {
        imagenAmpliada.src = foto.src;
        visor.style.display = "flex";
    });
});

// Cerrar con la X
cerrar.addEventListener("click", function() {
    visor.style.display = "none";
});

// Cerrar al tocar fuera de la fotografía
visor.addEventListener("click", function(evento) {
    if (evento.target === visor) {
        visor.style.display = "none";
    }
});
