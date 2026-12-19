'use strict';

const assert = require('node:assert/strict');
const { withQuery } = require('./index');

assert.equal(
  withQuery('https://example.com/?page=1#results', { page: 2, draft: false }),
  'https://example.com/?page=2&draft=false#results'
);

assert.equal(
  withQuery('https://example.com/?tag=a&tag=b&keep=1', { tag: null }),
  'https://example.com/?keep=1'
);

assert.equal(
  withQuery('https://example.com/?tag=a&tag=b', { tag: 'c' }),
  'https://example.com/?tag=c'
);

assert.equal(
  withQuery('https://example.com/', { q: 'tea & cake', empty: '', count: 0 }),
  'https://example.com/?q=tea+%26+cake&empty=&count=0'
);

assert.equal(
  withQuery('https://example.com/?page=1', { page: undefined }),
  'https://example.com/?page=1'
);

const original = new URL('https://example.com/?page=1');
assert.equal(withQuery(original, { page: 2 }), 'https://example.com/?page=2');
assert.equal(original.href, 'https://example.com/?page=1');
assert.equal(withQuery('https://example.com/'), 'https://example.com/');
assert.throws(() => withQuery('/relative'), TypeError);
assert.throws(() => withQuery('not a URL'), TypeError);

// Deleting absent keys must not rewrite untouched query encoding.
assert.equal(
  withQuery('https://example.com/?q=green%20tea&literal=~#results', { missing: null }),
  'https://example.com/?q=green%20tea&literal=~#results'
);

assert.equal(
  withQuery('https://example.com/?#results', { missing: null }),
  'https://example.com/?#results'
);

// An existing parameter with an empty value still needs to be deleted.
assert.equal(
  withQuery('https://example.com/?empty=&keep=1', { empty: null }),
  'https://example.com/?keep=1'
);

// Setting unchanged values must not rewrite query encoding.
assert.equal(
  withQuery('https://example.com/?q=green%20tea&literal=~#results', { q: 'green tea' }),
  'https://example.com/?q=green%20tea&literal=~#results'
);

// URLSearchParams converts either kind of unpaired surrogate to U+FFFD.
for (const value of ['\uD800', '\uDC00']) {
  assert.equal(
    withQuery('https://example.com/?q=%EF%BF%BD&literal=~#results', { q: value }),
    'https://example.com/?q=%EF%BF%BD&literal=~#results'
  );

  // Normalization must not prevent duplicate keys from being collapsed.
  assert.equal(
    withQuery('https://example.com/?q=%EF%BF%BD&q=%EF%BF%BD', { q: value }),
    'https://example.com/?q=%EF%BF%BD'
  );

  assert.equal(
    withQuery('https://example.com/?q=old', { q: value }),
    'https://example.com/?q=%EF%BF%BD'
  );
}

// Valid surrogate pairs must remain intact.
assert.equal(
  withQuery('https://example.com/?q=%F0%9F%8D%B5&literal=~', { q: '\uD83C\uDF75' }),
  'https://example.com/?q=%F0%9F%8D%B5&literal=~'
);
