# Fase 1: Análisis de la landing de Emober Angels LLC

Fecha: 2026-12-05 · Estado: **para revisión**

## 1. Qué tiene que lograr el sitio

1. **Pasar la revisión de Mercury:** el sitio tiene que confirmar lo que se declara en la solicitud: nombre legal, actividad, dirección física y quiénes son los dueños.
2. **Recibir pitches de founders:** es el único CTA de negocio.
3. **No parecer lo que no es:** no es una plataforma que capte dinero de terceros (ver §3). Esto es lo más importante del análisis.

## 2. Referencias revisadas

Revisé cada sitio en Chrome a 1440 px y en móvil a 390 px (los móviles de Precursor y Dozen), y leí con JS el DOM, las meta etiquetas y las fuentes.

| Sitio | Qué es | Secciones (en orden) | CTA principal | Credibilidad | Visual | SEO técnico |
|---|---|---|---|---|---|---|
| arkangeles.com | Crowdfunding de equity, regulado por la CNBV (MX) | Hero → oportunidades → cómo funciona → países → startups financiadas → "levanta capital" → cifras → CTA | "Empezar" / Registrarse | Regulador, cifras (+30M MXN, +80 empresas), disclaimer de riesgo largo | Blanco + azul eléctrico, Poppins/Roboto, popup de video al cargar | `lang="en"` en un sitio en español, **16 H1**, sin OG image ni JSON-LD; lazy en 33/40 imágenes |
| dozeninvestments.com | Crowdfunding de equity, regulado por la CNMV (ES) | Hero → rondas abiertas (cards) → "un equipo, un objetivo" → cifras → co-inversión con VCs → newsletter → footer legal | "Empieza a invertir" | Regulador, 216 rondas, +40M €, logos | Verde petróleo oscuro + blanco, Inter, foto arquitectónica en diagonal | 1 H1, OG y canonical; sin JSON-LD; **0/44 lazy** |
| angelinvestmentnetwork.bo | Marketplace que conecta founders con ángeles | Hero con selector "Quiero… invertir / financiarme" → proyectos → prensa → testimonios → populares → logos | "Empezar" | Testimonios, prensa, logos | Blanco + azul, ilustración de mapa con tarjetas de inversores | H1 duplicado, OG, canonical, 2 JSON-LD; 0/59 lazy |
| startuplinks.world | Plataforma/comunidad VC LatAm | Hero → "built for" (5 audiencias) → proceso en 3 pasos → perks → datos → comunidad → CTA | "Create a profile" | Captura del producto, datos del ecosistema | Oscuro + lila, Montserrat/Raleway, grid de fondo | 1 H1, OG, canonical, JSON-LD; lazy 64/66 ✔ |
| descubre.vc | Medio de noticias y datos VC LatAm | Feed de rondas + rankings | Leer / suscribirse | Volumen de datos | Oscuro, Inter, densidad tipo terminal | 1 H1, canonical, JSON-LD, sin OG; lazy 104/104 ✔ |
| segofinance.com | Crowdfunding/factoring (ES), 15 años | Banner de aniversario → productos (tabs) → startups → historia → red de 65K inversores → reseñas → prensa | "Acceso" | Años, red, reseñas, prensa | Navy + foto de apretón de manos, Montserrat/Poppins | **7 H1**, sin OG ni JSON-LD; 0/30 lazy |
| precursorvc.com *(agregada)* | Fondo pre-seed de San Francisco | Hero con tesis → founders del portafolio → páginas separadas: Philosophy, Portfolio, Team, Contact | "Our Philosophy" | Tesis clara, portafolio, equipo | Crema + vino, Playfair Display + DM Sans, foto de ciudad | 1 H1, OG, canonical, **7 JSON-LD** ✔ |
| kimaventures.com *(agregada)* | Vehículo ángel de un solo inversor (Xavier Niel) | Hero manifiesto → "The Kima deal" (ticket fijo 150k) → ticker de inversiones | (implícito: pitch) | Volumen ("2 startups per week") y ticket explícito | Negro + turquesa, Kanit en mayúsculas | **Sin headings**, sin OG ni JSON-LD |
| weekend.fund *(agregada)* | Fondo de un founder (Ryan Hoover) | Intro personal → productos → portafolio | "reach out" | Persona real + ticket ($250k–500k) | Minimal, Inter/Geist, una columna | Sin H1 semántico, OG sí |
| bizapedia.com | Registro de empresas de EE. UU. | — | — | — | — | **Saltada:** suscripción paga ($199/año) y verificación humana. Lo que buscábamos (cómo se ve públicamente una LLC) se resuelve mostrando en el footer el nombre legal y el estado de constitución. |

### Patrones que se repiten

- **Las 6 referencias que pasaste son plataformas que captan dinero de inversionistas** (crowdfunding, marketplace) o medios. Las agregadas (Precursor, Kima, Weekend) son las que se parecen a Emober: **capital propio y el founder como cliente**.
- Los sitios de capital propio son **cortos**: tesis, ticket explícito, cómo invertimos, quiénes somos y contacto. La credibilidad viene de la tesis clara y de personas identificables, no de cifras infladas.
- En móvil todos usan menú hamburguesa, hero apilado y un solo CTA visible.
- Todos los de LatAm/España ponen un footer legal pesado (aviso legal, privacidad, términos, disclaimer de riesgo).
- SEO: solo 3 de 9 hacen bien lo básico (1 H1, OG, JSON-LD, lazy). Arkangeles, Sego y Kima fallan en headings, que es lo más barato de hacer bien. Es una ventaja fácil para nosotros.

## 3. Qué pide Mercury (leído de su centro de ayuda en Chrome)

- **Datos de la solicitud:** nombre legal, industria y descripción del negocio, **dirección física donde operan** (sirve residencial; **no** PO box, mail drop ni dirección virtual), **origen de los fondos** y operaciones actuales o planeadas en EE. UU.
- **Documentos:** documento de constitución estatal (Articles of Organization / Certificate of Formation), EIN del IRS, e identificación de cada dueño con ≥ 25 % y de al menos una persona con control operativo.
- **No aceptan:** money services businesses (MSB) ni exchanges cripto; adultos, cannabis y apuestas online; trusts. Aceptan fondos, startups y DAOs, pero algunas industrias pasan por revisión adicional.
- **Prueba de operaciones en EE. UU.** (si no hay oficina ni dueño en EE. UU.): sirve un **SAFE firmado** o un **acuerdo de inversión firmado**, que es justo la actividad de Emober.
- Las páginas que leí **no exigen sitio web**; el sitio funciona como evidencia que debe **coincidir** con la descripción, la dirección y los dueños declarados.

Fuentes: [Eligibility and requirements](https://support.mercury.com/hc/en-us/articles/28770467511060-Eligibility), [Company structures Mercury supports](https://support.mercury.com/hc/en-us/articles/53169863094164-Company-structures-Mercury-supports), [Verifying your U.S. business operations](https://support.mercury.com/hc/en-us/articles/53171397356820-Verifying-your-U-S-business-operations).

**Consecuencia para el diseño:** si copiamos el modelo de Arkangeles o Dozen ("invierte con nosotros", registro de inversionistas, montos mínimos), el revisor puede leer a Emober como **plataforma que capta o mueve dinero de terceros**, cerca de MSB o de oferta de valores. El sitio tiene que decir explícitamente: *invertimos solo capital propio; no aceptamos dinero de terceros ni ofrecemos valores*.

## 4. Requisitos

### Obligatorios
| # | Requisito | Por qué / fuente |
|---|---|---|
| O1 | Nombre legal exacto "Emober Angels LLC" y estado de constitución, visibles en el footer | Mercury pide el nombre legal; todas las referencias europeas o reguladas lo muestran |
| O2 | Descripción clara de la actividad: inversión de capital propio en startups early-stage | Mercury pide "industry + description"; Kima y Weekend lo hacen en una frase |
| O3 | Declaración "own capital only, no outside investors, not an offer of securities" | §3; disclaimers de Arkangeles, Dozen y Sego |
| O4 | Tesis: sectores, etapa, ticket y geografía | Precursor, Kima y Weekend (el ticket explícito es lo que más credibilidad da) |
| O5 | Equipo con nombre, rol y bio corta | Mercury verifica los dueños; Precursor, Dozen y Weekend |
| O6 | Contacto real: email del dominio y dirección física (no virtual) | Mercury (dirección física); Dozen y Precursor la muestran |
| O7 | Formulario "Pitch us" para founders | CTA de negocio; Precursor (contact form + tiempo de respuesta) |
| O8 | Privacy Policy y Terms of Use | Todas las referencias; el formulario recolecta datos personales |
| O9 | SEO técnico: 1 H1, headings en orden, title/description, canonical, OG, JSON-LD `Organization`, sitemap, robots, lazy loading | Hallazgos de §2 |
| O10 | Responsive con menú móvil y CTA visible | Patrón en todas |

### Recomendados
| # | Requisito | Nota |
|---|---|---|
| R1 | "How we invest": proceso en 3–4 pasos con tiempos | Startuplinks y Precursor ("2–4 weeks to hear back") |
| R2 | "What we look for": criterios de founder y empresa | Precursor ("people over product") |
| R3 | FAQ corta (ticket, plazos, ¿lideran rondas?, ¿invierten fuera de EE. UU.?) | Suma contenido indexable con schema `FAQPage` |
| R4 | LinkedIn de la empresa y del equipo | Sego y Dozen; ayuda al revisor a validar personas |

### Descartados (y por qué)
| Elemento | Motivo |
|---|---|
| Login, registro o "Invest with us" para inversionistas | Haría parecer a Emober una plataforma de captación (§3) |
| Cifras de tracción (montos invertidos, # de rondas) | Entidad nueva: serían inventadas |
| Portafolio con empresas | Aún no hay inversiones; inventarlas es fabricar registros. Se agrega cuando haya deals reales |
| Testimonios y logos de prensa | Igual: no existen todavía |
| Newsletter, blog | Fuera de alcance; se puede sumar después |
| Popups de video o de bienvenida al cargar | Arkangeles: tapa el hero y empeora el LCP |

## 5. Mapa del sitio (confirmado)

```
/            one-page
  ├─ Header        logo · About · Thesis · How we invest · Team · [Pitch us]
  ├─ Hero          H1 con la tesis en una frase + subtítulo + CTA "Pitch us"
  ├─ About         misión, visión y la declaración "own capital only"
  ├─ Thesis        sectores (3) · etapa · ticket · geografía
  ├─ How we invest proceso en 4 pasos con tiempos + "What we look for"
  ├─ Team          3 personas (ficticias en la demo)
  ├─ FAQ           5–6 preguntas
  ├─ Pitch us      formulario (Netlify Forms)
  └─ Footer        nombre legal, estado, dirección, email, LinkedIn, Privacy, Terms, disclaimer
/privacy     Privacy Policy
/terms       Terms of Use + disclaimer de no-oferta
/404         página de error con regreso al inicio
```

## 6. Contenido propuesto (borrador en inglés, para que lo revises)

Lo escribí yo, inspirado en el tono de Precursor y Weekend Fund; no copié texto de ninguna referencia. Todo lo marcado como **[PROPUESTA]** lo inventé porque tenemos libertad; cámbialo si el encargado tiene otra idea.

- **Mission:** *Back early founders building practical technology for Latin America and its U.S. diaspora, with patient capital and hands-on help.*
- **Vision:** *A region where good companies don't stall for lack of a first check.*
- **One-line positioning (H1 candidato):** *Early checks for founders building what Latin America runs on.*
- **Tesis [PROPUESTA]:**
  - Sectores: Mobility & energy transition · Fintech infrastructure · Applied AI for operations.
  - Etapa: pre-seed y seed.
  - Ticket: **$25K–$100K** por compañía; co-invertimos y no lideramos rondas.
  - Geografía: compañías constituidas en EE. UU. con operación en LatAm (Perú, Bolivia, Colombia, México) o founders latinos en EE. UU.
- **Declaración obligatoria (O3):** *Emober Angels LLC invests only its members' own capital. We do not accept outside investors, manage third-party funds, or offer securities to the public.*
- **Proceso [PROPUESTA]:** 1) Send your pitch (deck + 3 lines) → 2) First call within 2 weeks → 3) Diligence: customers, numbers, references (2–4 weeks) → 4) Decision and SAFE/priced-round docs.
- **Equipo (ficticio, solo demo):**
  | Nombre | Rol | Bio corta |
  |---|---|---|
  | Mateo Ríos Calderón | Managing Member | Former operator in urban mobility; leads sourcing and final decisions. |
  | Lucía Montenegro | Investment Partner | Background in fintech product and credit; runs diligence. |
  | Daniel Ferreyra | Operations & Compliance | Handles legal docs, closings and portfolio reporting. |

## 7. Datos de la entidad (inventados)

Decisión del usuario (2026-12-05): no hay datos del cliente, así que **todos los datos de la entidad se inventan** en esta etapa y no necesitan verificación. Los uso en el diseño y el desarrollo:

| Dato | Valor (ficticio) | Nota |
|---|---|---|
| Nombre legal | EMOBER ANGELS LLC | |
| Constitución | Delaware limited liability company, 2026 | Es lo habitual para vehículos de inversión |
| Oficina | 77 Ember Lane, Suite 300, Miami, FL 33131 | Calle inventada para no apuntar a una dirección real; Miami encaja con el foco LatAm |
| Dominio | emoberangels.com | No resuelve en DNS (posiblemente libre). `emober.com` ya es de otro dueño |
| Email | hello@emoberangels.com · pitch@emoberangels.com | |
| LinkedIn | linkedin.com/company/emober-angels | Placeholder, sin verificar |
| Equipo | Ver §6 | Ficticio |

Si el sitio se llega a usar en una solicitud real, hay que cambiar todos estos datos por los verdaderos y hacer revisar el disclaimer de no-oferta por un abogado. Mientras tanto, la demo queda con `noindex`.
