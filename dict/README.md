# Diccionario

`words.txt.gz` tiene todas las palabras válidas, una por línea, en mayúsculas y sin tildes (la Ñ se mantiene). Lo arma `tools/build-dict.js` a partir de:

| Archivo | Qué tiene |
| --- | --- |
| `source/` | Los diccionarios Hunspell de español de España (`es`) y Argentina (`es-AR`), sin cambios |
| `add.txt` | Palabras que les faltan a esos diccionarios |
| `remove.txt` | Abreviaturas, siglas y prefijos que quedan afuera |

El script expande las reglas de afijos de Hunspell y agrega las formas del voseo, los pronombres pegados y los diminutivos regulares.

## Niveles de los bots

`levels.txt.gz` tiene las palabras que conocen los bots en cada nivel: 3.000, 8.000 o 20.000 entradas del diccionario, con todas sus formas. Un adulto usa unas 6.000 a 10.000 palabras y entiende unas 15.000 a 30.000. `tools/build-levels.js` ordena las entradas según cuánto aparecen sus formas en subtítulos de películas y series en castellano, con los conteos de [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords) (`content/2018/es/es_full.txt`, de OpenSubtitles). Esa lista no se guarda acá: bajala y pasale su ruta al script.

## Créditos y licencia

Los archivos de `source/` son la versión 2.8 del diccionario de español para el corrector de LibreOffice y Apache OpenOffice, creado por Santiago Bosio y [muchos colaboradores](source/es.license). Se tomaron de [wooorm/dictionaries](https://github.com/wooorm/dictionaries).

Se ofrecen bajo tres licencias, a elección: [GPL 3.0](https://www.gnu.org/licenses/gpl-3.0.html) o posterior, [LGPL 3.0](https://www.gnu.org/licenses/lgpl-3.0.html) o posterior, o [MPL 1.1](https://www.mozilla.org/en-US/MPL/1.1/) o posterior. Los avisos originales están en `source/es.license` y `source/es-AR.license`.

`words.txt.gz` deriva de ellos y está disponible bajo las mismas tres licencias.

`levels.txt.gz` deriva además de los conteos de FrequencyWords de Hermit Dave, que están bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), así que también se ofrece bajo CC BY-SA 4.0.
