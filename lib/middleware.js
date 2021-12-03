'use strict';

// Compose an array of (req, res, next) functions into one.
function compose(middleware) {
  return (req, res, next) => {
    let i = 0;
    const run = () => {
      if (i >= middleware.length) {
        if (next) next();
        return;
      }
      const fn = middleware[i++];
      fn(req, res, run);
    };
    run();
  };
}

module.exports = { compose };
