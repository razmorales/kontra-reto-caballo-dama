const { init, GameLoop, Sprite, initPointer, onPointer } = kontra;
const { canvas, context } = init("gameCanvas");
initPointer();

const FILAS = 5;
const COLUMNAS = 5;
const TAMANO_CASILLA = canvas.width / COLUMNAS; // 500 / 5 = 100

// ---------- Elementos de la página ----------
const piezaElemento = document.getElementById("pieza");
const nivelElemento = document.getElementById("nivel");
const estrellasElemento = document.getElementById("estrellas");
const movimientosElemento = document.getElementById("movimientos");
const objetivoElemento = document.getElementById("objetivo");
const mensajeElemento = document.getElementById("mensaje");
const botonReiniciar = document.getElementById("btnReiniciar");
const botonSiguiente = document.getElementById("btnSiguiente");
const botonAyuda = document.getElementById("btnAyuda");
const ayudaElemento = document.getElementById("ayuda");

// ---------- Datos del juego ----------

// NUEVO: nombres y casillas de salida de cada pieza
const NOMBRES = { caballo: "Caballo", dama: "Dama" };
const INICIOS = {
  caballo: { fila: 4, columna: 0 }, // esquina inferior izquierda
  dama: { fila: 4, columna: 4 }, // esquina inferior derecha
};

// CAMBIADO: cada nivel dice qué piezas hay, dónde están las estrellas
// (índices de 0 a 4) y si hay un máximo de movimientos (limite).
// El mínimo (minimo) lo calcula el programa más abajo.
const niveles = [
  // Niveles 1 a 3: solo el caballo
  { piezas: ["caballo"], limite: null, estrellas: [{ fila: 2, columna: 1 }] },
  {
    piezas: ["caballo"],
    limite: null,
    estrellas: [
      { fila: 2, columna: 1 },
      { fila: 0, columna: 2 },
      { fila: 1, columna: 4 },
    ],
  },
  {
    piezas: ["caballo"],
    limite: 6,
    estrellas: [
      { fila: 2, columna: 1 },
      { fila: 0, columna: 2 },
      { fila: 4, columna: 4 },
    ],
  },

  // Niveles 4 a 6: el caballo y la dama en el mismo tablero
  {
    piezas: ["caballo", "dama"],
    limite: null,
    estrellas: [
      { fila: 0, columna: 4 },
      { fila: 1, columna: 3 },
      { fila: 3, columna: 2 },
    ],
  },
  {
    piezas: ["caballo", "dama"],
    limite: null,
    estrellas: [
      { fila: 0, columna: 3 },
      { fila: 2, columna: 0 },
      { fila: 3, columna: 2 },
    ],
  },
  {
    piezas: ["caballo", "dama"],
    limite: null,
    estrellas: [
      { fila: 1, columna: 1 },
      { fila: 3, columna: 0 },
      { fila: 4, columna: 2 },
      { fila: 4, columna: 3 },
    ],
  },
];

// ---------- Estado del juego ----------
let piezas; // CAMBIADO: las piezas del nivel: { tipo, fila, columna }
let piezaSeleccionada; // CAMBIADO: posición de la pieza elegida en la lista, o null
let estrellas; // las estrellas que todavía no se recogen
let totalEstrellas;
let movimientos;
let nivelActual;
let nivelTerminado; // CAMBIADO: true si ganaste o te quedaste sin movimientos
let sprites; // NUEVO: un sprite por tipo de pieza

// ---------- Reglas de movimiento ----------

function mismaCasilla(a, b) {
  return a.fila === b.fila && a.columna === b.columna;
}

function enTablero(casilla) {
  return (
    casilla.fila >= 0 &&
    casilla.fila < FILAS &&
    casilla.columna >= 0 &&
    casilla.columna < COLUMNAS
  );
}

// NUEVO: devuelve la posición en la lista de la pieza que está en esa casilla,
// o -1 si no hay ninguna. El número "ignorar" sirve para no contar a la pieza que se mueve.
function buscarPieza(lista, casilla, ignorar) {
  for (let i = 0; i < lista.length; i++) {
    if (i !== ignorar && mismaCasilla(lista[i], casilla)) {
      return i;
    }
  }
  return -1;
}

// El salto en L del caballo
function saltoCaballoValido(origen, destino) {
  const diferenciaFila = Math.abs(destino.fila - origen.fila);
  const diferenciaColumna = Math.abs(destino.columna - origen.columna);

  return (
    (diferenciaFila === 2 && diferenciaColumna === 1) ||
    (diferenciaFila === 1 && diferenciaColumna === 2)
  );
}

// NUEVO: la dama va en la misma fila, la misma columna o en diagonal
function lineaDamaValida(origen, destino) {
  const diferenciaFila = Math.abs(destino.fila - origen.fila);
  const diferenciaColumna = Math.abs(destino.columna - origen.columna);

  return (
    diferenciaFila === 0 ||
    diferenciaColumna === 0 ||
    diferenciaFila === diferenciaColumna
  );
}

// NUEVO: ¿hay alguna pieza en las casillas de en medio? (la dama no salta)
function caminoLibre(lista, indice, destino) {
  const origen = lista[indice];
  const pasoFila = Math.sign(destino.fila - origen.fila);
  const pasoColumna = Math.sign(destino.columna - origen.columna);

  let fila = origen.fila + pasoFila;
  let columna = origen.columna + pasoColumna;

  while (fila !== destino.fila || columna !== destino.columna) {
    if (buscarPieza(lista, { fila: fila, columna: columna }, indice) !== -1) {
      return false;
    }
    fila += pasoFila;
    columna += pasoColumna;
  }
  return true;
}

// CAMBIADO: decide si la pieza número "indice" puede ir al destino
function movimientoValido(lista, indice, destino) {
  const pieza = lista[indice];

  if (!enTablero(destino)) return false;
  if (mismaCasilla(pieza, destino)) return false;
  if (buscarPieza(lista, destino, indice) !== -1) return false; // casilla ocupada

  if (pieza.tipo === "caballo") {
    return saltoCaballoValido(pieza, destino);
  }
  if (pieza.tipo === "dama") {
    return (
      lineaDamaValida(pieza, destino) && caminoLibre(lista, indice, destino)
    );
  }
  return false;
}

// ---------- Cálculo del mínimo de movimientos ----------

// NUEVO: crea las piezas de un nivel en sus casillas de salida
function crearPiezas(nivel) {
  return nivel.piezas.map(function (tipo) {
    return {
      tipo: tipo,
      fila: INICIOS[tipo].fila,
      columna: INICIOS[tipo].columna,
    };
  });
}

// NUEVO: un texto que identifica una situación del tablero (para no repetirla)
function clave(estado) {
  const posiciones = estado.piezas.map(function (p) {
    return p.fila + "," + p.columna;
  });
  return posiciones.join("|") + "|" + estado.recogidas;
}

// NUEVO: búsqueda en anchura. Prueba todos los movimientos posibles, primero
// los de 1 paso, luego los de 2, y así. El primero que recoge todas las
// estrellas es el mínimo. "recogidas" usa un bit por estrella:
// 001 = la primera, 010 = la segunda, 100 = la tercera.
function calcularMinimo(nivel) {
  const meta = (1 << nivel.estrellas.length) - 1; // todas las estrellas recogidas
  const inicial = { piezas: crearPiezas(nivel), recogidas: 0, pasos: 0 };

  const cola = [inicial];
  const vistos = new Set([clave(inicial)]);
  let leidos = 0;

  while (leidos < cola.length) {
    const estado = cola[leidos];
    leidos++;

    if (estado.recogidas === meta) {
      return estado.pasos;
    }

    for (let i = 0; i < estado.piezas.length; i++) {
      for (let fila = 0; fila < FILAS; fila++) {
        for (let columna = 0; columna < COLUMNAS; columna++) {
          const destino = { fila: fila, columna: columna };
          if (!movimientoValido(estado.piezas, i, destino)) continue;

          // copia del estado con la pieza ya movida
          const nuevo = {
            piezas: estado.piezas.map(function (p) {
              return { tipo: p.tipo, fila: p.fila, columna: p.columna };
            }),
            recogidas: estado.recogidas,
            pasos: estado.pasos + 1,
          };
          nuevo.piezas[i].fila = fila;
          nuevo.piezas[i].columna = columna;

          const numero = nivel.estrellas.findIndex(function (e) {
            return mismaCasilla(e, destino);
          });
          if (numero !== -1) {
            nuevo.recogidas = nuevo.recogidas | (1 << numero);
          }

          const identificador = clave(nuevo);
          if (!vistos.has(identificador)) {
            vistos.add(identificador);
            cola.push(nuevo);
          }
        }
      }
    }
  }
  return null; // no se puede resolver
}

// ---------- Dibujo ----------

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

// NUEVO: dibuja cada pieza con el sprite de su tipo, en la casilla del estado
function dibujarPiezas() {
  for (let i = 0; i < piezas.length; i++) {
    const pieza = piezas[i];
    const sprite = sprites[pieza.tipo];

    sprite.x = pieza.columna * TAMANO_CASILLA;
    sprite.y = pieza.fila * TAMANO_CASILLA;
    sprite.render();
  }
}

// ---------- Pantalla (barra de datos y mensajes) ----------

// NUEVO: lo que dice la línea de objetivo de cada nivel
function textoObjetivo(nivel) {
  if (nivel.limite !== null) {
    return `Completa el nivel en un máximo de ${nivel.limite} movimientos.`;
  }
  if (nivel.piezas.length > 1) {
    return `Objetivo: completar el nivel en ${nivel.minimo} movimientos (el mínimo).`;
  }
  return "Sin límite de movimientos.";
}

// CAMBIADO: escribe en la barra de datos los valores actuales
function actualizarHud() {
  const nivel = niveles[nivelActual];
  const recogidas = totalEstrellas - estrellas.length;
  const nombres = piezas.map(function (p) {
    return NOMBRES[p.tipo];
  });

  piezaElemento.textContent = `Piezas: ${nombres.join(" y ")}`;
  nivelElemento.textContent = `Nivel: ${nivelActual + 1}/${niveles.length}`;
  estrellasElemento.textContent = `Estrellas: ${recogidas}/${totalEstrellas}`;

  if (nivel.limite === null) {
    movimientosElemento.textContent = `Movimientos: ${movimientos}`;
  } else {
    movimientosElemento.textContent = `Movimientos: ${movimientos}/${nivel.limite}`;
  }
  objetivoElemento.textContent = textoObjetivo(nivel);
}

// NUEVO: el mensaje que sale al recoger la última estrella
function textoVictoria(nivel) {
  const palabra = movimientos === 1 ? "movimiento" : "movimientos";
  let texto = `¡Nivel completado en ${movimientos} ${palabra}!`;

  if (movimientos === nivel.minimo) {
    texto += " Lo hiciste con el mínimo posible.";
  } else {
    texto += ` El mínimo posible es ${nivel.minimo}.`;
    if (nivel.piezas.length > 1) {
      texto += " Pulsa Reiniciar si quieres intentarlo otra vez.";
    }
  }
  if (nivelActual === niveles.length - 1) {
    texto += " ¡Terminaste todos los niveles!";
  }
  return texto;
}

// ---------- Lógica del juego ----------

// NUEVO: si hay una estrella en la casilla, la quita de la lista
function recogerEstrella(casilla) {
  estrellas = estrellas.filter(function (estrella) {
    return !mismaCasilla(estrella, casilla);
  });
}

// NUEVO: ¿ya ganó o ya perdió?
function revisarFinDeNivel() {
  const nivel = niveles[nivelActual];

  if (estrellas.length === 0) {
    nivelTerminado = true;
    mensajeElemento.textContent = textoVictoria(nivel);

    if (nivelActual === niveles.length - 1) {
      botonSiguiente.textContent = "Volver al nivel 1";
    } else {
      botonSiguiente.textContent = "Siguiente nivel";
    }
    botonSiguiente.hidden = false;
  } else if (nivel.limite !== null && movimientos >= nivel.limite) {
    nivelTerminado = true;
    mensajeElemento.textContent =
      "Te quedaste sin movimientos. Pulsa Reiniciar para intentarlo otra vez.";
  }
}

// CAMBIADO: mueve la pieza elegida, cuenta el movimiento y recoge estrellas
function moverPieza(indice, destino) {
  piezas[indice].fila = destino.fila;
  piezas[indice].columna = destino.columna;
  movimientos++;

  recogerEstrella(destino);
  revisarFinDeNivel();
  actualizarHud();
}

// CAMBIADO: deja el nivel como al principio (sirve para empezar, reiniciar y avanzar)
function cargarNivel(indice) {
  const nivel = niveles[indice];

  nivelActual = indice;
  piezas = crearPiezas(nivel);
  estrellas = nivel.estrellas.slice(); // copia de la lista
  totalEstrellas = estrellas.length;
  piezaSeleccionada = null;
  movimientos = 0;
  nivelTerminado = false;
  mensajeElemento.textContent = "";
  botonSiguiente.hidden = true;

  actualizarHud();
}

// ---------- Eventos ----------

// Mensajes que dependen del tipo de pieza
const TEXTO_SELECCION = {
  caballo: "Caballo seleccionado. Elige una casilla de destino.",
  dama: "Dama seleccionada. Elige una casilla de destino.",
};
const TEXTO_INVALIDO = {
  caballo: "Movimiento inválido: el caballo salta en L.",
  dama: "Movimiento inválido: la dama va en línea recta o en diagonal y no puede saltar piezas.",
};

// CAMBIADO: el clic elige una pieza o intenta mover la que ya está elegida
onPointer("down", function (evento) {
  if (!sprites) return; // las imágenes todavía no han cargado
  if (nivelTerminado) return; // el nivel ya terminó

  const casilla = casillaDesdeClic(evento);
  if (!enTablero(casilla)) return;

  const clicada = buscarPieza(piezas, casilla, -1);

  // Clic sobre una pieza: elegirla, cambiar de pieza o quitar la selección
  if (clicada !== -1) {
    if (clicada === piezaSeleccionada) {
      piezaSeleccionada = null;
      mensajeElemento.textContent = "";
    } else {
      piezaSeleccionada = clicada;
      mensajeElemento.textContent = TEXTO_SELECCION[piezas[clicada].tipo];
    }
    return;
  }

  // Clic en una casilla vacía: hace falta tener una pieza elegida
  if (piezaSeleccionada === null) {
    mensajeElemento.textContent = "Primero haz clic sobre una pieza.";
    return;
  }

  if (movimientoValido(piezas, piezaSeleccionada, casilla)) {
    mensajeElemento.textContent = "";
    moverPieza(piezaSeleccionada, casilla);
  } else {
    mensajeElemento.textContent =
      TEXTO_INVALIDO[piezas[piezaSeleccionada].tipo];
  }
  piezaSeleccionada = null;
});

function casillaDesdeClic(evento) {
  const rect = canvas.getBoundingClientRect();
  const x = evento.clientX - rect.left;
  const y = evento.clientY - rect.top;

  return {
    fila: Math.floor(y / TAMANO_CASILLA),
    columna: Math.floor(x / TAMANO_CASILLA),
  };
}

botonReiniciar.addEventListener("click", function () {
  cargarNivel(nivelActual);
});

// NUEVO: pasa al siguiente nivel (después del último vuelve al primero)
botonSiguiente.addEventListener("click", function () {
  cargarNivel((nivelActual + 1) % niveles.length);
});

// NUEVO: muestra u oculta la explicación de cómo jugar
botonAyuda.addEventListener("click", function () {
  ayudaElemento.hidden = !ayudaElemento.hidden;
});

// ---------- Arranque ----------

// NUEVO: calcula el mínimo de cada nivel antes de empezar
niveles.forEach(function (nivel) {
  nivel.minimo = calcularMinimo(nivel);
});

cargarNivel(0);

const imagenEstrella = new Image();
imagenEstrella.src = "estrella.svg";

const imagenCaballo = new Image();
const imagenDama = new Image();
let imagenesPendientes = 2;

// NUEVO: el juego arranca cuando ya cargaron las dos imágenes de las piezas
function imagenCargada() {
  imagenesPendientes--;
  if (imagenesPendientes === 0) {
    iniciarJuego();
  }
}

function iniciarJuego() {
  sprites = {
    caballo: Sprite({
      x: 0,
      y: 0,
      width: TAMANO_CASILLA,
      height: TAMANO_CASILLA,
      image: imagenCaballo,
    }),
    dama: Sprite({
      x: 0,
      y: 0,
      width: TAMANO_CASILLA,
      height: TAMANO_CASILLA,
      image: imagenDama,
    }),
  };

  const loop = GameLoop({
    update() {},
    render() {
      dibujarTablero();
      dibujarEstrellas();
      if (piezaSeleccionada !== null) {
        resaltarCasilla(piezas[piezaSeleccionada]);
      }
      dibujarPiezas();
    },
  });

  loop.start();
}

imagenCaballo.onload = imagenCargada;
imagenDama.onload = imagenCargada;
imagenCaballo.src = "caballo.svg";
imagenDama.src = "dama.svg";
