import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

// Both dictionaries are flat `key: "value"` objects at 4-space indent.
// A missing key in one language silently falls back to English at runtime,
// which is how Sinhala pages end up half-translated — catch it in CI instead.
function keysOf(file) {
  const src = readFileSync(new URL(`../src/i18n/${file}`, import.meta.url), 'utf8')
  const keys = new Map()
  for (const match of src.matchAll(/^ {4}(\w+):\s*"((?:[^"\\]|\\.)*)"/gm)) {
    keys.set(match[1], match[2])
  }
  // Multi-line values start on the next line: key: "..." may wrap. The regex
  // above only catches single-line strings; also catch `key:` followed by a
  // string on the same line via a looser pass for keys with empty captures.
  for (const match of src.matchAll(/^ {4}(\w+):/gm)) {
    if (!keys.has(match[1])) keys.set(match[1], '')
  }
  return keys
}

const en = keysOf('en.ts')
const sin = keysOf('sin.ts')

test('en.ts and sin.ts have identical key sets', () => {
  const onlyEn = [...en.keys()].filter((k) => !sin.has(k))
  const onlySin = [...sin.keys()].filter((k) => !en.has(k))
  assert.deepEqual(onlyEn, [], `keys missing from sin.ts: ${onlyEn.join(', ')}`)
  assert.deepEqual(onlySin, [], `keys missing from en.ts: ${onlySin.join(', ')}`)
  assert.ok(en.size > 200, `expected a full dictionary, got ${en.size} keys`)
})

test('no translation value is empty or whitespace', () => {
  for (const [file, dict] of [['en.ts', en], ['sin.ts', sin]]) {
    for (const [key, value] of dict) {
      // Multi-line strings were captured empty by the first pass; verify the
      // source actually has a non-empty literal after the colon.
      if (value === '') {
        const src = readFileSync(new URL(`../src/i18n/${file}`, import.meta.url), 'utf8')
        const block = src.match(new RegExp(`^ {4}${key}:\\s*\\n?\\s*"([^"]*)"`, 'm'))
        assert.ok(block && block[1].trim().length > 0, `${file}:${key} has an empty value`)
      } else {
        assert.ok(value.trim().length > 0, `${file}:${key} has an empty value`)
      }
    }
  }
})
