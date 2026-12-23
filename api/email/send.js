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

function safeOrigin(origin, req) {
  if (typeof origin === 'string' && /^https?:\/\/[a-z0-9.-]+(:\d+)?$/i.test(origin.trim())) {
    return origin.trim();
  }
  const host = req.headers && req.headers.host;
  if (host) return `http://${host}`;
  return 'http://localhost:5500';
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

  if (type !== 'verify' && type !== 'reset' && type !== 'contact') {
    res.statusCode = 400;
    return res.end(JSON.stringify({ ok: false, error: 'Invalid email type.' }));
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

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || (req.socket && req.socket.remoteAddress) || 'unknown';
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
      res.statusCode = r.status >= 400 && r.status < 500 ? r.status : 502;
      return res.end(JSON.stringify({
        ok: false,
        error: data.message || 'Could not send email. Please try again.'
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
