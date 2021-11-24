'use strict';

const assert = require('assert');
const { jsonHandler, jsonError } = require('../lib/json');

function fakeRes() {
  const captured = { status: null, headers: {}, body: '' };
  return {
    captured,
    writeHead(status, headers) {
      captured.status = status;
      captured.headers = headers;
    },
    end(body) {
      captured.body = body;
    },
  };
}

module.exports = {
  'jsonHandler serializes the result': () => {
    const handler = jsonHandler((req, params) => ({ ok: true, id: params.id }));
    const res = fakeRes();
    handler({}, res, { id: '7' });
    assert.equal(res.captured.status, 200);
    assert.equal(res.captured.headers['Content-Type'], 'application/json');
    assert.equal(res.captured.body, JSON.stringify({ ok: true, id: '7' }));
  },

  'jsonError sets status and message': () => {
    const res = fakeRes();
    jsonError(res, 404, 'gone');
    assert.equal(res.captured.status, 404);
    assert.equal(JSON.parse(res.captured.body).error, 'gone');
  },
};
