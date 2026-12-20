import { catalogHaystack, filterCatalog, searchCatalog } from '../../shared/catalog/catalog-selectors.js'
import { COLLECTIONS } from './sections.js'
import { RESOURCES } from './resources.js'

const filters = [{ key: 'topic' }, { key: 'access' }, { key: 'collection' }]
const searchFields = ['title', 'description', 'provider', 'tags', 'label', 'access', 'topic']

function normalize(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '')
}

export const CATALOG = RESOURCES.map((resource) => {
  const item = { ...resource, ...COLLECTIONS[resource.collection] }
  return { ...item, searchText: normalize(catalogHaystack(item, { fields: searchFields })) }
})

export function selectResources(items, { query = '', saved, ...active } = {}) {
  const visible = saved ? items.filter((item) => saved.includes(item.id)) : items
  return searchCatalog(filterCatalog(visible, active, filters), normalize(query), (item) => item.searchText)
}

export function forSubject(key) {
  return CATALOG.filter((item) => item.subjects.includes(key))
}
