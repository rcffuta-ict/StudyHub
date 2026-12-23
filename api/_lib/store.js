/* Server-side single-use token / 6-digit OTP store and sliding-window rate limiter.
   Never imported by frontend code. */
const crypto = require('crypto');

const tokens = new Map(); // hash -> { email, type, otpHash, expiresAt, used }
const rateBuckets = new Map(); // key -> [timestamps]
const cooldowns = new Map(); // email:type -> nextAllowedAt

const TOKEN_TTL_MS = {
  verify: 24 * 60 * 60 * 1000, // 24 hours
  reset: 15 * 60 * 1000        // 15 minutes
};
const COOLDOWN_MS = 60 * 1000; // 60 seconds
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX = 5;

function sha256(val) {
  return crypto.createHash('sha256').update(String(val)).digest('hex');
}

function cleanup() {
  const now = Date.now();
  for (const [k, v] of tokens.entries()) {
    if (v.used || v.expiresAt <= now) tokens.delete(k);
  }
  for (const [k, ts] of rateBuckets.entries()) {
    const fresh = ts.filter(t => now - t < RATE_WINDOW_MS);
    if (fresh.length) rateBuckets.set(k, fresh);
    else rateBuckets.delete(k);
  }
  for (const [k, until] of cooldowns.entries()) {
    if (until <= now) cooldowns.delete(k);
  }
}

function checkRateLimit(ip, email, type) {
  cleanup();
  const now = Date.now();
  const normEmail = String(email).trim().toLowerCase();
  const cdKey = `${normEmail}:${type}`;
  const cdUntil = cooldowns.get(cdKey) || 0;
  if (cdUntil > now) {
    return {
      ok: false,
      status: 429,
      retryAfter: Math.ceil((cdUntil - now) / 1000),
      error: `Please wait ${Math.ceil((cdUntil - now) / 1000)}s before requesting another email.`
    };
  }

  for (const key of [`ip:${ip || 'unknown'}`, `em:${normEmail}`]) {
    const list = (rateBuckets.get(key) || []).filter(t => now - t < RATE_WINDOW_MS);
    if (list.length >= RATE_MAX) {
      const retryAfter = Math.ceil((RATE_WINDOW_MS - (now - list[0])) / 1000);
      return {
        ok: false,
        status: 429,
        retryAfter,
        error: 'Too many email requests. Please wait a few minutes and try again.'
      };
    }
  }
  return { ok: true };
}

function recordSend(ip, email, type) {
  const now = Date.now();
  const normEmail = String(email).trim().toLowerCase();
  cooldowns.set(`${normEmail}:${type}`, now + COOLDOWN_MS);
  for (const key of [`ip:${ip || 'unknown'}`, `em:${normEmail}`]) {
    const list = (rateBuckets.get(key) || []).filter(t => now - t < RATE_WINDOW_MS);
    list.push(now);
    rateBuckets.set(key, list);
  }
}

function issueToken(email, type) {
  cleanup();
  const normEmail = String(email).trim().toLowerCase();
  const rawToken = crypto.randomBytes(32).toString('hex');
  const otp = type === 'reset' ? String(crypto.randomInt(100000, 1000000)) : null;
  const ttl = TOKEN_TTL_MS[type] || TOKEN_TTL_MS.reset;
  const expiresAt = Date.now() + ttl;

  // Invalidate any previous unused tokens for the same email + type
  for (const [k, v] of tokens.entries()) {
    if (v.email === normEmail && v.type === type) tokens.delete(k);
  }

  tokens.set(sha256(rawToken), {
    email: normEmail,
    type,
    otpHash: otp ? sha256(`${normEmail}:${otp}`) : null,
    expiresAt,
    used: false
  });

  return { token: rawToken, otp, expiresInMinutes: Math.round(ttl / 60000) };
}

function consumeToken({ token, email, otp, type }) {
  cleanup();
  const now = Date.now();

  if (token) {
    const hash = sha256(String(token).trim());
    const rec = tokens.get(hash);
    if (!rec || rec.used || rec.expiresAt <= now || (type && rec.type !== type)) {
      return { ok: false, error: 'This link has expired or was already used.' };
    }
    rec.used = true;
    tokens.delete(hash);
    return { ok: true, email: rec.email, type: rec.type };
  }

  if (otp && email) {
    const normEmail = String(email).trim().toLowerCase();
    const expected = sha256(`${normEmail}:${String(otp).trim()}`);
    for (const [hash, rec] of tokens.entries()) {
      if (rec.email === normEmail && rec.otpHash === expected && !rec.used && rec.expiresAt > now && (!type || rec.type === type)) {
        rec.used = true;
        tokens.delete(hash);
        return { ok: true, email: rec.email, type: rec.type };
      }
    }
    return { ok: false, error: 'Invalid or expired 6-digit code.' };
  }

  return { ok: false, error: 'Missing verification token or code.' };
}

module.exports = { checkRateLimit, recordSend, issueToken, consumeToken };
