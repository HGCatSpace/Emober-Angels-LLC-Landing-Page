# Marca: Emober Angels

## Isotipo
Una "A" formada por las dos orillas de un camino que convergen en el punto de fuga. El hueco de la A es el camino, con tres rayas en perspectiva, y arriba hay una chispa de cuatro puntas, la meta. Une el hero ("from pitch to check"), la A de Angels y la brasa de "Ember".

Es un vector propio, dibujado a partir de la **opción 1** de la exploración en Gemini (`reference/gemini-isotipos-4-opciones.png`). Los ajustes: la chispa más cerca del vértice, las puntas de las piernas más gruesas, y las rayas en cobre a color o del color del cuerpo en una tinta. La geometría está en `assets-src/brand/iso.py`; correrlo regenera los SVG.

| Archivo | Uso |
|---|---|
| `assets-src/brand/isotype.svg` | Navy con chispa y rayas cobre, sobre fondos claros |
| `assets-src/brand/isotype-reverse.svg` | Cuerpo paper, sobre navy |
| `assets-src/brand/isotype-navy.svg` | Una tinta navy (sellos, grabados, fax) |
| `assets-src/brand/favicon.svg` | Sello circular navy (favicon, avatar de LinkedIn y Mercury) |

## Sistema
- **Imagotipo principal**: isotipo sobre "EMOBER ANGELS" en Source Serif 4 600, mayúsculas, `letter-spacing .09em`, más una línea cobre y el lema "ANGEL INVESTING · OWN CAPITAL".
- **Imagotipo horizontal**: va en el header del sitio y en las tarjetas de Team.
- **Logotipo**: solo la palabra, en dos líneas.
- **Patrón**: el isotipo tono sobre tono (`#1E2F52` sobre `#13213A`) en retícula alterna de 132 px.
- **Tamaño mínimo**: 24 px el isotipo suelto, 16 px dentro del sello.
- **Paleta**: Navy `#13213A`, Copper `#B0613A`, Paper `#F6F5F1`, Navy 2 `#1E2F52`.
- Todo está en el tablero "Brand system · logo" del canvas.

## Tablero de aplicaciones (gorra, polo, papelería)
`reference/gemini-aplicaciones-de-marca.png` sirve como dirección, pero **no se puede publicar tal cual**. La IA escribió mal el texto ("ANGEL INVESTIIG · DWN CAPITAL", "EXOBER ANGELS" en el folleto, la hoja membretada ilegible), el logo cambia de una pieza a otra y aparece una persona generada.

Para usarlo en la web hay que regenerarlo con el SVG final como referencia y revisar letra por letra. Dónde va está **pendiente de decidir**. La recomendación es una página `/brand` enlazada desde el footer y no la landing, porque en la landing confunde la actividad del negocio ante Mercury.

Antes de usar la marca para la solicitud: buscar en USPTO que no haya un logo de inversiones parecido.
