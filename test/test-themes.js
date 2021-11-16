'use strict';

const assert = require('assert');
const { css, THEMES } = require('../lib/themes');

module.exports = {
  'dark theme has body rules': () => {
    assert.ok(css('dark').indexOf('body') >= 0);
  },

  'unknown theme falls back to light': () => {
    assert.equal(css('neon'), css('light'));
  },
};
