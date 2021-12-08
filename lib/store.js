'use strict';

const fs = require('fs');
const path = require('path');

// JSON file-backed key/value store, good enough for dashboards that
// outlive the process that wrote them.
class Store {
  constructor(file) {
    this.file = file;
    this.data = {};
    if (fs.existsSync(file)) {
      try {
        this.data = JSON.parse(fs.readFileSync(file, 'utf8'));
      } catch (e) {
        this.data = {};
      }
    }
  }

  get(key) {
    return this.data[key];
  }

  set(key, value) {
    this.data[key] = value;
    this.save();
    return value;
  }

  all() {
    return Object.assign({}, this.data);
  }

  save() {
    const dir = path.dirname(this.file);
    if (dir && !fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(this.file, JSON.stringify(this.data, null, 2));
  }
}

module.exports = { Store };
