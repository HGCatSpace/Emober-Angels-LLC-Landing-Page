// The pure half of the pitch endpoint: check the form and write the e-mail.
// No Cloudflare APIs here, so `node --test worker/` can run it.

const LIMITS = { name: 120, email: 200, company: 120, deck: 500, sector: 20, stage: 20, summary: 2000, source: 10 };
export const SECTORS = { mobility: 'Mobility & energy', fintech: 'Fintech infrastructure', ai: 'Applied AI', other: 'Other' };
export const STAGES = { 'pre-seed': 'Pre-seed', seed: 'Seed' };

// form: anything with get(name), e.g. FormData or URLSearchParams.
// Returns { pitch } | { error } | { spam: true }.
export function parsePitch(form) {
  if (String(form.get('website') ?? '').trim()) return { spam: true }; // honeypot: hidden from people, filled by bots
  const p = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const v = String(form.get(key) ?? '').trim();
    if (v.length > max) return { error: key };
    p[key] = v;
  }
  if (!/^[^\s@<>",]+@[^\s@<>",]+\.[^\s@<>",]+$/.test(p.email)) return { error: 'email' };
  let deck;
  try { deck = new URL(p.deck); } catch { return { error: 'deck' }; }
  if (deck.protocol !== 'https:' && deck.protocol !== 'http:') return { error: 'deck' };
  if (p.sector && !(p.sector in SECTORS)) return { error: 'sector' };
  if (p.stage && !(p.stage in STAGES)) return { error: 'stage' };
  return { pitch: p };
}

const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
// RFC 2047: anything outside printable ASCII (accents, and any CR/LF a founder typed) is base64-encoded, so it cannot break a header
const header = (s) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${b64(s)}?=`);

// A plain-text RFC 5322 message; Reply-To is the founder, so answering the mail answers them.
export function pitchEmail(p, { from, to, date = new Date(), id = crypto.randomUUID() }) {
  const text = [
    `Name: ${p.name || '-'}`,
    `Email: ${p.email}`,
    `Company: ${p.company || '-'}`,
    `Deck: ${p.deck}`,
    `Sector: ${SECTORS[p.sector] || '-'}`,
    `Stage: ${STAGES[p.stage] || '-'}`,
    `Form: ${p.source === 'hero' ? 'quick form at the top of the page' : 'pitch section'}`,
    '',
    p.summary || '(no summary)',
  ].join('\r\n');
  return [
    `From: Emober Angels website <${from}>`,
    `To: ${to}`,
    `Reply-To: ${p.email}`,
    `Subject: ${header(`New pitch: ${p.company || p.name || p.email}`)}`,
    `Date: ${date.toUTCString()}`,
    `Message-ID: <${id}@${from.split('@')[1]}>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64(text).replace(/.{76}/g, '$&\r\n'),
  ].join('\r\n');
}
