import assert from 'node:assert/strict'
import { test } from 'node:test'
import { entryUrl, routePath } from '../../src/router/routes.js'

test('direct paths, legacy hashes and trailing slashes open the same tools', () => {
  for (const url of ['#tools', '/tools/', '#/tools', '#/tools/?ref=home']) {
    assert.equal(routePath(url), '/tools')
  }
  const direct = path => entryUrl(new URL('https://example.com' + path))
  assert.equal(direct('/tools/attendance-calculator/'), '/#/tools/attendance-calculator')
  assert.equal(direct('/learn/notes?subject=math'), '/#/learn/notes?subject=math')
  assert.equal(direct('/career/#/tools'), '/#/tools')
  assert.equal(direct('/#explore'), null)
  assert.equal(direct('/api/health'), null)
  assert.equal(direct('/assets/app.js'), null)
})

test('in-page anchors and retired campus bookmarks retain their destinations', () => {
  assert.equal(routePath('#top'), '/')
  assert.equal(routePath('#explore'), '/')
  assert.equal(routePath('#/campus/setup'), '/learn/subjects')
  assert.equal(routePath('#/setup'), '/learn/subjects')
  assert.equal(routePath('#/tools-extra'), '/')
})
