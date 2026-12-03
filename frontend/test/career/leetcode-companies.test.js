import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  TIMEFRAMES,
  buildCsvUrl,
  parseCsvLine,
  normalizeAcceptance,
  parseCompanyCsv,
  extractTopics,
  summarizeProblems,
  filterAndSortProblems,
} from '../../src/features/career/domain/leetcode-companies.js'

describe('Career - Company-wise LeetCode Parser & Filters (leetcode-companies.js)', () => {
  it('exposes the five dataset timeframes and builds properly encoded raw GitHub URLs', () => {
    assert.equal(TIMEFRAMES.length, 5)
    assert.equal(
      buildCsvUrl('Google', '30d'),
      'https://raw.githubusercontent.com/liquidslr/leetcode-company-wise-problems/main/Google/1.%20Thirty%20Days.csv',
    )
    assert.equal(
      buildCsvUrl('Goldman Sachs', 'all'),
      'https://raw.githubusercontent.com/liquidslr/leetcode-company-wise-problems/main/Goldman%20Sachs/5.%20All.csv',
    )
    assert.equal(
      buildCsvUrl("Lowe's", '6m'),
      "https://raw.githubusercontent.com/liquidslr/leetcode-company-wise-problems/main/Lowe's/3.%20Six%20Months.csv",
    )
  })

  it('parses RFC 4180 CSV rows including quoted commas and escaped double quotes', () => {
    const row = 'MEDIUM,"Hello, ""World"" Problem",67.9,0.004955,https://leetcode.com/problems/hello,"Array, Hash Table"'
    const cells = parseCsvLine(row)
    assert.deepEqual(cells, [
      'MEDIUM',
      'Hello, "World" Problem',
      '67.9',
      '0.004955',
      'https://leetcode.com/problems/hello',
      'Array, Hash Table',
    ])
  })

  it('normalizes double-divided and standard acceptance rates accurately', () => {
    assert.equal(normalizeAcceptance('0.0058036178765062'), 58.0)
    assert.equal(normalizeAcceptance('0.007971332'), 79.7)
    assert.equal(normalizeAcceptance('0.583'), 58.3)
    assert.equal(normalizeAcceptance('64.25'), 64.3)
    assert.equal(normalizeAcceptance('0'), 0)
    assert.equal(normalizeAcceptance(''), null)
    assert.equal(normalizeAcceptance('invalid'), null)
  })

  it('parses company CSV payloads and handles empty timeframe files gracefully', () => {
    const emptyCsv = 'Difficulty,Title,Frequency,Acceptance Rate,Link\n'
    assert.deepEqual(parseCompanyCsv(emptyCsv), [])
    assert.deepEqual(parseCompanyCsv(''), [])

    const sampleCsv = [
      'Difficulty,Title,Frequency,Acceptance Rate,Link,Topics',
      'EASY,Two Sum,100.0,0.0058036,https://leetcode.com/problems/two-sum,"Array, Hash Table"',
      'HARD,Trapping Rain Water,65.7,0.0068422,https://leetcode.com/problems/trapping-rain-water,"Array, Two Pointers, Stack"',
      'EASY,Two Sum,95.0,0.0058036,https://leetcode.com/problems/two-sum,"Array"', // duplicate slug ignored
    ].join('\n')

    const parsed = parseCompanyCsv(sampleCsv)
    assert.equal(parsed.length, 2)
    assert.deepEqual(parsed[0], {
      id: 'two-sum',
      title: 'Two Sum',
      difficulty: 'EASY',
      frequency: 100.0,
      acceptance: 58.0,
      link: 'https://leetcode.com/problems/two-sum',
      topics: ['Array', 'Hash Table'],
    })
    assert.equal(parsed[1].difficulty, 'HARD')
    assert.equal(parsed[1].acceptance, 68.4)
  })

  it('extracts sorted topic frequencies and summarizes difficulty + solved counts', () => {
    const problems = [
      { id: 'two-sum', title: 'Two Sum', difficulty: 'EASY', frequency: 100, acceptance: 58, link: '#', topics: ['Array', 'Hash Table'] },
      { id: '3sum', title: '3Sum', difficulty: 'MEDIUM', frequency: 75, acceptance: 40, link: '#', topics: ['Array', 'Two Pointers'] },
      { id: 'trapping-rain-water', title: 'Trapping Rain Water', difficulty: 'HARD', frequency: 65, acceptance: 68, link: '#', topics: ['Array', 'Stack'] },
    ]

    const topics = extractTopics(problems)
    assert.equal(topics[0].topic, 'Array')
    assert.equal(topics[0].count, 3)

    const summary = summarizeProblems(problems, { 'two-sum': true })
    assert.deepEqual(summary, {
      total: 3,
      easy: 1,
      medium: 1,
      hard: 1,
      solved: 1,
    })
  })

  it('filters by search, difficulty, topic, solved status and sorts correctly', () => {
    const problems = [
      { id: 'a', title: 'Two Sum', difficulty: 'EASY', frequency: 100, acceptance: 58, link: '#', topics: ['Array', 'Hash Table'] },
      { id: 'b', title: '3Sum', difficulty: 'MEDIUM', frequency: 80, acceptance: 40, link: '#', topics: ['Array', 'Sorting'] },
      { id: 'c', title: 'Median of Two Sorted Arrays', difficulty: 'HARD', frequency: 60, acceptance: 48, link: '#', topics: ['Binary Search'] },
    ]
    const solvedMap = { a: true }

    const unsolvedMediumOrHard = filterAndSortProblems(problems, {
      status: 'unsolved',
      solvedMap,
      sortBy: 'acceptance',
    })
    assert.deepEqual(unsolvedMediumOrHard.map((p) => p.id), ['c', 'b'])

    const onlyBinary = filterAndSortProblems(problems, { topic: 'Binary Search' })
    assert.deepEqual(onlyBinary.map((p) => p.id), ['c'])

    const searchSum = filterAndSortProblems(problems, { search: 'sum', sortBy: 'title' })
    assert.deepEqual(searchSum.map((p) => p.id), ['b', 'a'])
  })
})
