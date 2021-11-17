'use strict';

// JSON API mode: wrap any handler and it answers with application/json.
function jsonHandler(handler) {
  return (req, res, params) => {
    const result = handler(req, params);
    const body = JSON.stringify(result);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(body);
  };
}

function jsonError(res, status, message) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: message }));
}

module.exports = { jsonHandler, jsonError };
