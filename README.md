# Palabrazo

Un juego de palabras en castellano, online y multijugador, en un tablero sin bordes.

**Jugá acá: https://palabrazo-995514334005.us-central1.run.app**

Armá una sala, pasá el link o su código de 4 letras y jueguen desde cualquier navegador. No hace falta crearse una cuenta ni instalar nada. Por dentro es Node.js y JavaScript, sin dependencias de npm ni paso de compilación.

![Una partida en juego](docs/game.png)

## Qué tiene

- **Tablero infinito.** Crece a medida que se juega, y se arrastra y se hace zoom. Las casillas de premio se repiten para todos lados.
- **Sin límite de jugadores.** La bolsa se arma según cuántos son y el puntaje para ganar, a partir de partidas simuladas.
- **Salas.** Quien arma la sala elige el puntaje para ganar, cuántas fichas hay en el atril, el tiempo por turno, los comodines (2 o 4 por jugador), el premio por usar todas las fichas y qué tan estricto es el diccionario. También puede sumar bots 🤖, que juegan desde el servidor. Hay tres niveles de bot según cuántas palabras conocen: 3.000, 8.000 (más o menos las que usa un adulto promedio) o 20.000. La partida arranca cuando está listo el 75% de la gente conectada. Al terminar vuelven todos a la misma sala, con el mismo código y las partidas ganadas hasta ahora.
- **Se puede entrar tarde.** Quien llega con la partida empezada juega desde el turno siguiente, con 0 puntos. Quien armó la sala puede cerrarla.
- **Ves jugar a los demás.** Las fichas que alguien está poniendo aparecen dadas vuelta en el tablero de todos.
- **Chat y reacciones.** Los mensajes y las jugadas van en el mismo lugar, y a todo se le puede poner un emoji.
- **Un diccionario de verdad.** 823.958 formas de palabras en castellano: conjugaciones (con voseo), pronombres pegados, plurales, diminutivos y préstamos comunes. Quedan afuera siglas, marcas y abreviaturas. Mirá [de dónde salen las palabras](dict/README.md).
- **Palabras cruzadas revisadas.** Cada palabra que forma una jugada se marca y se revisa antes de jugarla.
- **Rechazar una jugada.** Si el diccionario no es estricto, se puede rechazar la última jugada. Entre dos es al toque. Con más jugadores, tienen que votar 2/3 de los demás.
- **Reglas a mano.** Un botón las abre encima del juego, junto con cómo termina la partida actual.
- **Anda en el celu.** Se arrastran las fichas y se hace zoom con dos dedos.
- **Con teclado.** En el tablero te movés con las flechas y escribís las letras.
- **Poderes, si la sala quiere.** Es una opción que viene apagada. Los puntos que hacés cargan *maná* y experiencia; al subir de nivel se desbloquean poderes más fuertes, que se compran con maná o se ganan tapando una casilla ⚡. Algunos te ayudan (duplicar tu palabra, elegir fichas de la bolsa, convertir una ficha en comodín) y otros le pegan a un rival (congelarle el turno, robarle una ficha, tirar una piedra en el tablero, cobrarle la mitad de su próxima palabra). A quien acaban de atacar no lo pueden volver a atacar hasta que juegue.
- **Sonido y movimiento.** Las fichas se deslizan a su lugar, los puntajes suben contando, los puntos de cada jugada salen del tablero y el zoom es suave. Los sonidos se generan en el navegador, sin archivos de audio, y se apagan desde el menú. Las animaciones respetan la opción del sistema de *reducir movimiento*.

![La tienda de poderes en medio de una partida](docs/powers.png)

![La sala, donde se eligen las opciones](docs/lobby.png)

<img src="docs/phone.png" alt="La misma partida en un celular" width="300">
