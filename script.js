
// NUESTRA HISTORIA ❤️

// Fecha especial de nuestra historia
// Cambia la fecha por la fecha que desees
const fechaInicio = new Date("2025-01-01");

function actualizarContador() {
    const hoy = new Date();

    const diferencia = hoy - fechaInicio;

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const contador = document.getElementById("contador");

    if (contador) {
        contador.textContent = dias >= 0
            ? dias + " días de nuestra historia ❤️"
            : "Nuestra historia está por comenzar ❤️";
    }
}

// CARTA SECRETA

function abrirCarta() {
    const carta = document.getElementById("cartaSecreta");

    if (carta) {
        carta.style.display =
            carta.style.display === "block" ? "none" : "block";
    }
}

// INICIAR

actualizarContador();
