// Reads the signed-in person's most recent body weight from Hevy and returns only that one number.
// Nothing is stored or logged.
function sameOrigin(req) {
  const o = req.headers.origin;
  if (!o) return true;
  try { return new URL(o).host === req.headers.host; } catch (e) { return false; }
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!sameOrigin(req)) return res.status(403).json({ error: 'Request came from the wrong site.' });
  const tok = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!tok) return res.status(401).json({ error: 'Not connected' });

  async function get(page) {
    const url = 'https://api.hevyapp.com/v1/body_measurements?page=' + page + '&pageSize=10';
    let r = await fetch(url, { headers: { authorization: 'Bearer ' + tok, accept: 'application/json' } });
    if (r.status === 401 || r.status === 403) {
      const alt = await fetch(url, { headers: { 'api-key': tok, accept: 'application/json' } });
      if (alt.ok) r = alt;
    }
    if (!r.ok) { const e = new Error('Hevy error'); e.status = r.status; throw e; }
    return r.json();
  }

  try {
    const first = await get(1);
    let items = first.body_measurements || [];
    const n = first.page_count || 1;
    // The API doesn't say which end is newest, so look at both the first and last page.
    if (n > 1) items = items.concat((await get(n)).body_measurements || []);
    const withWeight = items
      .filter((m) => m && m.weight_kg > 0 && m.date)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
    return res.status(200).json(withWeight.length ? { weight_kg: withWeight[0].weight_kg, date: withWeight[0].date } : { weight_kg: null });
  } catch (e) {
    return res.status(e.status === 401 || e.status === 403 ? 403 : 502).json({ error: 'Could not read body measurements.' });
  }
};
