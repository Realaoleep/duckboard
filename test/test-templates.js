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

  'renders each blocks': () => {
    const out = render('{{#each items}}<li>{{name}}</li>{{/each}}', {
      items: [{ name: 'a' }, { name: 'b' }],
    });
    assert.equal(out, '<li>a</li><li>b</li>');
  },

  'missing values render empty': () => {
    assert.equal(render('{{x}}', {}), '');
  },
};
