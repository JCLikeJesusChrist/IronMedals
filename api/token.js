// Swaps a Hevy sign-in code (or a refresh token) for access tokens.
// The client secret lives only here, on the server. Nothing is stored or logged.
const TOKEN_URL = 'https://hevy.com/api/token';

function sameOrigin(req) {
  const o = req.headers.origin;
  if (!o) return true;
  try { return new URL(o).host === req.headers.host; } catch (e) { return false; }
}

async function exchange(params) {
  const first = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
    body: new URLSearchParams(params),
  });
  if (first.ok) return first;
  // Some servers want JSON instead of a form. Try that once before giving up.
  const second = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(params),
  });
  return second.ok ? second : first;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Request came from the wrong site.' });

  const id = process.env.HEVY_CLIENT_ID, secret = process.env.HEVY_CLIENT_SECRET;
  if (!id || !secret) return res.status(500).json({ error: 'The site is missing its Hevy app settings.' });

  let b = req.body || {};
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }

  let params;
  if (b.code && b.redirect_uri) {
    try { if (new URL(b.redirect_uri).host !== req.headers.host) throw 0; }
    catch (e) { return res.status(400).json({ error: 'Bad redirect address.' }); }
    params = { grant_type: 'authorization_code', code: b.code, redirect_uri: b.redirect_uri, client_id: id, client_secret: secret };
  } else if (b.refresh_token) {
    params = { grant_type: 'refresh_token', refresh_token: b.refresh_token, client_id: id, client_secret: secret };
  } else {
    return res.status(400).json({ error: 'Missing sign-in code.' });
  }

  try {
    const r = await exchange(params);
    const t = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(r.status === 400 ? 401 : r.status).json({ error: t.error_description || t.error || 'Hevy rejected the sign-in.' });
    return res.status(200).json({ access_token: t.access_token, refresh_token: t.refresh_token, expires_in: t.expires_in || 3600 });
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach Hevy.' });
  }
};
