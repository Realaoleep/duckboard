# duckboard

![ci-node](https://github.com/Realaoleep/duckboard/actions/workflows/ci-node.yml/badge.svg)
![license](https://img.shields.io/badge/license-MIT-blue.svg)
![node](https://img.shields.io/badge/node-12%2B-green.svg)
![deps](https://img.shields.io/badge/dependencies-0-brightgreen.svg)

**Minimal server-rendered dashboard framework with zero dependencies.**
HTTP server, templates, widgets, themes, middleware, auth and a JSON API
mode - all built on Node's standard library.

## Why this exists

Dashboards always started as one route and grew into a framework. duckboard
stays small on purpose: every feature is a plain function, there are no
magic globals, and the whole thing reads like a recipe, not an abstraction.

## Layout

```
lib/          server, router, templates, widgets, themes, middleware, auth, json
bin/          the duckboard CLI
test/         the test runner (plain node, no frameworks)
docs/         guides (getting started, templates, widgets, auth, api)
examples/     hello-dashboard - a working example
```

## Quick start

```console
$ npm install
$ node bin/duckboard.js --port 8080
```

Or programmatically:

```js
const { Duckboard } = require("duckboard");

const app = new Duckboard({
  templates: { index: "<h1>Hello {{name}}</h1>" },
});
app.get("/", (req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(app.render("index", { name: "duckboard" }));
});
app.listen(8080);
```

## Zero dependencies

`lib/` imports only `http`, `fs`, `path`, `crypto` and `assert`. `npm test`
runs the plain runner in `test/run.js` - no mocha, no jest, no install
step beyond the package itself.

## License

MIT - see [LICENSE](LICENSE).
