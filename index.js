'use strict';

/** Update an absolute URL's query parameters without changing the input. */
function withQuery(input, changes = {}) {
  const url = new URL(input);

  for (const [key, value] of Object.entries(changes)) {
    if (value === null) {
      // Even deleting a missing key would reserialize the query.
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
      }
    } else if (value !== undefined) {
      // Match URLSearchParams' replacement of unpaired UTF-16 surrogates.
      const replacement = new URLSearchParams([['', String(value)]]).get('');
      const existing = url.searchParams.getAll(key);
      // Avoid reserializing unchanged values, but still collapse duplicates.
      if (existing.length !== 1 || existing[0] !== replacement) {
        url.searchParams.set(key, replacement);
      }
    }
  }

  return url.href;
}

module.exports = { withQuery };
