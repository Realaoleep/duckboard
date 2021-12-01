'use strict';

const assert = require('assert');
const { hashPassword, verifyPassword, makeSession } = require('../lib/auth');

module.exports = {
  'password hashes verify': () => {
    const stored = hashPassword('hunter2');
    assert.ok(verifyPassword('hunter2', stored));
  },

  'wrong password rejected': () => {
    const stored = hashPassword('hunter2');
    assert.equal(verifyPassword('wrong', stored), false);
  },

  'sessions are unique': () => {
    assert.notEqual(makeSession('a'), makeSession('a'));
  },
};
