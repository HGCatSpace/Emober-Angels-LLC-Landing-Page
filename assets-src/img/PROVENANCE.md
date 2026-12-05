# Procedencia de las imágenes

Todas son **generadas con IA** por el usuario (ChatGPT o Gemini) el 2026-12-05 con estos prompts, aprobados en la Fase 2.
No muestran personas, lugares ni empresas reales; son escenas ilustrativas, no clientes ni portafolio.

| Archivo | Uso | Prompt |
|---|---|---|
| about-lima-rider.png | About (16:9) | Early morning on a street in Lima, Peru: a delivery rider on an electric motorcycle waits at a crosswalk, seen from the side at a slight distance. Soft natural light, muted city tones with small accents of magenta, green and orange in signs and clothing. Shallow depth of field. Photorealistic documentary photograph, natural light, 35mm lens. No logos, no brand names, no readable text, no watermark. Aspect ratio 16:9, high resolution. |
| thesis-mobility.png | Thesis · Mobility & energy (4:3) | Night scene on a sidewalk in a Latin American city: a rider slides a battery into a lit slot of a battery-swap cabinet, an electric motorcycle parked beside it, reflections on wet pavement. Photorealistic documentary photograph, 35mm lens, slightly muted colors with small accents of green and blue light. No logos, no brand names, no readable text, no watermark. Aspect ratio 4:3, high resolution. |
| thesis-fintech.png | Thesis · Fintech infrastructure (4:3) | Daylight at a fruit market in Bogotá, Colombia: a vendor holds up a phone to receive a QR code payment from a customer. Hands and phone in focus, faces out of focus or out of frame, saturated fruit colors. Photorealistic documentary photograph, natural light, 35mm lens. No logos, no brand names, no readable text, no watermark. Aspect ratio 4:3, high resolution. |
| thesis-ai.png | Thesis · Applied AI (4:3) | A small logistics office in Mexico City: a dispatcher works at a laptop showing an illegible route map, parcels on metal shelves behind, warm afternoon light through a window. Photorealistic documentary photograph, 35mm lens, slightly muted colors with small accents of orange and blue. No logos, no brand names, no readable text, no watermark. Aspect ratio 4:3, high resolution. |

## Dirección profesional (paleta navy y cobre)

hero-road.png: generada por el usuario el 2026-12-05 (1536×1024). La about v2 sigue pendiente.

| Archivo | Uso | Prompt |
|---|---|---|
| hero-road.png | Hero, columna derecha (desktop 680×760, móvil 390×460; se recorta, por eso el punto de fuga va centrado) | Photorealistic editorial landscape photograph. A straight, empty two-lane asphalt road starts at the bottom center of the frame and runs to a single vanishing point exactly at the horizontal center of the image; the horizon sits one third from the top. Setting: the Andean high plateau in Peru at early morning, dry golden grassland on both sides, distant blue-grey mountains on the horizon. Low soft sun from the left, long gentle shadows, clear pale sky with a light warm haze. A faint dashed center line. Restrained palette: deep navy and slate blues in the mountains and shadows, warm copper and ochre in the grass and light. Calm and quiet, like a photograph in a private bank's annual report. Eye level from the middle of the road, 35mm lens, sharp throughout, natural color grading, subtle film grain. No cars, no people, no animals, no text, no road signs, no billboards, no logos, no watermark, no power lines. Not HDR, not oversaturated, no dramatic sunset. Aspect ratio 3:2, at least 2400 px wide. |
| about-lima-rider.png (opcional, v2) | About | El mismo prompt de la tabla de arriba, cambiando "small accents of magenta, green and orange in signs and clothing" por "a navy jacket and small warm copper accents in signs". Mientras tanto el mockup baja la saturación por CSS. |

## Recortes (derivados)

`thesis-{mobility,fintech,ai}-cutout.webp`: se generaron el 2026-12-05 desde las fotos de Thesis con `rembg`. Mobility usa `birefnet-general-lite`, porque `isnet-general-use` se comía el perfil de la cara; fintech y ai siguen con `isnet-general-use` (alfa < 170 descartado) hasta que lleguen sus fotos v2. Son 1448×1086 y están alineados píxel a píxel con su foto. Se usan para que el sujeto sobresalga del borde de la tarjeta.

## Thesis v2 (pendientes, a generar por el usuario)

Las de Fintech y Applied AI no contaban su línea: en una solo se ven celulares, sin negocio, y en la otra una persona sin el software. Para que el recorte funcione, el sujeto principal debe quedar en el tercio superior con aire por encima y sin cortarse en el borde de arriba.

| Archivo | Uso | Prompt |
|---|---|---|
| thesis-fintech.png (v2, **en uso** desde 2026-12-05, 1200×896; la original con frutas quedó en git) | Thesis · Fintech infrastructure (4:3) | A small neighborhood grocery store (bodega) in Lima, Peru, in daylight. Behind a wooden counter, the shopkeeper, a middle-aged woman in a navy apron, holds up her phone to show a payment confirmation while a customer on the near side of the counter scans a small QR code stand on the counter with his phone. Shelves full of everyday goods, sacks of rice and a fruit crate behind her make it clear it is a small business. Both people from the waist up, the shopkeeper's head and raised phone in the upper third of the frame with some headroom, the customer seen from behind over the shoulder and slightly out of focus. Warm natural light, muted colors with small accents of copper and green. Photorealistic documentary photograph, 35mm lens. No logos, no brand names, no readable text on packages or screens, no watermark. Aspect ratio 4:3, high resolution. |
| thesis-ai.png (v2, **en uso** desde 2026-12-05, 1200×896; la original de la despachadora quedó en git) | Thesis · Applied AI (4:3) | Inside a parcel sorting warehouse in Mexico City: in the foreground, a hand holds up a tablet whose screen fills the upper half of the frame and shows an abstract operations dashboard, glowing route lines over a dark map, a few simple bar charts and status cards, all illegible. Behind, out of focus, conveyor belts, shelves of boxes and two workers in high-visibility vests. The tablet is the subject, sharp, slightly angled, its top edge near the top of the frame with a little headroom. Cool blue light from the screen against warm warehouse light. Photorealistic documentary photograph, 35mm lens, slightly muted colors with small accents of orange and blue. No logos, no brand names, no readable text, no watermark. Aspect ratio 4:3, high resolution. |

Nota sobre thesis-fintech v2: arriba a la izquierda se ven un letrero de Pepsi y una refrigeradora roja, aunque el prompt pedía "no logos". El encuadre de la tarjeta (desktop y móvil) los deja fuera. Si la foto se usa completa en otro lugar, hay que borrarlos o regenerarla. Su recorte sale de `birefnet-general-lite`.

Nota sobre thesis-ai v2: la tablet es horizontal y ocupa el 48 % del ancho, más que una tarjeta vertical. Por eso la foto se encoge hasta que la tablet entera cabe en la tarjeta. Así no cubre los ~115 px de abajo, que quedan bajo el color sólido; la foto se funde ahí con una máscara de 70 px. El título del panel ("Cpsstbrn Dsshbsrd") es texto falso de la IA, pero es ilegible al tamaño de la tarjeta. El recorte sale de `birefnet-general-lite`.
