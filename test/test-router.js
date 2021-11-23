'use strict';

const assert = require('assert');
const { Router } = require('../lib/router');

module.exports = {
  'matches exact path': () => {
    const r = new Router();
    r.add('GET', '/health', () => true);
    assert.ok(r.match('GET', '/health'));
    assert.equal(r.match('GET', '/other'), null);
  },

  'extracts params': () => {
    const r = new Router();
    r.add('GET', '/widgets/:id', () => true);
    const m = r.match('GET', '/widgets/42');
    assert.equal(m.params.id, '42');
  },

  'ignores query string': () => {
    const r = new Router();
    r.add('GET', '/health', () => true);
    assert.ok(r.match('GET', '/health?x=1'));
  },

  'respects method': () => {
    const r = new Router();
    r.add('POST', '/save', () => true);
    assert.equal(r.match('GET', '/save'), null);
  },
};
