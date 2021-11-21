'use strict';

// Minimal {{variable}} / {{#each list}} renderer. Zero dependencies.
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function render(template, data) {
  return template
    .replace(/\{\{#each (\w+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (m, key, body) => {
      const list = data[key] || [];
      return list.map((item) => render(body, item)).join('');
    })
    .replace(/\{\{(\w+)\}\}/g, (m, key) => escapeHtml(data[key] === undefined ? '' : data[key]));
}

module.exports = { render, escapeHtml };
