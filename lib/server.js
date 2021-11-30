'use strict';

const http = require('http');
const { Router } = require('./router');
const { render } = require('./templates');
const { compose } = require('./middleware');

class Duckboard {
  constructor(config) {
    this.config = config || {};
    this.router = new Router();
    this.middleware = [];
    this.templates = this.config.templates || {};
  }

  use(fn) {
    this.middleware.push(fn);
    return this;
  }

  route(method, pattern, handler) {
    this.router.add(method, pattern, handler);
    return this;
  }

  get(pattern, handler) {
    return this.route('GET', pattern, handler);
  }

  post(pattern, handler) {
    return this.route('POST', pattern, handler);
  }

  render(name, data) {
    const tpl = this.templates[name];
    if (!tpl) {
      throw new Error(`no template named '${name}'`);
    }
    return render(tpl, data);
  }

  listen(port, cb) {
    const app = this;
    const chain = compose(this.middleware);
    const server = http.createServer((req, res) => {
      chain(req, res, () => {
        const route = app.router.match(req.method, req.url);
        if (!route) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('not found');
          return;
        }
        route.handler(req, res, route.params);
      });
    });
    return server.listen(port, cb);
  }
}

module.exports = { Duckboard };
