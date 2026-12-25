/* Local StudyHub dev server: serves static files + /api/email/* routes using .env */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 5500);

// Load .env into process.env without overriding existing env vars
const envPath = path.join(ROOT, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2'
};

const apiRoutes = {
  '/api/email/send': require('./api/email/send.js'),
  '/api/email/verify': require('./api/email/verify.js')
};

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size <= 64 * 1024) chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', () => resolve(''));
  });
}

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), payment=(), usb=(), microphone=(self)',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; worker-src 'self' blob: https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://dndkvclsvkdegmnhholt.supabase.co https://*.googleusercontent.com https://i.ytimg.com https://res.cloudinary.com; media-src 'self' blob: https://dndkvclsvkdegmnhholt.supabase.co; connect-src 'self' https://dndkvclsvkdegmnhholt.supabase.co wss://dndkvclsvkdegmnhholt.supabase.co https://res.cloudinary.com https://cdn.jsdelivr.net; frame-src https://www.youtube-nocookie.com https://www.youtube.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
};

const server = http.createServer(async (req, res) => {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    res.setHeader(k, v);
  }
  const urlPath = (req.url || '/').split('?')[0];

  if (apiRoutes[urlPath]) {
    req.body = await readBody(req);
    return apiRoutes[urlPath](req, res);
  }

  let rel = decodeURIComponent(urlPath);
  if (rel === '/') rel = '/index.html';
  const filePath = path.resolve(ROOT, '.' + rel);

  if (!filePath.startsWith(ROOT)) {
    res.statusCode = 403;
    return res.end('Forbidden');
  }

  const serveFile = (target) => {
    const ext = path.extname(target).toLowerCase();
    res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
    fs.createReadStream(target).pipe(res);
  };

  fs.stat(filePath, (err, stat) => {
    if (!err && stat.isFile()) {
      return serveFile(filePath);
    }
    if (!err && stat.isDirectory()) {
      const idx = path.join(filePath, 'index.html');
      return fs.stat(idx, (idxErr, idxStat) => {
        if (!idxErr && idxStat.isFile()) return serveFile(idx);
        res.statusCode = 404;
        return res.end('Not found');
      });
    }
    res.statusCode = 404;
    return res.end('Not found');
  });
});

server.listen(PORT, () => {
  console.log(`StudyHub server listening on http://localhost:${PORT}`);
});
