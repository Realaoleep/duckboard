'use strict';

const assert = require('assert');
const path = require('path');
const os = require('os');
const { Store } = require('../lib/store');

module.exports = {
  'round trips values': () => {
    const file = path.join(os.tmpdir(), 'duckboard-store-' + process.pid + '.json');
    const store = new Store(file);
    store.set('visits', 41);
    const again = new Store(file);
    assert.equal(again.get('visits'), 41);
    require('fs').unlinkSync(file);
  },

  'missing file starts empty': () => {
    const store = new Store(path.join(os.tmpdir(), 'duckboard-missing-' + process.pid + '.json'));
    assert.equal(store.get('x'), undefined);
  },
};
