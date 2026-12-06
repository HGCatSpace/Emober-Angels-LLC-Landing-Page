// Serves the static site (site/) and one endpoint, POST /api/pitch, which mails each pitch to the inbox.
// Only /api/* reaches this code (run_worker_first in wrangler.jsonc); every other request is served straight from the assets.
import { EmailMessage } from 'cloudflare:email';
import { parsePitch, pitchEmail } from './pitch.js';

const FROM = 'pitch@emober-angels.lat'; // must be on the zone that has Email Routing
const TO = 'emoberangelsllc@gmail.com'; // must be a verified Email Routing destination

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/pitch') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });

    // The page sends Accept: application/json; a plain HTML form post (no JS) gets a redirect back instead
    const json = (request.headers.get('Accept') || '').includes('application/json');
    const back = () => {
      const ref = URL.parse(request.headers.get('Referer') || '');
      return new URL(ref && ref.origin === url.origin ? ref.pathname : '/', url);
    };
    const reply = (ok, status) => {
      if (json) return Response.json({ ok }, { status });
      const to = back();
      to.search = `pitch=${ok ? 'sent' : 'error'}`;
      to.hash = 'pitch';
      return Response.redirect(to, 303);
    };

    let form;
    try { form = await request.formData(); } catch { return reply(false, 400); }
    const r = parsePitch(form);
    if (r.spam) return reply(true, 200); // look like success so bots do not retry
    if (r.error) return reply(false, 400);
    try {
      await env.PITCH_MAIL.send(new EmailMessage(FROM, TO, pitchEmail(r.pitch, { from: FROM, to: TO })));
    } catch (e) {
      console.error('pitch mail failed', e);
      return reply(false, 502);
    }
    return reply(true, 200);
  },
};
