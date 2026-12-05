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
