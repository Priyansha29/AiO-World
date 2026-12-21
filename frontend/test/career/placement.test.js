import assert from 'node:assert/strict'
import { test } from 'node:test'
import { practice, tracks } from '../../src/features/career/domain/placement.js'

test('placement tasks have stable keys, prompts, optional hints and review checks', () => {
  assert.equal(new Set(practice.map(task => task.id)).size, practice.length)
  assert.deepEqual(tracks, ['DSA', 'SQL', 'System design', 'Interview'])
  for (const track of tracks) {
    for (const level of ['Easy', 'Medium']) {
      assert.ok(practice.some(task => task.track === track && task.level === level))
    }
  }
  for (const task of practice) {
    assert.ok(task.prompt && task.hint && task.check && task.title)
    if (['DSA', 'SQL'].includes(task.track)) {
      assert.equal(new URL(task.url).origin, 'https://leetcode.com')
    }
  }
})
