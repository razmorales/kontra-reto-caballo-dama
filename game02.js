const { init, GameLoop, Sprite, initPointer, onPointer } = kontra;
const { canvas, context } = init("gameCanvas");
initPointer(); // activa la lectura del ratón

const FILAS = 5;
const COLUMNAS = 5;
const TAMANO_CASILLA = canvas.width / COLUMNAS; // 500 / 5 = 100

const mensajeElemento = document.getElementById("mensaje");

// Posición del caballo en el tablero (índices de 0 a 4)
let posicionCaballo = { fila: 4, columna: 0 };

 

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

// Convierte el clic (en píxeles) en una casilla (fila y columna)
function casillaDesdeClic(evento) {
  const rect = canvas.getBoundingClientRect();
  const x = evento.clientX - rect.left;
  const y = evento.clientY - rect.top;

  return {
    fila: Math.floor(y / TAMANO_CASILLA),
    columna: Math.floor(x / TAMANO_CASILLA),
  };
}

// Se ejecuta cada vez que se presiona el ratón sobre el canvas
onPointer("down", function (evento) {
  const casilla = casillaDesdeClic(evento);
  mensajeElemento.textContent = `Clic en fila ${casilla.fila}, columna ${casilla.columna}`;
});

const imagenCaballo = new Image();

imagenCaballo.onload = () => {
  const caballo = Sprite({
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
      caballo.render();
    },
  });

  loop.start();
};

imagenCaballo.src = "caballo.svg";
