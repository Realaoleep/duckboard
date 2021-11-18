# Getting started

1. `npm install`
2. `node bin/duckboard.js --port 8080` - serves the `duckboard.json` config
3. Or drive it from code:

```js
const { Duckboard } = require('duckboard');

const app = new Duckboard();
app.get('/', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>hello</h1>');
});
app.listen(8080);
```

Templates live in `lib/templates.js`, widgets in `lib/widgets.js`, themes in
`lib/themes.js`. See `examples/hello-dashboard/` for a complete app.
