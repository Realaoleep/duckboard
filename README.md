# duckboard

Minimal dashboard framework for Node. Server, router and templates - no
dependencies beyond the standard library.

```js
const { Duckboard } = require('./lib/server');
const app = new Duckboard();
app.get('/', (req, res) => {
  res.writeHead(200);
  res.end('hello');
});
app.listen(8080);
```
