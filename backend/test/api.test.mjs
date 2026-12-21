import assert from 'node:assert/strict'
import { once } from 'node:events'
import { after, test } from 'node:test'
import app from '../src/app.ts'

const server = app.listen(0, '127.0.0.1')
await once(server, 'listening')
after(() => server.close())

const base = 'http://127.0.0.1:' + server.address().port
const headers = { 'x-aioworld-user': 'sqtestone', 'x-aioworld-college': 'col-sit' }

test('API landing page links to health and unknown endpoints still return JSON 404', async () => {
  const info = await (await fetch(base)).json()
  assert.equal(info.service, 'AiO World API')
  const health = await fetch(base + info.health)
  assert.equal((await health.json()).status, 'ok')
  const missing = await fetch(base + '/api/missing')
  assert.equal(missing.status, 404)
  assert.equal((await missing.json()).error, 'not_found')
})

test('Pune campus selection resolves in the API and private overview', async () => {
  const results = await (await fetch(base + '/api/colleges/search?q=Symbiosis')).json()
  assert.equal(results.colleges[0].id, 'col-sit')
  const res = await fetch(base + '/api/sidequests/overview', { headers })
  assert.match(res.headers.get('Cache-Control'), /no-store/)
  assert.match(res.headers.get('Vary'), /x-aioworld-user/i)
  const overview = await res.json()
  assert.equal(overview.meta.collegeId, 'col-sit')
  assert.ok(overview.forYou.length)
})

test('interest changes are atomic and isolated between anonymous visitors', async () => {
  const path = base + '/api/sidequests/interests'
  const add = (interestIds) => fetch(path, {
    method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ interestIds }),
  })
  const selected = async (h = headers) => {
    const result = await (await fetch(path + '/selected', { headers: h })).json()
    return result.interests.map(i => i.id)
  }
  assert.equal((await add(['int-running', 'int-unknown'])).status, 404)
  assert.deepEqual(await selected(), [])
  assert.equal((await add(['int-running'])).status, 200)
  assert.deepEqual(await selected(), ['int-running'])
  assert.deepEqual(await selected({ 'x-aioworld-user': 'sqtesttwo' }), [])
  assert.equal((await fetch(path + '/int-running', { method: 'DELETE', headers })).status, 200)
  assert.deepEqual(await selected(), [])
})

test('solo catalogue covers every interest without social data or a visitor ID', async () => {
  const response = await fetch(base + '/api/sidequests/activities')
  assert.equal(response.status, 200)
  const data = await response.json()
  assert.deepEqual(Object.keys(data).sort(), ['interests', 'items'])
  assert.equal(new Set(data.items.map(item => item.id)).size, data.items.length)
  assert.deepEqual(new Set(data.items.map(item => item.interestSlug)), new Set(data.interests.map(i => i.slug)))
  assert.ok(data.items.every(i => i.type !== 'event_reference' && !i.tags.includes('multiplayer')))
  assert.ok(data.items.some(i => i.type === 'challenge' && i.steps?.length))
})
