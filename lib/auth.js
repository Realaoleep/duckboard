'use strict';

const crypto = require('crypto');

// Session auth with zero dependencies: scrypt-hashed passwords (Node's
// built-in crypto), cookie-based sessions held in a small in-memory map.
const sessions = new Map();

function hashPassword(password, salt) {
  salt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 32).toString('hex');
  return salt + ':' + hash;
}

function verifyPassword(password, stored) {
  const parts = String(stored).split(':');
  if (parts.length !== 2) {
    return false;
  }
  const salt = parts[0];
  const hash = parts[1];
  const candidate = crypto.scryptSync(String(password), salt, 32).toString('hex');
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(candidate, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function makeSession(user) {
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, { user, at: Date.now() });
  return token;
}

function requireSession(req, res, next) {
  const cookie = parseCookies(req);
  const session = cookie['duckboard_session'];
  if (!session || !sessions.has(session)) {
    res.writeHead(401, { 'Content-Type': 'text/plain' });
    res.end('unauthorized');
    return;
  }
  req.session = sessions.get(session);
  next();
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach((pair) => {
    const idx = pair.indexOf('=');
    if (idx > 0) {
      out[pair.slice(0, idx).trim()] = pair.slice(idx + 1).trim();
    }
  });
  return out;
}

module.exports = { hashPassword, verifyPassword, makeSession, requireSession, parseCookies };
