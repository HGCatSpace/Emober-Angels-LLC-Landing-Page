import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePitch, pitchEmail } from './pitch.js';

const form = (o) => new URLSearchParams(o);
const ok = { name: 'Ana Pérez', email: 'ana@startup.com', company: 'Ruta', deck: 'https://docsend.com/x', sector: 'fintech', stage: 'seed', summary: 'We build rails.\nLine two.' };

test('a complete pitch passes', () => {
  assert.deepEqual(parsePitch(form(ok)).pitch.company, 'Ruta');
});

test('the quick hero form needs only email and deck', () => {
  assert.ok(parsePitch(form({ email: 'a@b.co', deck: 'https://x.co/d', source: 'hero' })).pitch);
});

test('bad input is refused', () => {
  assert.equal(parsePitch(form({ ...ok, email: 'not-an-email' })).error, 'email');
  assert.equal(parsePitch(form({ ...ok, deck: 'javascript:alert(1)' })).error, 'deck');
  assert.equal(parsePitch(form({ ...ok, deck: '' })).error, 'deck');
  assert.equal(parsePitch(form({ ...ok, sector: 'crypto' })).error, 'sector');
  assert.equal(parsePitch(form({ ...ok, summary: 'x'.repeat(2001) })).error, 'summary');
});

test('the honeypot marks bots', () => {
  assert.deepEqual(parsePitch(form({ ...ok, website: 'http://spam' })), { spam: true });
});

test('line breaks cannot inject mail headers', () => {
  const { pitch } = parsePitch(form({ ...ok, company: 'Ruta\r\nBcc: victim@x.com' }));
  const head = pitchEmail(pitch, { from: 'pitch@emober-angels.lat', to: 'inbox@gmail.com', id: 'id' }).split('\r\n\r\n')[0];
  assert.ok(!/^Bcc:/m.test(head));
});

test('the e-mail carries the pitch and replies go to the founder', () => {
  const raw = pitchEmail(parsePitch(form(ok)).pitch, { from: 'pitch@emober-angels.lat', to: 'inbox@gmail.com', date: new Date(0), id: 'abc' });
  const [head, body] = raw.split('\r\n\r\n');
  assert.match(head, /^Reply-To: ana@startup.com$/m);
  assert.match(head, /^Subject: New pitch: Ruta$/m);
  assert.match(head, /^Message-ID: <abc@emober-angels.lat>$/m);
  const text = Buffer.from(body.replace(/\r\n/g, ''), 'base64').toString('utf8');
  assert.match(text, /Name: Ana Pérez/);
  assert.match(text, /Sector: Fintech infrastructure/);
  assert.match(text, /We build rails\.\nLine two\./);
});

test('non-ASCII subjects are encoded', () => {
  const raw = pitchEmail({ ...parsePitch(form(ok)).pitch, company: 'Ñandú' }, { from: 'p@d.lat', to: 't@g.com', id: 'i' });
  assert.match(raw, /^Subject: =\?UTF-8\?B\?/m);
});
