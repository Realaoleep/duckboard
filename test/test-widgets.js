'use strict';

const assert = require('assert');
const { numberCard, table } = require('../lib/widgets');

module.exports = {
  'numberCard renders value': () => {
    const html = numberCard('Uptime', '12d');
    assert.ok(html.indexOf('Uptime') >= 0);
    assert.ok(html.indexOf('12d') >= 0);
  },

  'numberCard escapes the value': () => {
    const html = numberCard('x', '<script>');
    assert.ok(html.indexOf('<script>') === -1);
  },

  'table renders headers and rows': () => {
    const html = table(['a', 'b'], [[1, 2], [3, 4]]);
    assert.ok(html.indexOf('<th>a</th>') >= 0);
    assert.ok(html.indexOf('<td>4</td>') >= 0);
  },
};
