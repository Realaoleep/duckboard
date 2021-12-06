# Templates

The renderer supports two constructs:

- `{{variable}}` - escaped output
- `{{#each list}}...{{/each}}` - loops, the body re-renders per item

```js
const html = app.render('index', {
  title: 'My dashboard',
  widgets: [{ name: 'cpu', value: '12%' }],
});
```

Escaping is automatic - raw HTML output is not possible from templates by
design.
