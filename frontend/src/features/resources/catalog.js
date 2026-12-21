import { catalogHaystack, filterCatalog, searchCatalog } from '../../shared/catalog/catalog-selectors.js'
import { SUBJECTS } from '../../shared/taxonomy.js'
import { abbreviations } from '../learn/subjects/domain/subjects.js'
import { COLLECTIONS } from './sections.js'
import { PLAYLISTS } from './playlists.js'
import { SUPPLEMENTS } from './supplements.js'
import { RESOURCES } from './resources.js'

const filters = [{ key: 'subject', valueField: 'subjects' }, { key: 'language' }, { key: 'topic' }, { key: 'access' }, { key: 'collection' }]
const searchFields = ['title', 'description', 'provider', 'tags', 'label', 'access', 'topic', 'language']

function normalize(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '')
}

// Recognise common student queries such as 'CN notes' or 'DBMS revision'.
export function guideForQuery(query) {
  const name = query.toLowerCase().replace(/\b(?:lecture|revision|study|class|notes?|pdf|for)\b/g, ' ').trim().replace(/\s+/g, ' ')
  return SUBJECTS.find(({ key, label }) =>
    [key, label, ...(abbreviations[key] ?? [])].some(term => term.toLowerCase() === name))
}

const entries = [
  ...RESOURCES.slice(0, 6), ...PLAYLISTS.slice(0, 3), ...SUPPLEMENTS.slice(0, 3),
  ...RESOURCES.slice(6), ...PLAYLISTS.slice(3), ...SUPPLEMENTS.slice(3),
]

export const CATALOG = entries.map((resource) => {
  const item = { ...resource, ...COLLECTIONS[resource.collection] }
  const aliases = item.subjects.flatMap(key => abbreviations[key] ?? [])
  const terms = catalogHaystack({ ...item, aliases }, { fields: [...searchFields, 'aliases'] })
  return { ...item, searchText: normalize(terms) }
})

export function selectResources(items, { query = '', saved, ...active } = {}) {
  const visible = saved ? items.filter((item) => saved.includes(item.id)) : items
  const filtered = filterCatalog(visible, active, filters)
  const terms = normalize(query).replace(/\bcertificates\b/gi, 'certificate').replace(/\bplaylists\b/gi, 'playlist')
  return searchCatalog(filtered, terms, (item) => item.searchText)
}

export function resourcesForSection(section) {
  if (section === 'resources') return CATALOG
  if (section === 'certificates') return CATALOG.filter(item => item.access === 'Free certificate')
  return CATALOG.filter(item => item.collection === section)
}

export function forSubject(key) {
  const rank = item => item.collection === 'playlists' ? 0 : item.access === 'Free certificate' ? 1 : 2
  return CATALOG.filter(item => item.subjects.includes(key)).sort((a, b) => rank(a) - rank(b))
}
