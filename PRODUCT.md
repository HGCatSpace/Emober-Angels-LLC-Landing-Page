# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS with minimal vanilla JS, no build step, deployed to Netlify (Netlify Forms for the pitch form). Approved in the project plan on 2026-12-05.

## Users

- **Primary: early-stage founders** (pre-seed/seed) looking for a first or early check. They land from a referral, LinkedIn or a search for the brand. Their job: decide in under a minute whether Emober fits their stage, sector and geography, and if so send a pitch.
- **Secondary: Mercury's account reviewer** (and later other banks, lawyers or co-investors) checking that the business is real and matches what was declared: legal name, activity, address, owners.

## Product Purpose

Public face of EMOBER ANGELS LLC, a new U.S. LLC that invests its members' own capital in startups it chooses. The site exists to (1) support the Mercury business account application with a clear, consistent description of the entity, and (2) collect pitches from founders. Success: the reviewer can confirm what the company does in one screen, and qualified founders reach the pitch form.

## Positioning

A small angel vehicle investing **only its own capital**: it does not raise money from outside investors, manage third-party funds or offer securities. Focus (proposal, pending confirmation): pre-seed/seed companies building practical technology for Latin America and its U.S. diaspora, with $25K–$100K checks, co-investing rather than leading.

## Operating Context

- First shown to the person who requested the project (not a company stakeholder) as a Netlify demo; after approval it moves to a real domain and host.
- The Mercury application states legal name, industry and description, physical address (no virtual or mailbox addresses), source of funds and beneficial owners (≥ 25 %). The site must match those declarations.
- Content language: English only.

## Capabilities and Constraints

- One-page site plus Privacy, Terms and 404. The pitch form is the only data capture.
- Must never read as a crowdfunding or investor-capture platform: no investor login, no "invest with us", no minimum-investment language.
- Live at https://emober-angels.lat (Cloudflare Pages) and indexable since 2026-12-05, by the user's decision, even though the team and entity data are still placeholders; replace them before the Mercury application.
- No client data exists. All entity data is invented for this stage and needs no verification (user decision, 2026-12-05): Delaware LLC formed 2026; office at 77 Ember Lane, Suite 300, Miami, FL 33131 (fictional street); domain emober-angels.lat; hello@ / pitch@emober-angels.lat; LinkedIn /company/emober-angels.

## Brand Commitments

- Legal name: **EMOBER ANGELS LLC** (display: "Emober Angels").
- Identity created in Phase 2 (2026-12-05) and approved by the user: the A-road isotype, the "EMOBER ANGELS" serif wordmark and the navy and copper palette. See DESIGN.md and docs/brand/README.md.

## Evidence on Hand

- None yet: no portfolio, no traction figures, no testimonials, no press. Future work must not fabricate any of these.
- **Team:** three business cards with no names ("Coming soon" / "Próximamente") until the team is announced (2026-12-06). The founder's bio and photo were removed from the site; the photo source stays in assets-src/img/. Emober Angels is not owned by MOBI LATAM.

## Product Principles

1. Truth over polish: every claim on the page must survive a bank reviewer's check.
2. Founder-first: speak to the founder deciding whether to pitch, never to prospective investors.
3. Say the numbers: stage, check size, sectors and response time, stated plainly.
4. Short and complete beats long and impressive.

## Accessibility & Inclusion

WCAG 2.1 AA as the floor: contrast, keyboard access, labelled form fields, `prefers-reduced-motion`.
