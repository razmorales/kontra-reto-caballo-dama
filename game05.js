const { init, GameLoop, Sprite, initPointer, onPointer } = kontra;
const { canvas, context } = init("gameCanvas");
initPointer();

const FILAS = 5;
const COLUMNAS = 5;
const TAMANO_CASILLA = canvas.width / COLUMNAS; // 500 / 5 = 100

// Elementos de la página
const mensajeElemento = document.getElementById("mensaje");
const movimientosElemento = document.getElementById("movimientos");
const estrellasElemento = document.getElementById("estrellas");
const nivelElemento = document.getElementById("nivel");
const botonReiniciar = document.getElementById("btnReiniciar");

// NUEVO: casilla donde empieza el caballo en todos los niveles
const INICIO = { fila: 4, columna: 0 };

// NUEVO: los niveles, con la posición de sus estrellas (índices de 0 a 4)
const niveles = [
  { estrellas: [{ fila: 2, columna: 1 }] },
  {
    estrellas: [
      { fila: 2, columna: 1 },
      { fila: 0, columna: 2 },
      { fila: 1, columna: 4 },
    ],
  },
  {
    estrellas: [
      { fila: 2, columna: 1 },
      { fila: 0, columna: 2 },
      { fila: 4, columna: 4 },
    ],
  },
];

// Estado del juego
let posicionCaballo;
let caballoSeleccionado;
let movimientos;
let caballo; // el sprite; se crea cuando carga la imagen
let nivelActual; // NUEVO
let estrellas; // NUEVO: las estrellas que todavía no se recogen
let totalEstrellas; // NUEVO
let nivelCompletado; // NUEVO

function dibujarTablero() {
  for (let fila = 0; fila < FILAS; fila++) {
    for (let columna = 0; columna < COLUMNAS; columna++) {
      const x = columna * TAMANO_CASILLA;
      const y = fila * TAMANO_CASILLA;

      if ((fila + columna) % 2 === 0) {
        context.fillStyle = "#f5e6c8"; // crema
      } else {
        context.fillStyle = "#769656"; // verde
      }
      context.fillRect(x, y, TAMANO_CASILLA, TAMANO_CASILLA);
    }
  }
}

// NUEVO: dibuja todas las estrellas que faltan por recoger (con la imagen SVG)
function dibujarEstrellas() {
  if (!imagenEstrella.complete) return; // todavía no carga la imagen

  for (let i = 0; i < estrellas.length; i++) {
    const estrella = estrellas[i];
    context.drawImage(
      imagenEstrella,
      estrella.columna * TAMANO_CASILLA,
      estrella.fila * TAMANO_CASILLA,
      TAMANO_CASILLA,
      TAMANO_CASILLA,
    );
  }
}

// Pinta una capa amarilla transparente sobre una casilla
function resaltarCasilla(casilla) {
  context.fillStyle = "rgba(250, 204, 21, 0.55)";
  context.fillRect(
    casilla.columna * TAMANO_CASILLA,
    casilla.fila * TAMANO_CASILLA,
    TAMANO_CASILLA,
    TAMANO_CASILLA,
  );
}

function casillaDesdeClic(evento) {
  const rect = canvas.getBoundingClientRect();
  const x = evento.clientX - rect.left;
  const y = evento.clientY - rect.top;

  return {
    fila: Math.floor(y / TAMANO_CASILLA),
    columna: Math.floor(x / TAMANO_CASILLA),
  };
}

// ¿Dos casillas son la misma?
function mismaCasilla(a, b) {
  return a.fila === b.fila && a.columna === b.columna;
}

// ¿La casilla está dentro del tablero?
function enTablero(casilla) {
  return (
    casilla.fila >= 0 &&
    casilla.fila < FILAS &&
    casilla.columna >= 0 &&
    casilla.columna < COLUMNAS
  );
}

// El salto en L del caballo
function movimientoCaballoValido(origen, destino) {
  const diferenciaFila = Math.abs(destino.fila - origen.fila);
  const diferenciaColumna = Math.abs(destino.columna - origen.columna);

  return (
    (diferenciaFila === 2 && diferenciaColumna === 1) ||
    (diferenciaFila === 1 && diferenciaColumna === 2)
  );
}

// NUEVO: escribe en la barra de datos los valores actuales
function actualizarHud() {
  const recogidas = totalEstrellas - estrellas.length;

  nivelElemento.textContent = `Nivel: ${nivelActual + 1}`;
  estrellasElemento.textContent = `Estrellas: ${recogidas}/${totalEstrellas}`;
  movimientosElemento.textContent = `Movimientos: ${movimientos}`;
}

// NUEVO: coloca el sprite en la casilla que dice posicionCaballo
function ubicarCaballo() {
  caballo.x = posicionCaballo.columna * TAMANO_CASILLA;
  caballo.y = posicionCaballo.fila * TAMANO_CASILLA;
}

// NUEVO: si hay una estrella en la casilla, la quita de la lista
function recogerEstrella(casilla) {
  const cantidadAntes = estrellas.length;
  estrellas = estrellas.filter(function (estrella) {
    return !mismaCasilla(estrella, casilla);
  });
  return estrellas.length < cantidadAntes; // true si recogió una
}

// CAMBIADO: mueve el caballo, recoge estrellas y revisa si el nivel terminó
function moverCaballo(destino) {
  posicionCaballo = { fila: destino.fila, columna: destino.columna };
  ubicarCaballo();
  movimientos++;

  recogerEstrella(destino);
  actualizarHud();

  if (estrellas.length === 0) {
    nivelCompletado = true;
    const palabra = movimientos === 1 ? "movimiento" : "movimientos";
    mensajeElemento.textContent = `¡Nivel completado en ${movimientos} ${palabra}!`;
  }
}

// NUEVO: deja el nivel como al principio (sirve para empezar y para reiniciar)
function cargarNivel(indice) {
  nivelActual = indice;
  estrellas = niveles[indice].estrellas.slice(); // copia de la lista
  totalEstrellas = estrellas.length;
  posicionCaballo = { fila: INICIO.fila, columna: INICIO.columna };
  caballoSeleccionado = false;
  movimientos = 0;
  nivelCompletado = false;
  mensajeElemento.textContent = "";

  if (caballo) {
    ubicarCaballo();
  }
  actualizarHud();
}

// El clic selecciona el caballo y luego intenta moverlo
onPointer("down", function (evento) {
  if (!caballo) return; // la imagen todavía no ha cargado
  if (nivelCompletado) return; // el nivel ya terminó

  const casilla = casillaDesdeClic(evento);
  if (!enTablero(casilla)) return;

  // Primer clic: hay que tocar el caballo
  if (!caballoSeleccionado) {
    if (mismaCasilla(casilla, posicionCaballo)) {
      caballoSeleccionado = true;
      mensajeElemento.textContent =
        "Caballo seleccionado. Elige una casilla de destino.";
    } else {
      mensajeElemento.textContent = "Primero haz clic sobre el caballo.";
    }
    return;
  }

  // Segundo clic: intentar el salto
  if (movimientoCaballoValido(posicionCaballo, casilla)) {
    mensajeElemento.textContent = "";
    moverCaballo(casilla);
  } else {
    mensajeElemento.textContent = "Movimiento inválido: el caballo salta en L.";
  }
  caballoSeleccionado = false;
});

// NUEVO: el botón Reiniciar vuelve a cargar el nivel actual
botonReiniciar.addEventListener("click", function () {
  cargarNivel(nivelActual);
});

cargarNivel(0); // NUEVO: empieza en el nivel 1

const imagenEstrella = new Image();
imagenEstrella.src = "estrella.svg";

const imagenCaballo = new Image();

imagenCaballo.onload = () => {
  caballo = Sprite({
    x: posicionCaballo.columna * TAMANO_CASILLA,
    y: posicionCaballo.fila * TAMANO_CASILLA,
    width: TAMANO_CASILLA,
    height: TAMANO_CASILLA,
    image: imagenCaballo,
  });

  const loop = GameLoop({
    update() {},
    render() {
      dibujarTablero();
      dibujarEstrellas(); // NUEVO: las estrellas van sobre el tablero
      if (caballoSeleccionado) {
        resaltarCasilla(posicionCaballo);
      }
      caballo.render();
    },
  });

  loop.start();
};

imagenCaballo.src = "caballo.svg";
