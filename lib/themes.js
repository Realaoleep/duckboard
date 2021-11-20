'use strict';

const THEMES = {
  light:
    'body { font-family: system-ui, sans-serif; margin: 2rem; color: #111; } ' +
    '.card { display: inline-block; padding: 1rem 1.5rem; margin: .5rem; ' +
    'border: 1px solid #ddd; border-radius: 6px; } ' +
    '.card-title { font-size: .8rem; opacity: .7; } .card-value { font-size: 1.6rem; } ' +
    'table { border-collapse: collapse; } th, td { border: 1px solid #ddd; padding: .4rem .8rem; }',
  dark:
    'body { font-family: system-ui, sans-serif; margin: 2rem; color: #eee; background: #0f172a; } ' +
    '.card { display: inline-block; padding: 1rem 1.5rem; margin: .5rem; ' +
    'border: 1px solid #334155; border-radius: 6px; } ' +
    '.card-title { font-size: .8rem; opacity: .7; } .card-value { font-size: 1.6rem; } ' +
    'table { border-collapse: collapse; } th, td { border: 1px solid #334155; padding: .4rem .8rem; }',
};

function css(name) {
  return THEMES[name] || THEMES.light;
}

module.exports = { css, THEMES };
