import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CATALOG, forSubject, selectResources } from '../../src/features/resources/catalog.js'
import { COLLECTIONS, TOPICS } from '../../src/features/resources/sections.js'
import { isTemporary, readList, writeList } from '../../src/features/resources/storage.js'
import { SUBJECTS, SUBJECT_BY_KEY, groupForSubject } from '../../src/shared/taxonomy.js'
import { SUBJECT_RECORDS } from '../../src/features/learn/subjects/domain/subjects.js'
import { getBook } from '../../src/features/learn/library/data/books.js'
import { getDemoContent } from '../../src/features/learn/library/data/demo-books.js'

test('directory entries have unique IDs, HTTPS destinations and known metadata', () => {
  for (const key of ['id', 'url']) {
    assert.equal(new Set(CATALOG.map((item) => item[key])).size, CATALOG.length)
  }
  for (const item of CATALOG) {
    const url = new URL(item.url)
    assert.equal(url.protocol, 'https:')
    assert.equal(url.username, '')
    assert.ok(item.title && item.provider && item.description && item.access)
    assert.ok(COLLECTIONS[item.collection] && TOPICS.includes(item.topic))
    for (const subject of item.subjects) assert.ok(SUBJECT_BY_KEY[subject], subject)
  }
})

test('each subject has a group and at least two relevant resources', () => {
  assert.equal(SUBJECT_RECORDS.length, SUBJECTS.length)
  for (const { key } of SUBJECTS) {
    assert.ok(groupForSubject(key), key)
    assert.ok(forSubject(key).length >= 2, key)
  }
  assert.ok(forSubject('computer-networks').some((entry) => entry.id === 'networks'))
})

test('collections have content and filtering preserves the original list', () => {
  const order = CATALOG.map((item) => item.id)
  for (const collection of Object.keys(COLLECTIONS)) {
    const results = selectResources(CATALOG, { collection })
    assert.ok(results.length > 0, collection)
    assert.ok(results.every((entry) => entry.collection === collection))
  }
  assert.deepEqual(CATALOG.map((item) => item.id), order)
})

test('search combines words in any order with topic, access and saved filters', () => {
  const ids = (options) => selectResources(CATALOG, options).map((item) => item.id)
  assert.deepEqual(ids({ query: '  GATE   guwahati ', topic: 'Study & exams', access: 'Free' }), ['gate'])
  assert.deepEqual(ids({ query: 'resume harvard', saved: ['harvard-resume', 'nsp'] }), ['harvard-resume'])
  assert.deepEqual(ids({ query: 'cafe accounting' }), ['accounting'])
  assert.ok(ids({ query: 'c++' }).includes('learncpp'))
  assert.ok(ids({ query: 'financial aid india' }).includes('nsp'))
  assert.deepEqual(ids({ query: 'GATE', topic: 'Research', saved: ['gate'] }), [])
  assert.deepEqual(ids({ saved: [] }), [])
  assert.equal(ids({ query: '  ' }).length, CATALOG.length)
})

test('bookmarks handle blocked, unavailable and malformed storage', () => {
  const values = new Map()
  const key = 'test.bookmarks'
  const valid = (id) => id === 'nsp'
  globalThis.window = { localStorage: {
    getItem: (id) => values.get(id),
    setItem: (id, value) => values.set(id, value),
  } }
  try {
    values.set(key, '{')
    assert.deepEqual(readList(key, valid), [])
    values.set(key, '["nsp", "obsolete", 1]')
    assert.deepEqual(readList(key, valid), ['nsp'])
    const storage = window.localStorage
    window.localStorage = null
    assert.equal(writeList(key, ['nsp']), false)
    assert.ok(isTemporary(key))
    assert.deepEqual(readList(key, valid), ['nsp'])
    window.localStorage = storage
    assert.equal(writeList(key, []), true)
    assert.equal(isTemporary(key), false)
    assert.deepEqual(readList(key, valid), [])
  } finally {
    delete globalThis.window
  }
})

test('the old DSA library link resolves to readable chapters without a storage bucket', () => {
  const guide = getBook('demo-dsa-quick-reference')
  assert.equal(guide.fileType, 'text')
  const { chapters } = getDemoContent(guide.demoContentRef)
  assert.ok(chapters.length >= 4)
  assert.ok(chapters.every((chapter) => chapter.body.length > 0))
})

test('all listed subjects have an original guide, downloadable answers and a playlist or course', async () => {
  const { GUIDES } = await import('../../src/features/learn/subjects/data/guides.js')
  const { studySheet } = await import('../../src/features/learn/subjects/study-sheet.js')
  assert.equal(Object.keys(GUIDES).length, SUBJECTS.length)
  for (const subject of SUBJECTS) {
    const guide = GUIDES[subject.key]
    const resources = forSubject(subject.key)
    assert.ok(resources.some(r => ['courses', 'playlists'].includes(r.collection)), subject.key)
    const sheet = studySheet(subject, resources)
    for (const field of ['concept', 'example', 'question', 'answer']) {
      assert.ok(guide[field].length > 20 && sheet.includes(guide[field]), subject.key + ' ' + field)
    }
    assert.ok(sheet.includes(resources[0].url))
  }
})

test('certificate shelf excludes paid exams and supports search, subject filters and bookmarks', async () => {
  const { resourcesForSection } = await import('../../src/features/resources/catalog.js')
  const items = resourcesForSection('certificates')
  assert.ok(items.length >= 16)
  assert.ok(items.every(entry => entry.access === 'Free certificate'))
  assert.ok(!items.some(entry => ['coursera', 'nptel', 'mslearn'].includes(entry.id)))
  const subset = selectResources(items, { query: 'free certificates', subject: 'python', saved: ['sql', 'python'] })
  assert.deepEqual(subset.map(r => r.id), ['python'])
})

test('video shelf only contains direct playlists with language and subject metadata', async () => {
  const { resourcesForSection, guideForQuery } = await import('../../src/features/resources/catalog.js')
  const videos = resourcesForSection('playlists')
  assert.ok(videos.length >= 41)
  for (const video of videos) {
    assert.match(video.url, /^https:\/\/www\.youtube\.com\/playlist\?list=PL[\w-]+$/)
    assert.ok(video.subjects.length && ['English', 'Hindi'].includes(video.language))
  }
  assert.equal(selectResources(videos, { subject: 'dbms', language: 'Hindi' })[0].id, 'gs-dbms')
  assert.equal(guideForQuery('CN notes').key, 'computer-networks')
  assert.equal(guideForQuery('revision notes for DAA').key, 'dsa')
  assert.equal(guideForQuery('C++ PDF').key, 'cpp')
})
