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
  withQuery('https://example.com/?q=green%20tea&literal=~#results', {
    q: 'green tea',
    literal: '~',
  }),
  'https://example.com/?q=green%20tea&literal=~#results'
);

// Compare after string conversion, including empty values.
assert.equal(
  withQuery('https://example.com/?count=0&draft=false&empty&literal=~', {
    count: 0,
    draft: false,
    empty: '',
  }),
  'https://example.com/?count=0&draft=false&empty&literal=~'
);

// Matching the first value does not exempt duplicates from collapsing.
assert.equal(
  withQuery('https://example.com/?tag=a&tag=a&keep=1#results', { tag: 'a' }),
  'https://example.com/?tag=a&keep=1#results'
);

// An absent key is different from a key with an empty value.
assert.equal(
  withQuery('https://example.com/', { empty: '' }),
  'https://example.com/?empty='
);

console.log('All tests passed.');
