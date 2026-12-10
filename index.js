'use strict';

/** Update an absolute URL's query parameters without changing the input. */
function withQuery(input, changes = {}) {
  const url = new URL(input);

  for (const [key, value] of Object.entries(changes)) {
    if (value === null) {
      url.searchParams.delete(key);
    } else if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }

  return url.href;
}

module.exports = { withQuery };
