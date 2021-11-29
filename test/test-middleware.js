'use strict';

const assert = require('assert');
const { compose } = require('../lib/middleware');

module.exports = {
  'runs middleware in order': () => {
    const order = [];
    const chain = compose([
      (req, res, next) => {
        order.push('a');
        next();
      },
      (req, res, next) => {
        order.push('b');
        next();
      },
    ]);
    chain({}, {}, () => order.push('end'));
    assert.deepEqual(order, ['a', 'b', 'end']);
  },

  'stops the chain when no next is called': () => {
    const order = [];
    const chain = compose([
      (req, res, next) => {
        order.push('a');
        next();
      },
      (req, res, next) => {
        order.push('b');
      },
      (req, res, next) => {
        order.push('c');
        next();
      },
    ]);
    chain({}, {}, () => order.push('end'));
    assert.deepEqual(order, ['a', 'b']);
  },
};
