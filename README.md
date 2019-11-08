# duckboard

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
docs/         guides
examples/     hello-dashboard - a working example
```

## Quick start

```console
$ npm install
$ node bin/duckboard.js --port 8080
```

Or programmatically - see `examples/hello-dashboard/server.js`.

## Zero dependencies

`lib/` imports only `http`, `fs`, `path`, `crypto` and `assert`. `npm test`
runs the plain runner in `test/run.js` - no mocha, no jest.

## License

MIT - see [LICENSE](LICENSE).
