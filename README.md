El reto del caballo y la dama

Juego de ajedrez hecho con Kontra.js para mi proyecto de Programación Web I. Se juega en un tablero de 5 × 5 y la idea es recoger todas las estrellas moviendo un caballo y una dama con sus reglas reales de ajedrez, en el menor número de movimientos posible.

Estado: terminado. Tiene 6 niveles, el caballo, la dama, el cálculo de movimientos mínimos y los botones de reiniciar, siguiente nivel y ayuda.

¿De qué trata?

Al principio quería hacer un ajedrez completo, pero era demasiado para el tiempo que tenía, así que lo reduje a un tablero chico con estrellas por recoger. Primero hice los niveles con el caballo solo. Después agregué la dama y los niveles donde las dos piezas comparten el tablero, con el reto de resolverlos en el mínimo de movimientos.

Cómo se juega
Abre index.html en el navegador.
Haz clic en una pieza para seleccionarla (su casilla se pone amarilla).
Haz clic en la casilla de destino.
Si el movimiento es válido, la pieza se mueve y el contador sube. Si no, no pasa nada y el contador no cambia.
Al recoger todas las estrellas aparece el botón Siguiente nivel.

Si seleccionas una pieza y haces clic en la otra, cambias la selección. Si haces clic otra vez en la pieza elegida, se deselecciona.

Botones
Reiniciar: deja el nivel como estaba al principio (piezas, estrellas y contador).
Siguiente nivel: aparece al ganar. En el último nivel se convierte en "Volver al nivel 1".
Cómo jugar: muestra u oculta las reglas dentro de la página.
Reglas
El tablero tiene 5 filas y 5 columnas.
El caballo sale de la esquina inferior izquierda y la dama de la esquina inferior derecha.
Caballo: salta en L (dos casillas en una dirección y una en la perpendicular). Puede saltar sobre otras piezas.
Dama: se mueve en línea recta o en diagonal, las casillas que quiera, pero no puede saltar sobre otras piezas. Un desplazamiento completo cuenta como un solo movimiento.
Una casilla solo puede tener una pieza, y no se puede capturar a la otra.
Las estrellas se recogen al caer en su casilla, no al pasar por encima. Las puede recoger cualquiera de las dos piezas.
Cada movimiento válido de cualquier pieza suma 1 al contador. Un intento inválido no cuenta.
No hay turnos: en cada jugada elijo la pieza que quiero mover.
Se puede volver a casillas por las que ya se pasó.
Niveles

Las posiciones se cuentan de 1 a 5 como (fila, columna), con la fila 1 arriba. En el código los índices van de 0 a 4.

Nivel	Piezas	Posición de las estrellas	Regla	Mínimo
1	Caballo	(3, 2)	Sin límite	1
2	Caballo	(3, 2), (1, 3), (2, 5)	Sin límite	3
3	Caballo	(3, 2), (1, 3), (5, 5)	Máximo 6 movimientos	4
4	Caballo y dama	(1, 5), (2, 4), (4, 3)	Objetivo: el mínimo	3
5	Caballo y dama	(1, 4), (3, 1), (4, 3)	Objetivo: el mínimo	4
6	Caballo y dama	(2, 2), (4, 1), (5, 3), (5, 4)	Objetivo: el mínimo	5

En los niveles 4, 5 y 6 ninguna pieza sola alcanza el mínimo, así que hay que usar las dos. Si se pasa del mínimo igual se puede terminar el nivel, y el juego muestra cuál era el mínimo para poder intentarlo otra vez.

Cómo calculo el mínimo

El mínimo de cada nivel no lo escribí a mano: lo calcula el programa al cargar la página con una búsqueda en anchura. Prueba todas las jugadas posibles de las piezas, primero las de 1 movimiento, luego las de 2, y así hasta encontrar la primera combinación que recoge todas las estrellas. Como cuenta de menos a más, la primera que encuentra es la más corta.

Cada situación del tablero se guarda con la posición de las piezas y las estrellas ya recogidas (un bit por estrella), y las situaciones repetidas se descartan con un Set. La búsqueda usa las mismas funciones de validación que el juego, así que el mínimo siempre sigue las mismas reglas que el jugador.

Tecnologías
HTML y CSS para la página y la interfaz
JavaScript para las reglas y el estado del juego
Kontra.js 10.0.2 para el canvas, el bucle del juego, los sprites y el ratón
SVG para dibujar las piezas y las estrellas
Cómo está organizado
text
index.html     la página, el canvas, los contadores y la ayuda
style.css      los estilos
caballo.svg    imagen del caballo
dama.svg       imagen de la dama
estrella.svg   imagen de la estrella
game01.js      etapa 1: dibujar el tablero
game02.js      etapa 2: poner el caballo en su casilla
game03.js      etapa 3: convertir el clic en fila y columna
game04.js      etapa 4: seleccionar y mover el caballo
game05.js      etapa 5: estrellas, niveles y botón Reiniciar
game06.js      etapa 6: la dama, seis niveles, mínimos, siguiente nivel y ayuda

Fui guardando cada etapa en un archivo distinto para poder ver cómo creció el juego. index.html carga la última (game06.js).

Cómo correrlo

No hay que instalar nada. Solo abre index.html en el navegador. Se necesita internet porque Kontra se carga desde un CDN.

Lo que usé de JavaScript
Arreglos y objetos para guardar las piezas, las estrellas y los niveles, por ejemplo { tipo: 'dama', fila: 4, columna: 4 }
Dos ciclos for anidados para dibujar el tablero y revisar casillas
Funciones para validar los movimientos de cada pieza y para comprobar si el camino de la dama está libre
Eventos y callbacks para el clic del ratón, los botones y la carga de las imágenes
% para alternar los colores de las casillas y Math.floor para pasar de píxeles a casillas
filter para quitar las estrellas recogidas y Set para no repetir situaciones en la búsqueda
Separar el estado del juego (dónde está cada pieza) de lo que se dibuja en pantalla
Ideas para mejorar
Marcar en el tablero las casillas a las que puede ir la pieza seleccionada
Más niveles, o que el jugador pueda elegir el nivel desde un menú
Una opción para que la dama y el caballo se turnen por separado

Autor: @razmorales