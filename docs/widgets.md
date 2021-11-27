# Widgets

`lib/widgets.js` ships two plain-HTML builders:

- `numberCard(title, value, opts)` - a labelled stat card
- `table(headers, rows)` - a bordered table

Widgets are strings; compose them however you like:

```js
const { numberCard, table } = require('duckboard/lib/widgets');
const page = numberCard('Uptime', '12d') + table(['a'], [['1']]);
```

Bring your own CSS via `lib/themes.js` (`css('dark')` etc).
