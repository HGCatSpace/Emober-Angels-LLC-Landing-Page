# Mockups

Página "Mockups" del canvas en Claude Design: https://claude.ai/artifact/Fjg5VWyLY2y3gQuhDG8aWo

Las imágenes se sirven desde el canvas (`/_blob/...`); los originales están en `assets-src/img/`.

## Motion del hero (contexto para la Fase 3)

Pedido del usuario (2026-12-05). Ya está prototipado en CSS en `MockDesktop` y `MockMobile`.

- **Fases sobre el camino:** aparecen una tras otra, desde lo más cercano: 01 Pitch (0.3 s), 02 First call (1.1 s), 03 Diligence (1.9 s). Cada una sube 16 px mientras gana opacidad, en 0.9 s con `cubic-bezier(.22,1,.36,1)`. Aparecen despacio y **se quedan**: no hay parpadeo ni salida.
- **04 The check:** está desde el inicio, sin entrada. Es la meta: un anillo cobre (`#D9A27E`) sale del borde y se desvanece. Ciclo de 3.6 s, empieza a los 2.8 s (cuando ya llegó la última fase) y se repite.
- **Profundidad:** las placas son pines de mapa (punta en rombo del color del papel, tamaño `--s` según la distancia), con borde claro, sombra y una sombra de contacto elíptica bajo la punta, separada del pin, para que floten sobre el asfalto. El check lleva una sombra más intensa para separarse del cielo.
- **Solo `transform` y `opacity`.** Con `prefers-reduced-motion: reduce` todo queda estático y visible.
- **En el sitio real:** la secuencia arranca cuando el hero entra en pantalla (IntersectionObserver) y corre una sola vez por visita. El anillo del check se pausa fuera de pantalla.

## About: bloque MOBI (contexto para la Fase 3)

Este bloque usa a propósito el mundo visual de MOBI (manual de marca, págs. 23–25) y no el navy/cobre del resto del sitio.

- **Ventana de navegador:** todo el bloque (foto, Mission y Vision) va dentro de una ventana tipo Safari de macOS. Tiene radio de 12 px (10 px en móvil), barra de título clara con el semáforo rojo/amarillo/verde, flechas y una barra de dirección (`emoberangels.com/on-the-road`, el dominio ficticio del cliente), y una sombra amplia. Así el estilo MOBI queda "enmarcado" como una página dentro de la página, sin chocar con el resto de la landing. La barra es decorativa (`aria-hidden`).

- **Paleta MOBI:** violeta `#7200A6` (panel Mission), amarillo `#FFB400` (panel Vision), turquesa `#00E1BB` (cinta de Mission y esquinas del marco), rojo `#E4002B` (subrayado a pincel en "first check"), negro `#0E0E10` (celda de la foto) y blanco.
- **Marco:** paspartú blanco con esquinas biseladas (sup. izq. e inf. der.) y una línea turquesa en esas esquinas, como los marcos del manual. Sombra `drop-shadow`; la celda negra recorta con `overflow:hidden`.
- **Tipografía:** etiquetas en cinta de papel rasgado (`clip-path`) con fuente de marcador. Frases en grotesca de lectura.
  - En el mockup se usan sustitutos de Google Fonts: **Permanent Marker** en lugar de Darkness Rising / Hand of Sean, y **Archivo** en lugar de Acumin Variable.
  - Para producción hay que confirmar las licencias web: Acumin está en Adobe Fonts; Hand of Sean, Darkness Rising y Halden Painted tienen licencias propias.
- **Ride (scroll-driven):** el bloque de texto de cada panel se mueve en la dirección de la moto, de izquierda a derecha, atado al scroll (`animation-timeline: view()`, rango `cover 0%–100%`).
  - 0 → 38 %: entra desde `translateX(-70%) scale(.86)`, con arranque brusco y frenado (`cubic-bezier(.12,.9,.25,1)`).
  - 38 → 62 %: quieto.
  - 62 → 100 %: acelera y sale hacia `translateX(70%) scale(.86)` (`cubic-bezier(.75,0,.88,.1)`).
  - Cada panel tiene `overflow:hidden`.
  - Sin soporte (Firefox) o con `prefers-reduced-motion`: estático y visible.

## Thesis: carrusel de tarjetas (contexto para la Fase 3)

Basado en la referencia de BTO Digital que pasó el usuario.

- **Encabezado centrado:** título serif con "inside." en cursiva cobre claro y una línea de datos debajo (etapa · ticket · geografía). Reemplaza la fila de `dl` anterior.
- **Tarjetas:** 420×540 en desktop y 300×420 en móvil, con radio de 16 px. La foto va a color natural.
  - **Color solo abajo:** degradado del color de la línea, 100 % al pie, 78 % al 26 % de la altura y 0 % al 70 %. Los colores son verde `#22473B`, cobre `#6B3620` y cobalto `#1E2F66`. Encima va una sombra interna negra en el borde inferior: degradado de negro al 62 % en el pie, 38 % al 22 %, 12 % al 40 % y 0 % al 55 %, más un `box-shadow: inset 0 -110px 80px -40px` y el texto lleva `text-shadow`, para separar el texto de la foto sin cortarla.
  - **Desenfoque solo detrás del texto:** `backdrop-filter: blur(10px)` con una máscara que lo desvanece hacia arriba (opaco hasta el 28 %, nada desde el 58 %).
  - **Sujeto que sale de la tarjeta:** un PNG/WebP recortado con `rembg` (modelo `isnet-general-use`) se coloca exactamente sobre la foto. Solo se ve la franja de 64–84 px sobre el borde superior, más 16 px de solape. La capa sigue la curva de las esquinas redondeadas con `clip-path`. Cada tarjeta trae su encuadre (`w/h/t/l/p`) calculado desde la silueta del recorte. Si el sujeto es más ancho que la tarjeta (la tablet de Applied AI), la foto se achica y puede no llegar al pie. Ese hueco queda bajo el color sólido y la foto se funde con `mask-image` en sus últimos 70 px.
- **Hover y foco (`:focus-within`):** la tarjeta sube 14 px con una sombra más profunda, el desenfoque baja a 3 px, el color baja al 82 % y **recién ahí aparece "Pitch us"**. En pantallas táctiles (`hover: none`) el botón se ve siempre. Con `prefers-reduced-motion` no hay transiciones.
- **Carrusel en bucle:** en desktop se ven 3 tarjetas completas y asoman las de los extremos (clones `aria-hidden`), con flechas circulares. En móvil se ve una tarjeta, asoma la siguiente, y hay una flecha y puntos.
  - En el sitio real: `scroll-snap` horizontal, flechas, teclado y swipe.


## Team: tarjetas de presentación sobre la mesa

- **Encabezado** centrado, igual que About y Thesis: "The three people who *read* your pitch." con "read" en cursiva cobre, y debajo el subtítulo "Former operators in mobility and fintech, plus compliance · Every pitch is read by a partner, not a screener".
- **Tarjeta** (referencia: tarjeta dividida azul marino y claro): proporción de tarjeta de presentación, 380×224 en desktop y 320×188 en móvil.
  - Mitad izquierda `#13213A`: foto, nombre y rol en cobre claro.
  - Mitad derecha `#F6F5F1`: logo y bio.
  - Abajo dos líneas: cobre bajo la mitad azul y azul bajo la mitad clara.
  - Un brillo diagonal muy suave simula el papel.
- **Reverso**: una segunda tarjeta azul marino asoma detrás de cada una, con el logo y una línea cobre.
- **3D sin 3D real**: cada tarjeta lleva `perspective(1300px) rotateX(36deg) rotateZ(-10deg)`, como si estuviera sobre la mesa (`#ECEAE3`) y la miraras en diagonal. Las sombras están en el plano de la tarjeta, así que se leen como proyectadas sobre la mesa: contacto pegado y sombra larga hacia abajo a la derecha.
- **Hover (desktop)**: la tarjeta se pone de frente, sube 22 px y crece al 107 %. La sombra pasa a ser la de una tarjeta levantada. El reverso se desliza un poco más hacia afuera.
- **Móvil (sin hover)**: animación por scroll (`animation-timeline: view()`). Cada tarjeta entra inclinada y queda de frente al llegar a ~45 % de la pantalla. Sin soporte o con `prefers-reduced-motion`, quedan de frente.
- **Fotos**: los integrantes son ficticios, así que no se usan retratos generados con IA. Hay un retrato de relleno (silueta en navy con aro cobre, `aria-label` "Photo of … (pending)").
  - Especificación para las fotos reales: hombros arriba, fondo neutro, misma luz para los tres, mínimo 400×400.
- **En el sitio real**: el hover también se activará con `:focus-within`, porque la tarjeta tendrá un enlace (LinkedIn).

## Hero: globos con perspectiva
Los tres globos son **el mismo objeto**: igual tipografía (desktop: etiqueta 13 px y nombre 26 px; móvil: 12 y 22 px), igual padding y el mismo ancho mínimo (148 px en desktop, 128 px en móvil). La distancia en el camino se expresa solo con `scale`: Pitch 1, First call 0,84 y Diligence 0,70. Como un objeto real alejándose, también se achican la punta y la sombra.

- **Por qué se ve bien escalado**: el escalado parte de la punta del pin. Gracias a `transform-origin: 0 0`, después del `translate(-50%,-100%)` la punta sigue clavada en el mismo punto del camino.
- **Por qué `scale` y no `transform`**: la propiedad individual `scale` se combina con la animación `rise` sin pisarla.
- **Tamaño efectivo de Diligence**: 18 px el nombre y 9 px la etiqueta en desktop; en móvil, 15 px y 8 px.
- **Posición = tiempo**: cada globo va en el camino según su semana. Pitch en el día 0, First call en la semana 2, Diligence en la semana 4 (cuando termina) y The check en la semana 6, que es el horizonte. Las semanas miden lo mismo, pero en perspectiva los tramos lejanos se ven más cortos:
  `s(D) = 6/(D+6)` y `y = y_far + (y0 − y_far)·(s(D) − s(6))/(1 − s(6))`.
  - Desktop: y0 690, y_far 340, de donde salen 690 / 515 / 410 px.
  - Móvil: y0 440, y_far 180, de donde salen 440 / 310 / 232 px.
  - En el sitio real conviene calcularlo en CSS con `calc()` a partir de `--week`, para que se ajuste si cambia el alto del hero.
