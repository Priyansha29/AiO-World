const sections = new Set([
  'play', 'fun', 'sidequests', 'career', 'learn', 'tools', 'soundscape',
  'focus', 'elsewhere', 'demo', 'campus', 'setup',
])

// Accept bookmarked paths, early #tools links and current #/tools links.
// Leave ordinary document anchors such as #explore and #top alone.
export function routePath(value) {
  const path = value.split('?')[0].replace(/^#?\/?/, '').replace(/\/+$/, '')
  const section = path.split('/')[0]
  if (!sections.has(section)) return '/'
  if (section === 'campus' || section === 'setup') return '/learn/subjects'
  return '/' + path
}

export function entryUrl({ pathname, search, hash }) {
  if (routePath(pathname) === '/') return null
  // Canonicalise once so subsequent hash navigation and refresh agree.
  if (routePath(hash) !== '/') return '/' + hash
  return '/#' + routePath(pathname) + search
}
