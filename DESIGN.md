---
name: Emober Angels
description: A private-bank calm for an angel vehicle that invests only its own capital; the road from pitch to check.
---
<!-- SEED: established with the user before implementation; re-run /impeccable document once there's code to capture the actual tokens and components. -->

# Emober Angels: design system

Source of truth until code exists: the approved mockups in `docs/mockups/` (desktop 1440, mobile 390) and the brand board `docs/mockups/Brand.dc.html`. Values below were set and approved there on 2026-12-05.

## Overview

The page reads like a private bank's annual report written by operators: paper ground, navy ink, one warm copper accent, serif headlines. Its signature is **the road**. The hero shows a real Andean road with the process pinned on it in perspective (Day 0 → week 2 → week 4, and the check at week 6 on the horizon), and the logo is an A drawn as that same road. Depth is faked honestly with shadows and perspective, never with 3D libraries.

Imagery is photographic and documentary (Latin American streets, markets, warehouses), never stock-glossy. A photo carries color only where the content needs it; overlays tint it from the bottom up and leave the top natural.

Motion is slow, eased (`cubic-bezier(.22,1,.36,1)`), and earns its place: things arrive, settle, or turn to face you. Every animation has a static `prefers-reduced-motion` state, and scroll-driven effects sit behind `@supports (animation-timeline: view())`.

**The Road Rule.** Distance means time. Anything placed on the road sits at its week and shrinks with distance, with one formula for position and scale.

## Colors

| Role | Name | Value | Use |
|---|---|---|---|
| Ground | Paper | `#F6F5F1` | Page background, light card halves |
| Ink | Navy | `#13213A` | Text, primary buttons, dark sections (Thesis, footer) |
| Muted ink | Slate | `#55607A` | Body copy on paper |
| Accent | Copper | `#B0613A` | Rules, dots, the logo spark, lines |
| Accent text | Copper deep | `#9A512E` | Copper text on paper (AA) |
| Accent on navy | Copper light | `#D9A27E` | Eyebrows and emphasis on navy |
| Surface | Table | `#ECEAE3` | Alternate sections (Team, Pitch) |
| Hairlines | Stone | `#CFCBC1`, `#E2DFD7` | Borders, dividers |
| Pattern | Navy 2 | `#1E2F52` | Tone-on-tone logo pattern on navy |
| Navy text | Mist | `#C6CBD6`, `#9AA3B8` | Secondary text on navy |

Thesis cards use deep line tints only as a bottom gradient: Mobility `#22473B`, Fintech `#6B3620`, Applied AI `#1E2F66`.

**The One Accent Rule.** Copper is the only warm accent. It marks; it never fills a large area, except one brand panel on the brand page.

**The Guest Palette Rule.** The MOBI brand colors (violet `#7200A6`, red `#E4002B`, turquoise `#00E1BB`, yellow `#FFB400`) appear only inside the About section's browser window, which frames them as someone else's world. Nowhere else.

## Typography

- **Display and headings:** Source Serif 4, weight 500 (600 for card names). Section titles are 60px on desktop and 32px on mobile, centered, with one italic copper word (`ours.`, `inside.`, `read`).
- **Body and UI:** Schibsted Grotesk, 400–600. Body copy is 16–20px with line-height 1.5–1.55.
- **Eyebrows (`.kick`):** Schibsted Grotesk, 12px, 600, `letter-spacing .14em`, uppercase, copper deep.
- **Wordmark:** "EMOBER ANGELS" in Source Serif 4 600, uppercase, `letter-spacing .09em`.
- **Guest type (MOBI block only):** Archivo (`font-stretch 84%`) and Permanent Marker. They stand in for the MOBI brand fonts, whose web licenses are unconfirmed.

**The Italic Word Rule.** Each section headline has at most one italic copper word, and that word carries the claim.

## Layout

- Desktop canvas 1440px, 64px side padding, 12-column grid with 24px gaps. Mobile 390px, 20px side padding, single column.
- Sections breathe: 128–136px vertical padding on desktop, 72px on mobile.
- Hero: copy and an inline pitch form on the left; on the right a 680px photo column with the check card in the sky and the pins on the road. On mobile the photo block (460px) follows the form.
- Thesis is a looping carousel: 3 full cards plus peeking clones on desktop; 1 card plus a peek, an arrow and dots on mobile. Production uses horizontal `scroll-snap`, arrows, keyboard and swipe.

## Elevation & Depth

Depth comes from layered, directional shadows (light from the top left) that read physically:
- **Hero pins:** a tight contact shadow plus an elliptical cast shadow on the asphalt. The check card carries a deep `0 28px 56px -14px` shadow.
- **Team business cards:** lie on the table (`perspective(1300px) rotateX(36deg) rotateZ(-10deg)`) with shadows in the card plane, so they read as cast on the table. On hover or focus they turn to face you with a lifted shadow.
- **Thesis cards:** an inner black shade at the bottom edge (an inset shadow plus a gradient that is gone by 55% of the height).

**The Honest Depth Rule.** Shadows always agree on one light source, and a lifted object always casts a softer, wider shadow than a resting one.

## Shapes

- Controls and small surfaces: 3px corners (buttons, inputs, pins, the check card).
- Cards: 16px (Thesis), 6px (business cards), 12px (the browser window).
- The logo is pure geometry: straight legs, a flat base, and a four-point spark with concave sides.

## Components

- **Map pin (hero):** paper tag, square tip, contact and cast shadows. All three pins are identical and scaled by distance (1, .84, .70) from the pin tip (`transform-origin: 0 0` after `translate(-50%,-100%)`). They rise in staggered; the check pulses as the goal.
- **Thesis card:** a natural-color photo with a bottom tint (the line color at 100% at the foot, gone by 70%), a masked backdrop blur behind the text, and an inner black shade. A cut-out subject breaks the top edge. Hover or focus lifts the card 14px, reduces the blur, and only then reveals "Pitch us". On touch the pill is always visible.
- **Business card (team):** navy and paper split, copper and navy bottom rules, the back card peeking behind. It faces you on hover or focus (desktop) or as it scrolls into the middle of the screen (mobile).
- **Browser window (About/MOBI):** a Safari-style chrome (traffic lights, address pill) that frames the guest brand.
- **Logo:** see `docs/brand/README.md`. The SVGs in `assets-src/brand/` are generated by `iso.py`.

## Do's and Don'ts

- **Do** state numbers plainly (stage, check size, weeks).
- **Do** keep every animation optional (reduced motion) and every hover reachable by focus.
- **Do** show real photos of the team when available.
- **Don't** use AI-generated faces for the team.
- **Don't** let the MOBI palette leak outside its window.
- **Don't** add a second accent color.
- **Don't** use glossy stock imagery or investor-facing language ("invest with us").
- **Don't** publish AI images that contain misspelled text or third-party logos.
