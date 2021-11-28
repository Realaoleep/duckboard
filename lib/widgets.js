'use strict';

const { escapeHtml } = require('./templates');

function numberCard(title, value, opts) {
  opts = opts || {};
  const unit = opts.unit ? ' ' + escapeHtml(opts.unit) : '';
  const color = opts.color || '#2563eb';
  return (
    '<div class="card">' +
    '<div class="card-title">' + escapeHtml(title) + '</div>' +
    '<div class="card-value" style="color:' + color + '">' +
    escapeHtml(value) + unit + '</div>' +
    '</div>'
  );
}

function table(headers, rows) {
  const head = headers
    .map((h) => '<th>' + escapeHtml(h) + '</th>')
    .join('');
  const body = rows
    .map(
      (row) =>
        '<tr>' + row.map((cell) => '<td>' + escapeHtml(cell) + '</td>').join('') + '</tr>'
    )
    .join('');
  return '<table class="widget"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>';
}

module.exports = { numberCard, table };
