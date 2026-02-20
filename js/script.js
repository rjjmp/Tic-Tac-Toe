const celdas = document.querySelectorAll('.celda');
const mensaje = document.getElementById('mensaje');
const botonReiniciar = document.getElementById('reiniciar');
const botonEmpiezaX = document.getElementById('empezarx');
const botonEmpieza0 = document.getElementById('empezar0');


let jugadorInicial = 'X';
let jugadorActual = 'X';
let tablero = ['', '', '', '', '', '', '', '', ''];
let juegoActivo = true;

const condicionesGanadoras = [
    [0, 1, 2],
    [3, 4, 5],  
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function elegirInicio(jugador){
    jugadorInicial = jugador;
    reiniciarJuego(); // reiniciar se encargará de asignar jugadorActual
}

function verificarGanador() {
    for (let combinacion of condicionesGanadoras) {
        let [a, b, c] = combinacion;

        if (
            tablero[a] !== '' &&
            tablero[a] === tablero[b] &&
            tablero[a] === tablero[c]
        ) {
            mensaje.textContent = `¡Felicidades Jugador ${jugadorActual}! Has ganado `;
            juegoActivo = false;
            return;
        }
    }

    if (!tablero.includes('')) {
        mensaje.textContent = "¡Empate!";
        juegoActivo = false;
    }
}

function manejarClick(e) {
    const index = e.target.dataset.index;

    if (tablero[index] !== '' || !juegoActivo) {
        return;
    }

    tablero[index] = jugadorActual;
    e.target.textContent = jugadorActual;

    if (jugadorActual === 'X') {
        e.target.classList.add('x');
    } else {
        e.target.classList.add('o');
    }

    verificarGanador();

    if (juegoActivo) {
        jugadorActual = jugadorActual === 'X' ? 'O' : 'X';
    }
}

function reiniciarJuego() {
    tablero = ['', '', '', '', '', '', '', '', ''];
    juegoActivo = true;
    mensaje.textContent = '';

    jugadorActual = jugadorInicial;

    celdas.forEach(celda => {
        celda.textContent = '';
        celda.classList.remove('x');
        celda.classList.remove('o');
    });
}

celdas.forEach(celda => 
    celda.addEventListener('click', manejarClick)
);

botonReiniciar.addEventListener('click', reiniciarJuego);
botonEmpiezaX.addEventListener('click' , () => elegirInicio('X'));
botonEmpieza0.addEventListener('click' , () => elegirInicio('O'));