/* Serverless / Node API route: POST /api/email/verify */
const { consumeToken } = require('../_lib/store');

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  body = body || {};

  const result = consumeToken({
    token: body.token,
    email: body.email,
    otp: body.otp,
    type: body.type
  });

  if (!result.ok) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ ok: false, error: result.error }));
  }

  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, email: result.email, type: result.type }));
};
