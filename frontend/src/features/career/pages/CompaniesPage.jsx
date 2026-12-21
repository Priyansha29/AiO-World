import { useCallback, useEffect, useMemo, useState } from 'react'
import Navbar from '../../../components/Navbar'
import PlatformNav from '../../../components/platform/PlatformNav'
import { ALL_COMPANIES, POPULAR_COMPANIES } from '../data/companies-list'
import {
  REPO_URL,
  TIMEFRAMES,
  extractTopics,
  filterAndSortProblems,
  findTimeframe,
  summarizeProblems,
} from '../domain/leetcode-companies'
import {
  fetchCompanyProblems,
  loadSolvedProblems,
  saveSolvedProblems,
} from '../services/company-problems'
import '../companies.css'

const PAGE_SIZE = 75

function resolveInitialCompany(initialCompany) {
  if (!initialCompany) return 'Google'
  let decoded
  try {
    decoded = decodeURIComponent(initialCompany).toLowerCase()
  } catch {
    return 'Google'
  }
  return ALL_COMPANIES.find((c) => c.toLowerCase() === decoded) || 'Google'
}

export default function CompaniesPage({ initialCompany }) {
  const [company, setCompany] = useState(() => resolveInitialCompany(initialCompany))
  const [companyQuery, setCompanyQuery] = useState('')
  const [timeframe, setTimeframe] = useState('all')

  const [reloadTick, setReloadTick] = useState(0)
  const activeKey = `${company}::${timeframe}::${reloadTick}`
  const [fetchState, setFetchState] = useState({ key: '', problems: [], error: '' })

  const loading = fetchState.key !== activeKey
  const problems = useMemo(() => (loading ? [] : fetchState.problems), [loading, fetchState.problems])
  const error = loading ? '' : fetchState.error

  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('ALL')
  const [topic, setTopic] = useState('ALL')
  const [status, setStatus] = useState('all')
  const [sortBy, setSortBy] = useState('frequency')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const [solvedMap, setSolvedMap] = useState(loadSolvedProblems)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const timeout = setTimeout(() => controller.abort(), 15000)

    fetchCompanyProblems(company, timeframe, controller.signal)
      .then((rows) => {
        if (!active) return
        setFetchState({ key: activeKey, problems: rows, error: '' })
      })
      .catch((err) => {
        if (!active) return
        setFetchState({
          key: activeKey,
          problems: [],
          error: controller.signal.aborted
            ? 'The problem list took too long to load. Try again or choose another company.'
            : err.message || 'Unable to load LeetCode problems right now.',
        })
      })
      .finally(() => clearTimeout(timeout))

    return () => {
      clearTimeout(timeout)
      active = false
      controller.abort()
    }
  }, [company, timeframe, activeKey])

  const displayedCompanies = useMemo(() => {
    const q = companyQuery.trim().toLowerCase()
    if (!q) {
      return POPULAR_COMPANIES.includes(company)
        ? POPULAR_COMPANIES
        : [company, ...POPULAR_COMPANIES]
    }
    return ALL_COMPANIES.filter((name) => name.toLowerCase().includes(q)).slice(0, 60)
  }, [companyQuery, company])

  const topics = useMemo(() => extractTopics(problems), [problems])
  const summary = useMemo(() => summarizeProblems(problems, solvedMap), [problems, solvedMap])

  const filteredProblems = useMemo(
    () =>
      filterAndSortProblems(problems, {
        search,
        difficulty,
        topic,
        status,
        sortBy,
        solvedMap,
      }),
    [problems, search, difficulty, topic, status, sortBy, solvedMap],
  )

  const visibleProblems = useMemo(
    () => filteredProblems.slice(0, visibleCount),
    [filteredProblems, visibleCount],
  )

  const handleSelectCompany = useCallback((nextCompany) => {
    setCompany(nextCompany)
    setTopic('ALL')
    setSearch('')
    setVisibleCount(PAGE_SIZE)
  }, [])

  const handleSelectTimeframe = useCallback((nextTimeframe) => {
    setTimeframe(nextTimeframe)
    setTopic('ALL')
    setVisibleCount(PAGE_SIZE)
  }, [])

  const toggleSolved = useCallback((problemId) => {
    setSolvedMap((prev) => {
      const next = { ...prev }
      if (next[problemId]) delete next[problemId]
      else next[problemId] = true
      saveSolvedProblems(next)
      return next
    })
  }, [])

  const activeTimeframe = findTimeframe(timeframe)
  const solvedPct = summary.total > 0 ? Math.round((summary.solved / summary.total) * 100) : 0

  return (
    <main className="lc-page" id="top">
      <Navbar />

      <div className="lc-shell">
        <header className="lc-hero">
          <p className="lc-hero__eyebrow">Career · Company-Wise DSA</p>
          <h1 className="lc-hero__title">Company-Wise LeetCode Questions</h1>
          <p className="lc-hero__sub">
            Browse real interview frequencies across {ALL_COMPANIES.length} companies, filter by
            timeframe or topic, and track what you have solved locally. Dataset sourced from{' '}
            <a
              className="lc-hero__source"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              liquidslr/leetcode-company-wise-problems
            </a>
            .
          </p>
        </header>

        <PlatformNav />

        {/* Company Directory Picker */}
        <section className="lc-panel" aria-label="Select company">
          <div className="lc-picker-head">
            <h2 className="lc-picker-title">
              {companyQuery.trim()
                ? `Matching Companies (${displayedCompanies.length})`
                : `Popular Companies · Search all ${ALL_COMPANIES.length}`}
            </h2>
            <div className="lc-search-wrap">
              <input
                type="search"
                className="lc-input"
                value={companyQuery}
                onChange={(e) => setCompanyQuery(e.target.value)}
                placeholder={`Search ${ALL_COMPANIES.length} companies (e.g. Google, Flipkart, Stripe)...`}
                aria-label="Search companies"
              />
            </div>
          </div>

          <div className="lc-company-strip" role="list">
            {displayedCompanies.length > 0 ? (
              displayedCompanies.map((name) => (
                <button
                  key={name}
                  type="button"
                  role="listitem"
                  className={`lc-chip${name === company ? ' lc-chip--active' : ''}`}
                  onClick={() => handleSelectCompany(name)}
                  aria-pressed={name === company}
                >
                  {name}
                </button>
              ))
            ) : (
              <span className="lc-stat__label">No company matched “{companyQuery}”.</span>
            )}
          </div>
        </section>

        {/* Active Company Header + Timeframe Switcher */}
        <section className="lc-topbar" aria-label="Company summary and timeframe">
          <div className="lc-company-active">
            <h2 className="lc-company-active__name">{company}</h2>
            <p className="lc-company-active__meta">
              Window: {activeTimeframe.label} · {summary.total} problems
            </p>
          </div>

          <div className="lc-timeframes" role="group" aria-label="Timeframe filter">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf.key}
                type="button"
                className={`lc-chip${tf.key === timeframe ? ' lc-chip--active' : ''}`}
                onClick={() => handleSelectTimeframe(tf.key)}
                aria-pressed={tf.key === timeframe}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </section>

        {/* Stats Cards */}
        <section className="lc-stats" aria-label="Difficulty and progress breakdown">
          <div className="lc-stat">
            <span className="lc-stat__label">Total Questions</span>
            <span className="lc-stat__value">{summary.total}</span>
          </div>
          <div className="lc-stat">
            <span className="lc-stat__label">Easy</span>
            <span className="lc-stat__value lc-stat__value--easy">{summary.easy}</span>
          </div>
          <div className="lc-stat">
            <span className="lc-stat__label">Medium</span>
            <span className="lc-stat__value lc-stat__value--medium">{summary.medium}</span>
          </div>
          <div className="lc-stat">
            <span className="lc-stat__label">Hard</span>
            <span className="lc-stat__value lc-stat__value--hard">{summary.hard}</span>
          </div>
          <div className="lc-stat">
            <span className="lc-stat__label">
              Solved ({summary.solved}/{summary.total})
            </span>
            <span className="lc-stat__value">{solvedPct}%</span>
            <div className="lc-progress-bar" aria-hidden="true">
              <div className="lc-progress-bar__fill" style={{ width: `${solvedPct}%` }} />
            </div>
          </div>
        </section>

        {/* Problem Filter Controls */}
        <section className="lc-filters" aria-label="Filter problems">
          <input
            type="search"
            className="lc-input"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            placeholder="Filter by problem title or topic (e.g. LRU, Dynamic Programming)..."
            aria-label="Filter problems"
          />

          <div className="lc-diff-group" role="group" aria-label="Difficulty filter">
            {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((level) => (
              <button
                key={level}
                type="button"
                className={`lc-chip${difficulty === level ? ' lc-chip--active' : ''}`}
                onClick={() => {
                  setDifficulty(level)
                  setVisibleCount(PAGE_SIZE)
                }}
              >
                {level === 'ALL' ? 'All' : level.charAt(0) + level.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <select
            className="lc-select"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            aria-label="Filter by topic"
          >
            <option value="ALL">All topics ({topics.length})</option>
            {topics.map((item) => (
              <option key={item.topic} value={item.topic}>
                {item.topic} ({item.count})
              </option>
            ))}
          </select>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select
              className="lc-select"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value)
                setVisibleCount(PAGE_SIZE)
              }}
              aria-label="Filter by solved status"
            >
              <option value="all">All status</option>
              <option value="unsolved">Unsolved</option>
              <option value="solved">Solved</option>
            </select>

            <select
              className="lc-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort problems"
            >
              <option value="frequency">Sort: Frequency</option>
              <option value="acceptance">Sort: Acceptance</option>
              <option value="difficulty">Sort: Difficulty</option>
              <option value="title">Sort: Title A–Z</option>
            </select>
          </div>
        </section>

        {/* Problems Table */}
        <section className="lc-table-wrap" aria-label="Problem list">
          <div className="lc-table-head" aria-hidden="true">
            <span>Done</span>
            <span>Problem</span>
            <span>Difficulty</span>
            <span>Frequency</span>
            <span>Accept.</span>
            <span>Topics</span>
          </div>

          {loading ? (
            <div className="lc-state">
              <p>Loading {company} ({activeTimeframe.label}) questions...</p>
            </div>
          ) : error ? (
            <div className="lc-state">
              <p>{error}</p>
              <button
                type="button"
                className="lc-chip lc-chip--active"
                onClick={() => setReloadTick((n) => n + 1)}
              >
                Retry
              </button>
            </div>
          ) : visibleProblems.length === 0 ? (
            <div className="lc-state">
              <p>
                {problems.length === 0
                  ? `No problems logged for ${company} in ${activeTimeframe.label}.`
                  : 'No problems match the current search or filters.'}
              </p>
              <div className="lc-state__actions">
                {problems.length === 0 && timeframe !== 'all' && (
                  <>
                    <button
                      type="button"
                      className="lc-chip lc-chip--active"
                      onClick={() => handleSelectTimeframe('all')}
                    >
                      View All Time
                    </button>
                    {timeframe !== '6m' && (
                      <button
                        type="button"
                        className="lc-chip"
                        onClick={() => handleSelectTimeframe('6m')}
                      >
                        Try 6 Months
                      </button>
                    )}
                  </>
                )}
                {problems.length > 0 && (
                  <button
                    type="button"
                    className="lc-chip lc-chip--active"
                    onClick={() => {
                      setSearch('')
                      setDifficulty('ALL')
                      setTopic('ALL')
                      setStatus('all')
                    }}
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {visibleProblems.map((problem) => {
                const isSolved = Boolean(solvedMap[problem.id])
                const diffLower = problem.difficulty.toLowerCase()
                return (
                  <div
                    key={problem.id}
                    className={`lc-row${isSolved ? ' lc-row--solved' : ''}`}
                  >
                    <button
                      type="button"
                      className={`lc-check${isSolved ? ' lc-check--done' : ''}`}
                      onClick={() => toggleSolved(problem.id)}
                      aria-label={isSolved ? `Mark ${problem.title} unsolved` : `Mark ${problem.title} solved`}
                      aria-pressed={isSolved}
                    >
                      {isSolved ? '✓' : ''}
                    </button>

                    <div>
                      <a
                        className="lc-problem-link"
                        href={problem.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {problem.title}
                        <span aria-hidden="true" style={{ opacity: 0.6, fontSize: '0.8em' }}>
                          ↗
                        </span>
                      </a>
                    </div>

                    <div className="lc-row__meta-cell">
                      <span className={`lc-badge lc-badge--${diffLower}`}>
                        {problem.difficulty}
                      </span>
                    </div>

                    <div className="lc-row__meta-cell lc-freq" title={`Frequency: ${problem.frequency}%`}>
                      <div className="lc-freq__track" aria-hidden="true">
                        <div
                          className="lc-freq__bar"
                          style={{ width: `${Math.min(100, problem.frequency)}%` }}
                        />
                      </div>
                      <span>{problem.frequency.toFixed(0)}%</span>
                    </div>

                    <div className="lc-row__meta-cell lc-acceptance">
                      {problem.acceptance !== null ? `${problem.acceptance.toFixed(1)}%` : '—'}
                    </div>

                    <div className="lc-row__meta-cell lc-topics">
                      {problem.topics.slice(0, 4).map((t) => (
                        <button
                          key={t}
                          type="button"
                          className="lc-topic-btn"
                          onClick={() => {
                            setTopic((current) => (current === t ? 'ALL' : t))
                            setVisibleCount(PAGE_SIZE)
                          }}
                          title={`Filter by ${t}`}
                        >
                          {t}
                        </button>
                      ))}
                      {problem.topics.length > 4 && (
                        <span className="lc-acceptance" style={{ fontSize: '0.72rem' }}>
                          +{problem.topics.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}

              {filteredProblems.length > visibleProblems.length && (
                <div className="lc-load-more">
                  <span>
                    Showing {visibleProblems.length} of {filteredProblems.length} matching
                    questions
                  </span>
                  <button
                    type="button"
                    className="lc-chip lc-chip--active"
                    onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                  >
                    Load {Math.min(PAGE_SIZE, filteredProblems.length - visibleProblems.length)} more
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  )
}
