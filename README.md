# MyStack

Update URL query parameters with one small CommonJS helper.

```js
const { withQuery } = require('./index');

withQuery('https://example.com/search?page=1#results', {
  page: 2,
  q: 'green tea',
});
// https://example.com/search?page=2&q=green+tea#results
```

## Behavior

- Accepts an absolute URL string or a `URL` object; returns a string.
- Sets or replaces parameters, collapsing duplicate keys being updated.
- Setting a single existing value to the same stringified value is a no-op and does not reserialize the query.
- Value comparisons use URLSearchParams normalization: unpaired UTF-16 surrogates become U+FFFD.
- Deletes all matching parameters for `null`; skips `undefined`.
- Deleting an absent parameter is a no-op and does not reserialize the query.
- Converts other values to strings. Use strings, numbers, or booleans.
- Preserves fragments and leaves the input unchanged.
- Uses standard URL serialization; invalid or relative URLs throw.

## Tests

Requires Node.js 18 or newer. No dependencies or installation needed.

```sh
node test.js
```

Maintained by Gita Nguyen.
