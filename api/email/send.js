/* Serverless / Node API route: POST /api/email/send */
const { checkRateLimit, recordSend, issueToken } = require('../_lib/store');
const { welcomeVerificationEmail, passwordResetEmail } = require('../_lib/templates');

function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.length <= 254;
}

function getAllowedOrigins() {
  const list = ['http://localhost:5500', 'http://127.0.0.1:5500'];
  if (process.env.APP_URL) list.push(process.env.APP_URL.trim().replace(/\/+$/, ''));
  if (process.env.VERCEL_URL) list.push(`https://${process.env.VERCEL_URL.trim()}`);
  if (process.env.ALLOWED_ORIGINS) {
    for (const o of process.env.ALLOWED_ORIGINS.split(',')) {
      const clean = o.trim().replace(/\/+$/, '');
      if (clean) list.push(clean);
    }
  }
  return new Set(list);
}

function safeOrigin(origin, req) {
  const allowed = getAllowedOrigins();
  if (typeof origin === 'string') {
    const clean = origin.trim().replace(/\/+$/, '');
    if (allowed.has(clean)) return clean;
  }
  const host = req.headers && req.headers.host;
  if (host) {
    const httpsHost = `https://${host}`;
    const httpHost = `http://${host}`;
    if (allowed.has(httpsHost)) return httpsHost;
    if (allowed.has(httpHost)) return httpHost;
  }
  return process.env.APP_URL
    ? process.env.APP_URL.trim().replace(/\/+$/, '')
    : (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL.trim()}` : 'http://localhost:5500');
}

function getClientIp(req) {
  const realIp = req.headers['x-real-ip'] || req.headers['x-vercel-forwarded-for'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.split(',')[0].trim();
  }
  if (req.socket && req.socket.remoteAddress) {
    return req.socket.remoteAddress;
  }
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
}

function formatFrom(raw) {
  const fallback = 'StudyHub <onboarding@resend.dev>';
  const val = typeof raw === 'string' ? raw.trim() : '';
  if (!val) return fallback;
  const angle = val.match(/<([^>]+)>/);
  if (angle) return `StudyHub <${angle[1].trim()}>`;
  return `StudyHub <${val}>`;
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    res.statusCode = 500;
    return res.end(JSON.stringify({ ok: false, error: 'Email service is not configured on the server.' }));
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  body = body || {};

  const type = body.type;
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const rawName = typeof body.name === 'string' ? body.name.trim() : '';
  const firstName = rawName ? rawName.split(/\s+/)[0].slice(0, 40) : '';

  if (type !== 'contact') {
    res.statusCode = 410;
    return res.end(JSON.stringify({ ok: false, error: 'Verification and password reset emails are handled directly by Supabase Auth.' }));
  }
  if (!isValidEmail(email)) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ ok: false, error: 'Please enter a valid email address.' }));
  }

  let subjectText = '';
  let messageText = '';
  if (type === 'contact') {
    subjectText = typeof body.subject === 'string' ? body.subject.trim().slice(0, 150) : '';
    messageText = typeof body.message === 'string' ? body.message.trim().slice(0, 5000) : '';
    if (!rawName || !subjectText || !messageText) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ ok: false, error: 'Please fill in your name, email, subject, and message.' }));
    }
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(ip, email, type);
  if (!limit.ok) {
    res.statusCode = limit.status;
    if (limit.retryAfter) res.setHeader('Retry-After', String(limit.retryAfter));
    return res.end(JSON.stringify({ ok: false, error: limit.error, retryAfter: limit.retryAfter }));
  }

  let expiresInMinutes = null;
  let payload;
  if (type === 'contact') {
    const safeName = rawName.slice(0, 120);
    payload = {
      subject: `[StudyHub Contact] ${subjectText}`,
      html: `<div style="font-family:Inter,system-ui,sans-serif;line-height:1.6;color:#14120F">
        <h2 style="margin:0 0 12px">New Contact Message</h2>
        <p style="margin:0 0 6px"><strong>Name:</strong> ${escHtml(safeName)}</p>
        <p style="margin:0 0 6px"><strong>Email:</strong> ${escHtml(email)}</p>
        <p style="margin:0 0 16px"><strong>Subject:</strong> ${escHtml(subjectText)}</p>
        <div style="padding:14px 16px;border-radius:10px;background:#F5F0E8;white-space:pre-wrap">${escHtml(messageText)}</div>
      </div>`,
      text: `New Contact Message\n\nName: ${safeName}\nEmail: ${email}\nSubject: ${subjectText}\n\n${messageText}`
    };
  } else {
    const issued = issueToken(email, type);
    const token = issued.token;
    const otp = issued.otp;
    expiresInMinutes = issued.expiresInMinutes;
    const origin = safeOrigin(body.redirectOrigin, req);

    payload = type === 'verify'
      ? welcomeVerificationEmail({
          firstName,
          verifyUrl: `${origin}/pages/login.html?verify_token=${encodeURIComponent(token)}`,
          expiresHours: 24
        })
      : passwordResetEmail({
          otp,
          resetUrl: `${origin}/pages/reset-password.html?reset_token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`,
          expiresMinutes: expiresInMinutes
        });
  }

  const from = formatFrom(process.env.EMAIL_FROM);
  const to = type === 'contact'
    ? [process.env.ADMIN_EMAIL || 'studyhub@rcffuta.com']
    : [email];

  try {
    const emailReq = {
      from,
      to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text
    };
    if (type === 'contact') emailReq.reply_to = email;

    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailReq)
    });

    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error('Resend API error:', r.status, data.message || 'unknown');
      res.statusCode = r.status >= 400 && r.status < 500 ? r.status : 502;
      return res.end(JSON.stringify({
        ok: false,
        error: 'Could not send email. Please try again.'
      }));
    }

    recordSend(ip, email, type);
    res.statusCode = 200;
    return res.end(JSON.stringify({
      ok: true,
      id: data.id || null,
      cooldown: 60,
      expiresInMinutes
    }));
  } catch (err) {
    res.statusCode = 502;
    return res.end(JSON.stringify({ ok: false, error: 'Could not reach email service. Please try again.' }));
  }
};
