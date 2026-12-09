const { init, GameLoop, Sprite, initPointer, onPointer } = kontra;
const { canvas, context } = init("gameCanvas");
initPointer();

const FILAS = 5;
const COLUMNAS = 5;
const TAMANO_CASILLA = canvas.width / COLUMNAS; // 500 / 5 = 100

const mensajeElemento = document.getElementById("mensaje");
const movimientosElemento = document.getElementById("movimientos");

// Estado del juego
let posicionCaballo = { fila: 4, columna: 0 };
let caballoSeleccionado = false;
let movimientos = 0;
let caballo; // el sprite; se crea cuando carga la imagen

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

// Actualiza el estado, el sprite y el contador en pantalla
function moverCaballo(destino) {
  posicionCaballo = { fila: destino.fila, columna: destino.columna };
  caballo.x = posicionCaballo.columna * TAMANO_CASILLA;
  caballo.y = posicionCaballo.fila * TAMANO_CASILLA;

  movimientos++;
  movimientosElemento.textContent = `Movimientos: ${movimientos}`;
}

// El clic selecciona el caballo y luego intenta moverlo
onPointer("down", function (evento) {
  if (!caballo) return; // la imagen todavía no ha cargado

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
    moverCaballo(casilla);
    mensajeElemento.textContent = "";
  } else {
    mensajeElemento.textContent = "Movimiento inválido: el caballo salta en L.";
  }
  caballoSeleccionado = false;
});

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
      if (caballoSeleccionado) {
        resaltarCasilla(posicionCaballo);
      }
      caballo.render();
    },
  });

  loop.start();
};

imagenCaballo.src = "caballo.svg";
