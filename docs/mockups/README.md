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

## About: foto enmarcada y "ride" de misión/visión (contexto para la Fase 3)

- **Marco:** la foto va como lámina enmarcada: paspartú crema `#F6F5F1` de 12 px (8 px en móvil), filete cobre interior y sombra suave, sobre una celda piedra `#DCD8CE`.
- **Tipografía:** solo misión y visión usan **Saira Condensed** (600 para la frase, 700 en mayúsculas espaciadas para la etiqueta), con un tono motorsport/urbano. El resto del sitio sigue en Source Serif 4 y Schibsted Grotesk.
- **Ride (scroll-driven):** el bloque de texto de cada panel se mueve en la dirección de la moto, de izquierda a derecha, atado al scroll (`animation-timeline: view()`, rango `cover 0%–100%`).
  - 0 → 38 %: entra desde `translateX(-70%) scale(.86)`, con arranque brusco y frenado (`cubic-bezier(.12,.9,.25,1)`).
  - 38 → 62 %: quieto, en tamaño normal.
  - 62 → 100 %: acelera y sale hacia `translateX(70%) scale(.86)` (`cubic-bezier(.75,0,.88,.1)`).
  - Cada panel tiene `overflow:hidden`, así que los bordes del mosaico no se mueven.
  - Visión va un poco detrás de Misión porque está más abajo.
- **Fallback:** sin soporte de `animation-timeline` (hoy Firefox) o con `prefers-reduced-motion`, el texto queda quieto y visible.
- **Paleta MOBI:** pendiente. El usuario la va a pasar para usarla en este bloque.
