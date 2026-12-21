import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'
import { SUBJECTS } from '../../shared/taxonomy'
import { guideForQuery, resourcesForSection, selectResources } from './catalog'
import { TOPICS } from './sections'
import ResourceGrid, { BookmarkIcon } from './ResourceGrid'
import { useBookmarks } from './use-bookmarks'
import './resources.css'

const StudyBreak = lazy(() => import('./StudyBreak'))

const PAGE_SIZE = 12
const subjects = [...SUBJECTS].sort((a, b) => a.label.localeCompare(b.label))
const shortcuts = {
  dsa: ['#/learn/library/book/demo-dsa-quick-reference', 'Read the DSA guide'],
  'resume-tips': ['#/career/resume', 'Build a resume'],
  'hiring-insights': ['#/career/ats-scanner', 'Compare a job description'],
  interviews: ['#/career/placement-prep', 'Try placement questions'],
  certificates: ['#/learn/certifications', 'Other credentials'],
  certifications: ['#/learn/certificates', 'Free certificates'],
  playlists: ['#/learn/subjects', 'Subject notes'],
  courses: ['#/learn/subjects', 'Browse subjects'],
  projects: ['#/career/roadmaps', 'Explore roadmaps'],
}

function ResourcePage({ platform, section }) {
  const directory = section.key === 'resources'
  const bookmarks = useBookmarks()
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('all')
  const [language, setLanguage] = useState('all')
  const [topic, setTopic] = useState('all')
  const [access, setAccess] = useState('all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [limit, setLimit] = useState(PAGE_SIZE)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const pool = resourcesForSection(section.key)
  const available = new Set(pool.flatMap(item => item.subjects))
  const relevant = subjects.filter(item => available.has(item.key))
  const playlists = section.key === 'playlists' || topic === 'YouTube'
  const options = [...new Set(pool.map((item) => item.access))]
  const results = selectResources(pool, { query, topic, subject, language, access, saved: savedOnly ? bookmarks.saved : null })
  const savedCount = pool.filter((item) => bookmarks.saved.includes(item.id)).length
  const code = query.trim().toLowerCase()
  const secret = directory && (code === 'chai' || code === '42')
  const guide = subject === 'all'
    ? directory && !savedOnly && guideForQuery(query)
    : subjects.find(item => item.key === subject)
  const filtered = query || subject !== 'all' || language !== 'all' || topic !== 'all' || access !== 'all' || savedOnly
  const [shortcut, action] = shortcuts[section.key] ?? ['#/learn/notes', 'My notes']

  function clearFilters() {
    setQuery('')
    setTopic('all')
    setSubject('all')
    setLanguage('all')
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
            <p>{directory ? 'Choose a subject, find a lesson or save a resource for later. Bookmarks stay on this device.' : section.desc}</p>
          </div>
          <div className="res-books" aria-hidden="true" />
        </header>
        {directory && (
          <nav className="res-jumps" aria-label="Study shortcuts">
            <a href="#/learn/subjects">Revision notes →</a>
            <a href="#/learn/playlists">YouTube playlists →</a>
            <a href="#/learn/certificates">Free certificates →</a>
          </nav>
        )}
        {section.key === 'certificates' && (
          <div className="res-terms">
            <strong>How to earn a certificate</strong>
            <p>Complete the required work with a free account. For Harvard courses, choose the free CS50 certificate. The verified edX version costs extra. Full Stack Open offers a certificate after the required exercises. University credit is separate.</p>
          </div>
        )}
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
            {relevant.length > 1 && (
              <select aria-label="Filter by subject" value={subject}
                onChange={event => { setSubject(event.target.value); setLimit(PAGE_SIZE) }}>
                <option value="all">All subjects</option>
                {relevant.map(item => <option key={item.key} value={item.key}>{item.label}</option>)}
              </select>
            )}
            {playlists && (
              <select aria-label="Filter by language" value={language}
                onChange={event => { setLanguage(event.target.value); setLimit(PAGE_SIZE) }}>
                <option value="all">All languages</option>
                <option>English</option>
                <option>Hindi</option>
              </select>
            )}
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
                  onClick={() => { setTopic(value); setLanguage('all'); setLimit(PAGE_SIZE) }}>
                  {value === 'all' ? 'All' : value}
                </button>
              ))}
            </div>
          )}
        </section>
        {guide && (
          <a className="res-guide-link" href={'#/learn/subjects/' + guide.key}>
            Open {guide.label} notes and self-check →
          </a>
        )}
        {secret && (
          <Suspense fallback={<p role="status">Opening surprise…</p>}>
            <StudyBreak code={code} />
          </Suspense>
        )}
        <div className="res-count">
          <h2 role="status">{secret && !results.length ? 'Secret unlocked' : (
            <>{results.length} {savedOnly ? 'saved ' : ''}{results.length === 1 ? 'resource' : 'resources'}</>
          )}</h2>
          {filtered && <button type="button" onClick={clearFilters}>Clear filters</button>}
        </div>
        <ResourceGrid items={results.slice(0, limit)} bookmarks={bookmarks} />
        {!secret && !guide && !results.length && (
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
