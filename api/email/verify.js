/* Serverless / Node API route: POST /api/email/verify (retired; handled by Supabase Auth) */
module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.statusCode = 410;
  return res.end(JSON.stringify({
    ok: false,
    error: 'Custom token verification has been retired. Use the Supabase Auth link in your email.'
  }));
};
