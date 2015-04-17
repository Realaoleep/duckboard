#!/usr/bin/env node
'use strict';

const path = require('path');
const { Duckboard } = require('../lib/server');

const args = process.argv.slice(2);

function argValue(flag) {
  const idx = args.indexOf(flag);
  return idx >= 0 ? args[idx + 1] : undefined;
}

const port = Number(argValue('--port') || argValue('-p') || 8080);
const configPath = argValue('--config') || 'duckboard.json';
const config = require(path.resolve(configPath));

const app = new Duckboard({ templates: config.templates || {} });