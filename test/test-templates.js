'use strict';

const assert = require('assert');
const { render, escapeHtml } = require('../lib/templates');

module.exports = {
  'substitutes variables': () => {
    assert.equal(render('hi {{name}}', { name: 'bob' }), 'hi bob');
  },

  'escapes html': () => {
    assert.equal(render('{{x}}', { x: '<b>' }), '&lt;b&gt;');
  },
