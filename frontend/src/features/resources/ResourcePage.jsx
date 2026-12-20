import { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'
import { CATALOG, selectResources } from './catalog'
import { TOPICS } from './sections'
import ResourceGrid, { BookmarkIcon } from './ResourceGrid'
import { useBookmarks } from './use-bookmarks'
import './resources.css'

const PAGE_SIZE = 12
const shortcuts = {
  dsa: ['#/learn/library/book/demo-dsa-quick-reference', 'Read the DSA guide'],
  'resume-tips': ['#/career/resume', 'Build a resume'],
  'hiring-insights': ['#/career/ats-scanner', 'Compare a job description'],
  interviews: ['#/career/companies', 'Practise coding questions'],
  courses: ['#/learn/subjects', 'Browse subjects'],
  projects: ['#/career/roadmaps', 'Explore roadmaps'],
}

function ResourcePage({ platform, section }) {
  const directory = section.key === 'resources'
  const bookmarks = useBookmarks()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const [access, setAccess] = useState('all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [limit, setLimit] = useState(PAGE_SIZE)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const pool = directory ? CATALOG : CATALOG.filter((item) => item.collection === section.key)
  const options = [...new Set(pool.map((item) => item.access))]
  const results = selectResources(pool, { query, topic, access, saved: savedOnly ? bookmarks.saved : null })
  const savedCount = pool.filter((item) => bookmarks.saved.includes(item.id)).length
  const filtered = query || topic !== 'all' || access !== 'all' || savedOnly
  const [shortcut, action] = shortcuts[section.key] ?? ['#/learn/notes', 'My notes']

  function clearFilters() {
    setQuery('')
    setTopic('all')
    setAccess('all')
    setSavedOnly(false)
    setLimit(PAGE_SIZE)
  }

  return (
    <main className="pf-page res-page" id="top">
      <Navbar />
      <div className="pf-shell">
        <nav className="res-crumbs" aria-label="Resource navigation">
          <a href={`#/${platform.key}`}>← {platform.label}</a>
          {!directory && <a href="#/learn/resources">All resources</a>}
          <a href={shortcut}>{action} →</a>
        </nav>
        <header className="res-hero">
          <div>
            <h1>{section.label}<span>.</span></h1>
            <p>{directory ? 'Find study materials, scholarships and career opportunities. Save your favourites on this device.' : section.desc}</p>
          </div>
          <div className="res-books" aria-hidden="true" />
        </header>
        <section aria-label="Find resources">
          <div className="res-filters">
            <label className="res-search">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5"/>
              </svg>
              <input type="search" aria-label="Search resources" value={query}
                placeholder={directory ? 'Search by topic, provider or exam' : `Search ${section.label.toLowerCase()}`}
                onChange={(event) => { setQuery(event.target.value); setLimit(PAGE_SIZE) }} />
            </label>
            {options.length > 1 && (
              <select aria-label="Filter by access" value={access}
                onChange={(event) => { setAccess(event.target.value); setLimit(PAGE_SIZE) }}>
                <option value="all">All access types</option>
                {options.map((value) => <option key={value}>{value}</option>)}
              </select>
            )}
            <button type="button" className="res-saved" aria-pressed={savedOnly}
              onClick={() => { setSavedOnly(!savedOnly); setLimit(PAGE_SIZE) }}>
              <BookmarkIcon filled={savedOnly} /> Saved <span>{savedCount}</span>
            </button>
          </div>
          {directory && (
            <div className="res-topics" role="group" aria-label="Filter by topic">
              {['all', ...TOPICS].map((value) => (
                <button key={value} type="button" aria-pressed={topic === value}
                  onClick={() => { setTopic(value); setLimit(PAGE_SIZE) }}>
                  {value === 'all' ? 'All' : value}
                </button>
              ))}
            </div>
          )}
        </section>
        <div className="res-count">
          <h2 role="status">{results.length} {savedOnly ? 'saved ' : ''}{results.length === 1 ? 'resource' : 'resources'}</h2>
          {filtered && <button type="button" onClick={clearFilters}>Clear filters</button>}
        </div>
        <ResourceGrid items={results.slice(0, limit)} bookmarks={bookmarks} />
        {!results.length && (
          <div className="pf-empty">
            <p className="pf-empty__title">{savedOnly && !savedCount ? 'No saved resources here yet.' : 'No matching resources.'}</p>
            <p className="pf-empty__body">{savedOnly && !savedCount ? 'Use the bookmark on a resource to keep it on this device.' : 'Try a shorter search or clear your filters.'}</p>
            <button type="button" className="pf-btn" onClick={clearFilters}>Show all {directory ? 'resources' : section.label.toLowerCase()}</button>
          </div>
        )}
        {results.length > limit && (
          <button className="pf-btn res-more" type="button" onClick={() => setLimit(limit + PAGE_SIZE)}>
            Show {Math.min(results.length - limit, PAGE_SIZE)} more
          </button>
        )}
        <p className="res-disclaimer">Links open on provider websites. Check current fees, eligibility and dates there.</p>
      </div>
    </main>
  )
}

export default ResourcePage
