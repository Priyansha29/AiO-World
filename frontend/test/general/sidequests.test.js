import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fitsBreak, weeklyPick, toggleId, pickAnother } from '../../src/features/sidequests/domain/activities.js'

test('short breaks exclude multi-day plans and entries without a duration', () => {
  for (const duration of [undefined, '1 hr episodes', '8 week plan', '30 days', '15 min']) {
    assert.equal(fitsBreak({ duration }, 10), false)
    assert.equal(fitsBreak({ duration }, 0), true)
  }
  assert.ok(fitsBreak({ duration: '10 min read' }, 10))
})

const a = { id: 'a', type: 'challenge', steps: ['Try it'], duration: '5 min' }
const b = { ...a, id: 'b' }
const c = { ...a, id: 'c', duration: '1 week' }

test('weekly challenge is a short activity and rotates on Monday UTC', () => {
  const pick = day => weeklyPick([a, b, c], Date.parse(day))
  assert.equal(pick('2026-12-15'), pick('2026-12-20'))
  assert.notEqual(pick('2026-12-20'), pick('2026-12-21'))
  assert.equal(pick('2026-12-21'), pick('2027-01-04'))
})

test('shuffle prefers unfinished alternatives and handles a single result', () => {
  assert.equal(pickAnother([a, b, c], a, ['b']), c)
  assert.equal(pickAnother([a, b], a, ['b']), b)
  assert.equal(pickAnother([a], a, []), a)
  assert.deepEqual(toggleId(toggleId([], a.id), a.id), [])
})
