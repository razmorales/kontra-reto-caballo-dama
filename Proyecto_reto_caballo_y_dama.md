# Proyecto — El reto del caballo y la dama

Documento de contexto y propuesta para el proyecto de Programación Web I.

Actualizado el 6 de diciembre de 2026.

## 1. Encargo del profesor

Desarrollar un juego utilizando **Kontra.js**. El estudiante debe comprender el código y saber modificarlo durante la defensa del proyecto.

La propuesta inicial se entregó en una hoja, escrita y dibujada a mano, explicando brevemente el juego.

| Criterio | Puntos |
|---|---:|
| Propuesta | 20 |
| Defensa del proyecto | 50 |
| Implementación | 30 |
| **Total** | **100** |

El proyecto debe tener un alcance que el estudiante pueda construir, explicar y modificar.

## 2. Antecedentes y cambio solicitado

La primera idea fue hacer ajedrez. Para mantener un alcance manejable se propuso un juego de recoger estrellas usando únicamente un caballo de ajedrez.

El estudiante presentó esa propuesta al profesor. El profesor la consideró sencilla y pidió **agregar una dama**, conservar lo planteado y trabajar con **el mínimo de movimientos para la dama**.

La anotación de la hoja parece indicar «caballo + dama, mínimo de movimientos». Todavía falta precisar si las piezas se utilizan en modalidades separadas o juntas en el mismo tablero.

**Nombre de trabajo actualizado:** El reto del caballo y la dama.

## 3. Idea general

El juego consiste en recoger estrellas sobre un tablero de **5 × 5 casillas**, moviendo una pieza según sus reglas de ajedrez.

El caballo se mueve en L. La dama se mueve horizontalmente, verticalmente o en diagonal cualquier cantidad de casillas dentro del tablero.

La parte del caballo conserva los tres niveles originales. La incorporación de la dama añade el reto de resolver los tableros utilizando la menor cantidad posible de movimientos.

Este documento reúne lo acordado y las propuestas de funcionamiento. La implementación del juego todavía está pendiente.

## 4. Reglas acordadas para el caballo

- El caballo empieza siempre en la esquina inferior izquierda.
- El tablero tiene cinco filas y cinco columnas.
- Las estrellas tienen posiciones fijas para cada nivel.
- El jugador selecciona el caballo y después una casilla de destino con el ratón.
- El caballo solo puede saltar en L: dos casillas en una dirección y una perpendicular.
- Un salto válido cuenta como un movimiento.
- Un intento inválido deja al caballo en su lugar y no aumenta el contador.
- La estrella se recoge cuando el caballo cae en su casilla.
- Se permiten casillas vacías y volver a casillas visitadas.
- El nivel termina cuando se recogen todas sus estrellas.
- Reiniciar restaura la posición inicial, las estrellas y el contador del nivel.

El salto en L no exige recorrer las casillas intermedias. La flecha de la propuesta en papel solo ilustra la forma del desplazamiento.

## 5. Niveles originales del caballo

| Nivel | Estrellas | Regla |
|---|---:|---|
| 1 | 1 | Sin límite de movimientos; sirve para aprender el salto |
| 2 | 3 | Sin límite de movimientos |
| 3 | 3 | Completar en un máximo de 6 movimientos |

El límite de seis fue una propuesta de diseño del asistente. La disposición mostrada se puede resolver en cinco saltos.

### Coordenadas para describir los dibujos

En esta sección las filas y columnas se cuentan **del 1 al 5**. La fila 1 es la superior y la columna 1 es la izquierda.

Posición inicial del caballo: **fila 5, columna 1**.

| Nivel | Posiciones de las estrellas, en formato (fila, columna) |
|---|---|
| 1 | (3, 2) |
| 2 | (3, 2), (1, 3), (2, 5) |
| 3 | (3, 2), (1, 3), (5, 5) |

Ejemplo de solución del nivel 3:

```text
Inicio (5,1)
  -> (3,2) recoge la primera estrella
  -> (1,3) recoge la segunda estrella
  -> (2,5)
  -> (3,3)
  -> (5,5) recoge la tercera estrella

Total: 5 movimientos.
```

En JavaScript se propone usar índices desde **0 hasta 4**. Por ejemplo, la posición inicial sería `{ fila: 4, columna: 0 }`.

## 6. Incorporación de la dama

### Petición confirmada

Agregar una dama con sus movimientos de ajedrez y un objetivo relacionado con el mínimo de movimientos, conservando la propuesta anterior.

### Propuesta de organización aún por confirmar

Mostrar una selección inicial de pieza:

- **Caballo:** conserva los tres niveles originales.
- **Dama:** presenta niveles de recolección de estrellas con una meta de movimientos mínimos.

En esta propuesta, ambas modalidades comparten tablero, interfaz, contadores y reinicio. Se cambia la pieza y su regla de movimiento.

La posición inicial de la dama en la esquina inferior izquierda y el uso de tres niveles para ella son propuestas para mantener una estructura común. Deben confirmarse junto con la organización de las piezas.

### Movimiento de la dama

La dama puede moverse cualquier cantidad de casillas:

- En la misma fila.
- En la misma columna.
- En una diagonal.

Debe permanecer dentro del tablero y el destino debe ser distinto del origen. Un desplazamiento completo cuenta como un movimiento, aunque abarque varias casillas.

Ejemplos con coordenadas de 1 a 5:

```text
(5,1) -> (1,1): válido, vertical; cuenta como 1 movimiento.
(5,1) -> (5,5): válido, horizontal; cuenta como 1 movimiento.
(5,1) -> (1,5): válido, diagonal; cuenta como 1 movimiento.
(5,1) -> (2,3): inválido.
```

## 7. Qué significa “mínimo de movimientos”

El mínimo es la cantidad más pequeña de movimientos con la que se pueden recoger todas las estrellas de un nivel según sus reglas.

Es diferente del máximo permitido en el nivel 3 del caballo.

- **Máximo:** el jugador debe completar el nivel antes de superar un límite.
- **Mínimo:** el jugador intenta alcanzar la mejor ruta posible para ese tablero.

### Funcionamiento propuesto para la dama

- Mostrar los movimientos realizados y la meta mínima del nivel.
- Calcular y comprobar el mínimo de cada tablero antes de publicarlo.
- Si el jugador recoge todas las estrellas usando el mínimo, mostrar un mensaje de objetivo logrado.
- Si utiliza más movimientos, mostrar su resultado y permitir reintentar.

Ejemplo de interfaz, con un número ilustrativo:

```text
Pieza: Dama       Nivel: 2
Estrellas: 0/3    Movimientos: 0
Objetivo: completar en N movimientos
```

`N` se sustituirá por el mínimo comprobado. Todavía no se han definido ni calculado los mínimos de los niveles de la dama.

Para comprobarlos se puede usar una búsqueda de rutas sobre estados formados por la posición de la pieza y las estrellas recogidas. Como cada desplazamiento cuenta uno, una búsqueda en anchura permite encontrar la cantidad mínima. También se pueden preparar tableros pequeños y verificar sus soluciones durante el diseño. La elección de la implementación queda pendiente.

## 8. Reglas que falta confirmar

Antes de construir la versión final deben resolverse estas decisiones:

1. **¿Caballo y dama por separado o juntos?** La propuesta actual plantea modalidades separadas, pero el comentario del profesor podría referirse a dos piezas simultáneas.
2. **¿La dama recoge al llegar o también al pasar?** Con el caballo se recoge al aterrizar. En la dama, permitir recoger durante el trayecto cambia las rutas y el mínimo.
3. **¿Qué pasa al superar el mínimo?** Se propuso permitir terminar y reintentar. Falta confirmar si el profesor exige una derrota inmediata al superarlo.
4. **¿La dama conserva exactamente las mismas posiciones de estrellas?** Se puede reutilizar el tablero, pero aún no se han seleccionado sus distribuciones finales.

Si se usan dos piezas simultáneas también habrá que definir turnos, ocupación de casillas, bloqueo de la dama por el caballo y si ambos comparten el contador y las estrellas.

## 9. Interfaz prevista

La propuesta visual inicial incluye:

- Título del juego.
- Pieza o modalidad actual, si se confirman modalidades separadas.
- Nivel actual.
- Contador de estrellas recogidas sobre el total.
- Contador de movimientos.
- Límite de movimientos para el nivel 3 del caballo.
- Meta mínima para los niveles de la dama.
- Tablero de 5 × 5.
- Pieza y estrellas.
- Botón **Reiniciar**.
- Botón **Cómo jugar**.
- Mensajes al completar un nivel, agotar un límite o terminar el juego.

Los bocetos usan casillas crema y verde, estrellas amarillas, una pieza negra y botones en verde azulado. Son referencias visuales.

## 10. Tecnología y relación con la clase

### Herramientas previstas

- HTML para la página y el canvas.
- CSS para la presentación.
- JavaScript para las reglas y el estado.
- **Kontra.js** como biblioteca requerida.
- SVG para dibujar las piezas.

### Uso previsto de Kontra.js

- `init()` para inicializar el canvas.
- `Sprite()` para representar las piezas y, si resulta conveniente, las estrellas.
- `GameLoop()` para actualizar y dibujar.
- Entrada de ratón para seleccionar la pieza y el destino.

La API concreta de entrada se comprobará con la versión elegida de Kontra antes de implementarla.

### Conceptos de JavaScript que permite defender

- Arreglos y matrices para el tablero y los niveles.
- Objetos para posiciones y estrellas.
- Funciones para validar movimientos.
- Eventos y callbacks para la selección.
- Comparaciones y operadores lógicos.
- Contadores y estado del nivel.
- Recorridos para dibujar casillas y estrellas.
- Separación entre actualizar el estado y dibujar la pantalla.

## 11. Validación de movimientos

Código orientativo. Estos fragmentos son propuestas, no archivos de un juego ya implementado.

### Caballo

```javascript
function movimientoCaballoValido(origen, destino) {
  const diferenciaFila = Math.abs(destino.fila - origen.fila);
  const diferenciaColumna = Math.abs(destino.columna - origen.columna);

  return (
    (diferenciaFila === 2 && diferenciaColumna === 1) ||
    (diferenciaFila === 1 && diferenciaColumna === 2)
  );
}
```

### Dama

```javascript
function movimientoDamaValido(origen, destino) {
  const diferenciaFila = Math.abs(destino.fila - origen.fila);
  const diferenciaColumna = Math.abs(destino.columna - origen.columna);

  if (diferenciaFila === 0 && diferenciaColumna === 0) {
    return false;
  }

  return (
    diferenciaFila === 0 ||
    diferenciaColumna === 0 ||
    diferenciaFila === diferenciaColumna
  );
}
```

La comprobación de límites del tablero debe hacerse antes de aceptar el movimiento. La validación de dama anterior supone un tablero sin obstáculos ni otra pieza que bloquee el trayecto.

## 12. Imágenes SVG de las piezas

Se habló de usar un SVG para el caballo. El profesor también usa imágenes SVG en su repositorio.

La imagen define la apariencia. Las funciones de JavaScript determinan posiciones y movimientos válidos.

Ejemplo orientativo de carga:

```javascript
const imagenCaballo = new Image();

imagenCaballo.onload = () => {
  const caballo = kontra.Sprite({
    x: 0,
    y: 0,
    width: 64,
    height: 64,
    image: imagenCaballo
  });

  // Crear el bucle y dibujar el caballo después de cargar la imagen.
};

imagenCaballo.src = 'caballo.svg';
```

La posición en píxeles del sprite se obtendrá a partir de su fila, columna y el tamaño de cada casilla. Se puede usar un SVG distinto para la dama.

## 13. Repositorio del profesor

Repositorio de referencia:

https://github.com/mergutm/kontra

Se revisaron la estructura y varios archivos principales. No se ejecutaron los juegos durante esa revisión.

Archivos relevantes:

- `ejemplo01.html`: inicializa Kontra sobre un canvas.
- `ejemplos/ejemplo04.html`: movimiento, gravedad, salto y límites.
- `laberinto/game03.js`: matriz del mapa, movimiento, colisiones con paredes, SVG y animaciones.
- `laberinto/game05.js`: fantasmas, puntos, vidas, victoria, derrota y reinicio.
- `laberinto/index.html`: en la revisión del 3 de diciembre cargaba `game03.js`, aunque también existía `game05.js`.

En los ejemplos se observó Kontra 10.0.1 y en el HTML del laberinto 10.0.2. Al implementar se elegirá una versión explícita y se comprobarán sus APIs.

La lógica del juego de ajedrez propuesto se construirá alrededor de casillas y reglas de movimiento, aprovechando la estructura de inicialización y bucle que se trabajó en clase.

## 14. Bocetos generados durante la propuesta

Las imágenes siguientes representan la versión original del caballo. No incluyen todavía la actualización con la dama.

### Boceto para copiar a mano

![Boceto inicial del reto del caballo](/home/raziel/.codex/generated_images/01a1a837-32f5-7301-99b8-d2132a333350/exec-1bdcd282-b885-492d-966b-f8a37d833937.png)

### Interfaz del nivel 1

![Nivel 1 del caballo](/home/raziel/.codex/generated_images/01a1a837-32f5-7301-99b8-d2132a333350/exec-32b1d42b-bf90-4b4a-a49b-d3d1a7f318ee.png)

### Interfaz del nivel 2

![Nivel 2 del caballo](/home/raziel/.codex/generated_images/01a1a837-32f5-7301-99b8-d2132a333350/exec-4a695a22-9a9d-493b-9b30-ffffb857dfba.png)

También se generó una interfaz del nivel 3 con las estrellas descritas en este documento y el contador `Movimientos: 0/6`. Su ruta exacta no se recuperó para este Markdown.

Las imágenes usan rutas locales del equipo original. Para trasladar este documento a otra computadora hay que copiar las imágenes y actualizar los enlaces.

## 15. Orden propuesto de construcción

1. Confirmar cómo se incorpora la dama y cómo recoge estrellas.
2. Dibujar el tablero de 5 × 5 con Kontra y canvas.
3. Cargar y colocar la pieza SVG.
4. Convertir el clic en una fila y columna.
5. Validar el movimiento del caballo y actualizar su posición.
6. Agregar estrellas, recolección y contadores.
7. Agregar reinicio y los tres niveles del caballo.
8. Incorporar la dama según las reglas confirmadas.
9. Definir sus tableros y comprobar los mínimos.
10. Agregar mensajes de resultado y probar todos los niveles.
11. Practicar la defensa explicando las funciones y modificando posiciones o límites.

## 16. Estado actual

- Propuesta original en papel entregada y revisada por el profesor.
- Juego del caballo definido con tres niveles y posiciones fijas.
- Bocetos de interfaz del caballo generados.
- Cambio solicitado por el profesor: incorporar dama y mínimo de movimientos.
- Modalidades separadas propuestas, aún pendientes de confirmación.
- Reglas de recolección y evaluación de la dama pendientes.
- Código final del juego, recursos SVG finales y pruebas en navegador pendientes.

El siguiente paso es concretar las reglas de la dama para que el diseño y el cálculo del mínimo correspondan exactamente con lo que pidió el profesor.
