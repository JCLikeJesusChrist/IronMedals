// Tells the page which Hevy app to connect to. The client ID is public by design.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ clientId: process.env.HEVY_CLIENT_ID || null });
};
