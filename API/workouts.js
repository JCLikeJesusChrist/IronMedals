// Fetches one page of the signed-in person's workouts from Hevy and passes back
// only the fields the medal logic needs. Nothing is stored or logged.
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

  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const url = 'https://api.hevyapp.com/v1/workouts?page=' + page + '&pageSize=10';
  try {
    let r = await fetch(url, { headers: { authorization: 'Bearer ' + tok, accept: 'application/json' } });
    if (r.status === 401 || r.status === 403) {
      const alt = await fetch(url, { headers: { 'api-key': tok, accept: 'application/json' } });
      if (alt.ok) r = alt;
    }
    if (r.status === 401 || r.status === 403) return res.status(401).json({ error: 'Your Hevy connection expired.' });
    if (r.status === 429) return res.status(429).json({ error: 'Hevy is busy. Try again in a minute.' });
    if (!r.ok) return res.status(502).json({ error: 'Hevy returned an error (' + r.status + ').' });
    const d = await r.json();
    const workouts = (d.workouts || []).map((w) => ({
      title: w.title,
      start_time: w.start_time,
      exercises: (w.exercises || []).map((e) => ({
        title: e.title,
        sets: (e.sets || []).map((s) => ({ type: s.type, weight_kg: s.weight_kg, reps: s.reps })),
      })),
    }));
    return res.status(200).json({ page: d.page || page, page_count: d.page_count || 1, workouts });
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach Hevy.' });
  }
};
