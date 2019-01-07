# Auth

`lib/auth.js` provides cookie sessions with scrypt-hashed passwords - both
from Node's built-in crypto, so the zero-dependency promise holds.

```js
const { hashPassword, verifyPassword, requireSession } = require('duckboard/lib/auth');

// on signup
const stored = hashPassword(password);