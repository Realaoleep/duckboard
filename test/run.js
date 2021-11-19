'use strict';

// The whole test setup: a plain runner over test/test-*.js files.
// No frameworks, no install - `node test/run.js` (npm test).
const fs = require('fs');
const path = require('path');

let pass = 0;
let fail = 0;

const files = fs
  .readdirSync(__dirname)
  .filter((f) => /^test-.*\.js$/.test(f))
  .sort();

for (const file of files) {
  const tests = require(path.join(__dirname, file));
  for (const name of Object.keys(tests)) {
    const fn = tests[name];
    if (fn.length >= 1) {
      let done = false;
      try {
        fn(() => {
          done = true;
          pass += 1;
          console.log('  ok', file, '-', name);
        });
      } catch (e) {
        if (!done) {
          done = true;
          fail += 1;
          console.error('  FAIL', file, '-', name);
          console.error('       ', e.message);
        }
      }
    } else {
      try {
        fn();
        pass += 1;
        console.log('  ok', file, '-', name);
      } catch (e) {
        fail += 1;
        console.error('  FAIL', file, '-', name);
        console.error('       ', e.message);
      }
    }
  }
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
