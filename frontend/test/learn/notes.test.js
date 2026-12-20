import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isNote, matchingNotes, saveNote, toMarkdown } from '../../src/features/learn/notes/notes.js'

const first = { id: '', title: '  Queues  ', body: 'First in, first out', subject: 'dsa' }

test('notes are editable without overwriting other entries', () => {
  const initial = saveNote([], first)
  const notes = saveNote(initial, { ...first, title: 'New idea' })
  assert.notEqual(notes[0].id, notes[1].id)
  assert.equal(notes[1].title, 'Queues')
  const edited = saveNote(notes, { ...notes[1], body: 'Try an example' })
  assert.equal(edited.length, 2)
  assert.equal(edited[0].body, 'Try an example')
  assert.equal(edited[1], notes[0])
  assert.equal(initial[0].body, first.body)
})

test('rejects corrupt records and empty drafts', () => {
  assert.ok(!isNote(null))
  assert.ok(!isNote({ ...first, subject: 3 }))
  assert.deepEqual(saveNote([], { ...first, title: ' ' }), [])
  assert.deepEqual(saveNote([], { ...first, body: ' ' }), [])
})

test('search matches title, content and subject name, export preserves line breaks', () => {
  const notes = saveNote([], { ...first, body: 'First in, first out\nA → B' })
  for (const query of [' QUEUES', 'first OUT', 'algorithms']) assert.deepEqual(matchingNotes(notes, query), notes)
  assert.deepEqual(matchingNotes(notes, 'chemistry'), [])
  assert.equal(toMarkdown(notes), '# Queues\n\nSubject: Data Structures & Algorithms\n\nFirst in, first out\nA → B\n')
})
