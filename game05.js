<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>El reto del caballo y la dama</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div class="game-container">
      <h1>El reto del caballo y la dama</h1>

      <div id="hud">
        <span id="pieza">Piezas: Caballo</span>
        <span id="nivel">Nivel: 1</span>
        <span id="estrellas">Estrellas: 0/1</span>
        <span id="movimientos">Movimientos: 0</span>
      </div>

      <p id="objetivo"></p>

      <!-- 5 columnas x 5 filas de 100px = 500px -->
      <canvas id="gameCanvas" width="500" height="500"></canvas>

      <p id="mensaje"></p>

      <div class="botones">
        <button id="btnReiniciar">Reiniciar</button>
        <button id="btnSiguiente" hidden>Siguiente nivel</button>
        <button id="btnAyuda">Cómo jugar</button>
      </div>

      <div id="ayuda" hidden>
        <h2>Cómo jugar</h2>
        <ul>
          <li>Recoge todas las estrellas del tablero para pasar de nivel.</li>
          <li>Haz clic en una pieza para seleccionarla y luego en la casilla de destino.</li>
          <li>El caballo salta en L: dos casillas en una dirección y una en la perpendicular. Puede saltar sobre otras piezas.</li>
          <li>La dama se mueve en línea recta o en diagonal, las casillas que quieras, pero no puede saltar sobre otras piezas.</li>
          <li>Una casilla solo puede tener una pieza: no se puede caer sobre la otra.</li>
          <li>Las estrellas se recogen al caer en su casilla, no al pasar por encima.</li>
          <li>Cada movimiento válido de cualquier pieza suma 1. Un intento inválido no cuenta.</li>
          <li>En los niveles con las dos piezas, intenta resolverlos con el mínimo de movimientos.</li>
        </ul>
      </div>
    </div>

    <script src="https://unpkg.com/kontra@10.0.2/kontra.min.js"></script>
    <script src="game06.js"></script>
  </body>
</html>