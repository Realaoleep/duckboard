'use strict';

const assert = require('assert');
const { numberCard, table } = require('../lib/widgets');

module.exports = {
  'numberCard renders value': () => {
    const html = numberCard('Uptime', '12d');
    assert.ok(html.indexOf('Uptime') >= 0);
    assert.ok(html.indexOf('12d') >= 0);
  },
