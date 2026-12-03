/**
 * Pure domain parser, filter, sort, and summary utilities for
 * company-wise LeetCode CSV datasets (`liquidslr/leetcode-company-wise-problems`).
 */

export const REPO_OWNER = 'liquidslr'
export const REPO_NAME = 'leetcode-company-wise-problems'
export const REPO_BRANCH = 'main'
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`

export const TIMEFRAMES = [
  { key: '30d', label: '30 Days', file: '1. Thirty Days.csv' },
  { key: '3m', label: '3 Months', file: '2. Three Months.csv' },
  { key: '6m', label: '6 Months', file: '3. Six Months.csv' },
  { key: '6m_plus', label: '6+ Months', file: '4. More Than Six Months.csv' },
  { key: 'all', label: 'All Time', file: '5. All.csv' },
]

export const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD']

const DIFFICULTY_RANK = {
  EASY: 1,
  MEDIUM: 2,
  HARD: 3,
}

export function findTimeframe(key) {
  return TIMEFRAMES.find((tf) => tf.key === key) || TIMEFRAMES[4]
}

export function buildCsvUrl(company, timeframeKey = 'all') {
  const tf = findTimeframe(timeframeKey)
  return `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${REPO_BRANCH}/${encodeURIComponent(company)}/${encodeURIComponent(tf.file)}`
}

/**
 * RFC 4180 single-line CSV parser supporting double-quoted fields and escaped quotes.
 */
export function parseCsvLine(line) {
  if (typeof line !== 'string') return []
  const cells = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim())
      current = ''
    } else {
      current += ch
    }
  }
  cells.push(current.trim())
  return cells
}

/**
 * The dataset stores Acceptance Rate divided by 100 twice (e.g. `0.005803` for 58.0%).
 * Normalize both double-divided decimals and standard 0-1 or 0-100 representations into [0, 100].
 */
export function normalizeAcceptance(raw) {
  if (raw === '' || raw === null || raw === undefined) return null
  const num = Number(raw)
  if (!Number.isFinite(num) || num < 0) return null

  let pct = num
  if (num > 0 && num <= 0.02) {
    pct = num * 10000
  } else if (num > 0.02 && num <= 1) {
    pct = num * 100
  }
  return Math.min(100, Math.round(pct * 10) / 10)
}

function slugFromLink(link, fallbackTitle) {
  if (typeof link === 'string') {
    const match = link.match(/leetcode\.com\/problems\/([^/?#]+)/i)
    if (match) return match[1].toLowerCase()
  }
  return String(fallbackTitle || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function normalizeDifficulty(raw) {
  const upper = String(raw || '').trim().toUpperCase()
  return DIFFICULTY_RANK[upper] ? upper : 'MEDIUM'
}

export function parseCompanyCsv(csvText) {
  if (typeof csvText !== 'string' || !csvText.trim()) {
    return []
  }

  const lines = csvText.split(/\r?\n/).filter((line) => line.trim() !== '')
  if (lines.length <= 1) return []

  const header = parseCsvLine(lines[0]).map((col) => col.toLowerCase())
  const colIndex = {
    difficulty: header.indexOf('difficulty'),
    title: header.indexOf('title'),
    frequency: header.indexOf('frequency'),
    acceptance: header.indexOf('acceptance rate'),
    link: header.indexOf('link'),
    topics: header.indexOf('topics'),
  }

  if (colIndex.title === -1 || colIndex.link === -1) {
    return []
  }

  const problems = []
  const seen = new Set()

  for (let i = 1; i < lines.length; i += 1) {
    const cells = parseCsvLine(lines[i])
    const title = cells[colIndex.title] || ''
    const link = cells[colIndex.link] || ''
    if (!title || !link) continue

    const id = slugFromLink(link, title)
    if (seen.has(id)) continue
    seen.add(id)

    const rawFreq = colIndex.frequency >= 0 ? Number(cells[colIndex.frequency]) : 0
    const frequency = Number.isFinite(rawFreq) ? Math.max(0, Math.round(rawFreq * 10) / 10) : 0
    const acceptance = colIndex.acceptance >= 0 ? normalizeAcceptance(cells[colIndex.acceptance]) : null
    const difficulty = colIndex.difficulty >= 0 ? normalizeDifficulty(cells[colIndex.difficulty]) : 'MEDIUM'
    const rawTopics = colIndex.topics >= 0 ? (cells[colIndex.topics] || '') : ''
    const topics = rawTopics
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    problems.push({
      id,
      title,
      difficulty,
      frequency,
      acceptance,
      link,
      topics,
    })
  }

  return problems
}

export function extractTopics(problems) {
  const counts = new Map()
  for (const problem of problems) {
    for (const topic of problem.topics) {
      counts.set(topic, (counts.get(topic) || 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic))
}

export function summarizeProblems(problems, solvedMap = {}) {
  const summary = {
    total: problems.length,
    easy: 0,
    medium: 0,
    hard: 0,
    solved: 0,
  }

  for (const problem of problems) {
    if (problem.difficulty === 'EASY') summary.easy += 1
    else if (problem.difficulty === 'HARD') summary.hard += 1
    else summary.medium += 1

    if (solvedMap[problem.id]) summary.solved += 1
  }

  return summary
}

export function filterAndSortProblems(
  problems,
  {
    search = '',
    difficulty = 'ALL',
    topic = 'ALL',
    status = 'all',
    sortBy = 'frequency',
    solvedMap = {},
  } = {},
) {
  const needle = search.trim().toLowerCase()

  const filtered = problems.filter((problem) => {
    if (difficulty !== 'ALL' && problem.difficulty !== difficulty) return false
    if (topic !== 'ALL' && !problem.topics.includes(topic)) return false

    const isSolved = Boolean(solvedMap[problem.id])
    if (status === 'solved' && !isSolved) return false
    if (status === 'unsolved' && isSolved) return false

    if (needle) {
      const hay = `${problem.title} ${problem.topics.join(' ')}`.toLowerCase()
      if (!hay.includes(needle)) return false
    }
    return true
  })

  const sorted = [...filtered]
  sorted.sort((a, b) => {
    if (sortBy === 'acceptance') {
      return (b.acceptance ?? -1) - (a.acceptance ?? -1) || b.frequency - a.frequency
    }
    if (sortBy === 'difficulty') {
      return (DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty]) || b.frequency - a.frequency
    }
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title)
    }
    return b.frequency - a.frequency || (b.acceptance ?? 0) - (a.acceptance ?? 0)
  })

  return sorted
}
