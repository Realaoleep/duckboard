# JSON API mode

Wrap a handler with `jsonHandler` to answer with `application/json`:

```js
const { jsonHandler } = require('duckboard/lib/json');

app.get('/api/widgets/:id', jsonHandler((req, params) => {
  return { id: params.id, value: 42 };
}));
```

Use `jsonError(res, status, message)` for structured failures.
