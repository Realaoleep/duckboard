#!/usr/bin/env node
'use strict';

const path = require('path');
const { Duckboard } = require('../lib/server');
const { version } = require('../package.json');

const BANNER = [
  '        __',
  '       /  \\__',
  '      (  oo \\_',
  '       \\__   \\_',
  '          \\   \\_',
  '          /  /  \\',
  '         /  /    \\',
  '        (__)(__)',
  '',
  '  Duckboard v' + version,
  '  zero-dependency dashboards',
].join('\n');

const args = process.argv.slice(2);

function argValue(flag) {
  const idx = args.indexOf(flag);
  return idx >= 0 ? args[idx + 1] : undefined;
}

const port = Number(argValue('--port') || argValue('-p') || 8080);
const configPath = argValue('--config') || 'duckboard.json';
const config = require(path.resolve(configPath));

const app = new Duckboard({ templates: config.templates || {} });
app.get('/', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(app.render('index', config.data || {}));
});

console.log(BANNER);
console.log('  listening on http://localhost:' + port);
app.listen(port);