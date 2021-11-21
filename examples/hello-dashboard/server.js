'use strict';

// Run: node server.js  then open http://localhost:8080
const { Duckboard } = require('../../lib/server');
const { numberCard, table } = require('../../lib/widgets');
const { css } = require('../../lib/themes');

const app = new Duckboard({
  templates: {
    page:
      '<!doctype html><html><head><style>{{css}}</style></head>' +
      '<body><h1>{{name}}</h1>{{cards}}</body></html>',
  },
});

app.get('/', (req, res) => {
  const cards =
    numberCard('Uptime', '12d', { unit: 'days' }) +
    table(['metric', 'value'], [['cpu', '12%'], ['mem', '1.2G']]);
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(
    app.render('page', {
      name: 'duckboard demo',
      cards,
      css: css('light'),
    })
  );
});

app.listen(8080);
