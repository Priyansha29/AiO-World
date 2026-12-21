import { buildCsvUrl, parseCompanyCsv } from '../domain/leetcode-companies'

const CACHE_PREFIX = 'aio:leetcode:csv:v1:'
const SOLVED_KEY = 'aio:leetcode:solved:v1'
const memoryCache = new Map()

function readSessionCache(key) {
  try {
    if (typeof sessionStorage === 'undefined') return null
    const raw = sessionStorage.getItem(CACHE_PREFIX + key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeSessionCache(key, value) {
  try {
    if (typeof sessionStorage === 'undefined') return
    sessionStorage.setItem(CACHE_PREFIX + key, JSON.stringify(value))
  } catch {
    // Ignore storage quota issues gracefully.
  }
}

export async function fetchCompanyProblems(company, timeframeKey, signal) {
  const cacheKey = `${company}::${timeframeKey}`
  if (memoryCache.has(cacheKey)) {
    return memoryCache.get(cacheKey)
  }

  const cached = readSessionCache(cacheKey)
  if (Array.isArray(cached) && cached.length) {
    memoryCache.set(cacheKey, cached)
    return cached
  }

  const url = buildCsvUrl(company, timeframeKey)
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`Could not load problems for ${company} (${response.status}).`)
  }

  const text = await response.text()
  const problems = parseCompanyCsv(text)
  if (!problems.length) throw new Error('No problems returned. Try another time period.')
  memoryCache.set(cacheKey, problems)
  writeSessionCache(cacheKey, problems)
  return problems
}

export function loadSolvedProblems() {
  try {
    if (typeof localStorage === 'undefined') return {}
    const raw = localStorage.getItem(SOLVED_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function saveSolvedProblems(map) {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(SOLVED_KEY, JSON.stringify(map))
  } catch {
    // Ignore storage errors cleanly.
  }
}
