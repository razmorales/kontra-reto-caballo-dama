# El reto del caballo y la dama

Juego de ajedrez hecho con **Kontra.js** para mi proyecto de Programación Web I. Se juega en un tablero de 5 × 5 y la idea es recoger estrellas moviendo una pieza con sus reglas reales de ajedrez.

> **Estado:** en construcción. Ya funciona el tablero y el movimiento del caballo. Todavía faltan las estrellas, los niveles y la dama.

## ¿De qué trata?

Al principio quería hacer un ajedrez completo, pero era demasiado para el tiempo que tengo, así que lo reduje: un tablero chico, una pieza y estrellas por recoger. Empecé con el caballo y después le agregué la dama, con la idea de resolver los tableros usando el **mínimo de movimientos** posibles.

## Cómo se juega (versión actual)

1. Abre `index.html` en el navegador.
2. Haz clic sobre el caballo para seleccionarlo (la casilla se pone amarilla).
3. Haz clic en la casilla a la que quieres que salte.
4. Si el salto es válido, el caballo se mueve y el contador de movimientos sube. Si no es válido, el caballo se queda donde estaba y el contador no cambia.

## Reglas

- El tablero tiene 5 filas y 5 columnas.
- El caballo empieza siempre en la esquina inferior izquierda.
- El caballo salta en L: dos casillas en una dirección y una en la perpendicular.
- Un salto válido cuenta como un movimiento. Un intento inválido no cuenta.
- El salto no necesita pasar por las casillas de en medio.
- Se permite volver a casillas por las que ya pasó el caballo.

### La dama (pendiente)

La dama se mueve cualquier número de casillas en línea recta (horizontal, vertical o diagonal) y un desplazamiento completo cuenta como **un** solo movimiento. Todavía tengo que decidir algunas cosas:

- Si el caballo y la dama van en modos separados o juntos en el mismo tablero.
- Si la dama recoge las estrellas solo al llegar o también al pasar por encima.
- Qué pasa cuando el jugador usa más movimientos que el mínimo.

## Qué ya funciona y qué falta

- [x] Tablero de 5 × 5 dibujado en el canvas
- [x] Caballo dibujado con una imagen SVG
- [x] Convertir el clic del ratón en fila y columna
- [x] Seleccionar el caballo y validar el salto en L
- [x] Contador de movimientos
- [ ] Estrellas y contador de estrellas
- [ ] Niveles del caballo
- [ ] Botón de reiniciar y botón de "Cómo jugar"
- [ ] Mensajes al completar un nivel
- [ ] La dama y sus niveles con meta de movimientos mínimos
- [ ] Comprobar los mínimos de cada tablero

## Niveles planeados para el caballo

Las posiciones se cuentan de 1 a 5 como (fila, columna), con la fila 1 arriba. En el código los índices van de 0 a 4.

| Nivel | Estrellas | Posiciones | Regla |
|---|---:|---|---|
| 1 | 1 | (3, 2) | Sin límite, para aprender el salto |
| 2 | 3 | (3, 2), (1, 3), (2, 5) | Sin límite |
| 3 | 3 | (3, 2), (1, 3), (5, 5) | Máximo 6 movimientos |

## Tecnologías

- HTML y CSS para la página y la interfaz
- JavaScript para las reglas y el estado del juego
- [Kontra.js](https://straker.github.io/kontra/) 10.0.2 para el canvas, el bucle del juego, los sprites y el ratón
- SVG para dibujar las piezas

## Cómo está organizado

```text
index.html     la página, el canvas y los contadores
style.css      los estilos
caballo.svg    la imagen del caballo
dama.svg       la imagen de la dama (todavía no se usa)
game01.js      etapa 1: dibujar el tablero
game02.js      etapa 2: poner el caballo en su casilla
game03.js      etapa 3: convertir el clic en fila y columna
game04.js      etapa 4: seleccionar y mover el caballo
```

Fui guardando cada etapa en un archivo distinto para poder ver cómo creció el juego. `index.html` carga la versión más reciente.

## Cómo correrlo

No hay que instalar nada. Solo abre `index.html` en el navegador. Se necesita internet porque Kontra se carga desde un CDN.

## Lo que usé de JavaScript

- Objetos para guardar posiciones, por ejemplo `{ fila: 4, columna: 0 }`
- Dos ciclos `for` anidados para dibujar el tablero
- Funciones para validar los movimientos
- Eventos y callbacks para el clic y para la carga de la imagen
- `%` para alternar los colores de las casillas y `Math.floor` para pasar de píxeles a casillas
- Separar el **estado** del juego (en qué casilla está el caballo) de lo que se **dibuja** en pantalla

Autor: [@razmorales](https://github.com/razmorales)
