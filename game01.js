const { init, GameLoop } = kontra;
const { canvas, context } = init("gameCanvas");

const FILAS = 5;
const COLUMNAS = 5;
const TAMANO_CASILLA = canvas.width / COLUMNAS; // 500 / 5 = 100

function dibujarTablero() {
  for (let fila = 0; fila < FILAS; fila++) {
    for (let columna = 0; columna < COLUMNAS; columna++) {
      const x = columna * TAMANO_CASILLA;
      const y = fila * TAMANO_CASILLA;

      // Alternar colores como en un tablero de ajedrez
      if ((fila + columna) % 2 === 0) {
        context.fillStyle = "#f5e6c8"; // crema
      } else {
        context.fillStyle = "#769656"; // verde
      }
      context.fillRect(x, y, TAMANO_CASILLA, TAMANO_CASILLA);
    }
  }
}

const loop = GameLoop({
  update() {},
  render() {
    dibujarTablero();
  },
});

loop.start();
