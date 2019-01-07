'use strict';

const crypto = require('crypto');

// Cookie sessions with scrypt-hashed passwords, zero dependencies.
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
  const candidate = crypto.scryptSync(String(password), parts[0], 32).toString('hex');
  return candidate === parts[1];
}

function makeSession(user) {
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, { user, at: Date.now() });
  return token;
}

module.exports = { hashPassword, verifyPassword, makeSession };
