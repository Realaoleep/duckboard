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