'use strict';

const assert = require('assert');
const http = require('http');
const { Duckboard } = require('../lib/server');

module.exports = {
  'serves a route': (done) => {
    const app = new Duckboard();
    app.get('/', (req, res) => {
      res.writeHead(200);
      res.end('ok');
    });
    const server = app.listen(0, () => {
      const port = server.address().port;
      http.get('http://127.0.0.1:' + port + '/', (res) => {
        assert.equal(res.statusCode, 200);
        server.close(done);
      });
    });
  },

  '404 on unknown route': (done) => {
    const app = new Duckboard();
    app.get('/', (req, res) => {
      res.writeHead(200);
      res.end('ok');
    });
    const server = app.listen(0, () => {
      const port = server.address().port;
      http.get('http://127.0.0.1:' + port + '/nope', (res) => {
        assert.equal(res.statusCode, 404);
        server.close(done);
      });
    });
  },

  'renders templates through the app': () => {
    const app = new Duckboard({ templates: { index: 'Hello {{name}}' } });
    assert.equal(app.render('index', { name: 'duck' }), 'Hello duck');
  },
};
