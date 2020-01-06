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
