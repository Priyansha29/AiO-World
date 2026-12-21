import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from '../../../components/Navbar'
import useLocalList from '../../resources/use-local-list'
import { fitsBreak, weeklyPick, toggleId, pickAnother } from '../domain/activities'
import Section from '../components/Section'
import SidequestsHero from '../components/SidequestsHero'
import InterestSelector from '../components/InterestSelector'
import ContentCard from '../components/ContentCard'
import SidequestsClosing from '../components/SidequestsClosing'
import '../sidequests.css'

function jumpTo(id) {
  const section = document.getElementById(id)
  section.focus({ preventScroll: true })
  section.scrollIntoView({ block: 'start' })
}

function Activities({ items, interests }) {
  const known = id => items.some(item => item.id === id)
  const [saved, setSaved, tempSaved] = useLocalList('aioworld.sidequests.saved', known)
  const [done, setDone, tempDone] = useLocalList('aioworld.sidequests.done', known)
  const [picks, setPicks, tempPicks] = useLocalList('aioworld.sidequests.interests', id => interests.some(i => i.id === id))
  const [weekly] = useState(() => weeklyPick(items))
  const [spotlight, setSpotlight] = useState(weekly)
  const [minutes, setMinutes] = useState(0)
  const [view, setView] = useState('All')
  const [limit, setLimit] = useState(6)
  const bySlug = new Map(interests.map(i => [i.slug, i]))
  const match = item => picks.includes(bySlug.get(item.interestSlug)?.id)
  const views = {
    All: items,
    'My interests': items.filter(match),
    Saved: items.filter(item => saved.includes(item.id)),
    Completed: items.filter(item => done.includes(item.id)),
  }
  const results = views[view].filter(item => fitsBreak(item, minutes))
  const available = items.filter(item => fitsBreak(item, minutes))
  const preferred = available.filter(match)
  const pool = preferred.some(item => item !== spotlight) ? preferred : available

  function surprise() {
    setSpotlight(pickAnother(pool, spotlight, done))
    jumpTo('spotlight')
  }

  function renderCard(item, size = 'default') {
    return <ContentCard key={item.id} item={item} size={size}
      interestName={bySlug.get(item.interestSlug)?.name}
      saved={saved.includes(item.id)} onSave={() => setSaved(toggleId(saved, item.id))}
      done={done.includes(item.id)} onComplete={() => setDone(toggleId(done, item.id))} />
  }

  return (
    <>
      <div className="sq-intro">
        <SidequestsHero onSurprise={surprise} onBrowse={() => jumpTo('activities')} />
        <Section id="spotlight" eyebrow="Try something new"
          title={spotlight === weekly ? 'Challenge of the week' : 'Your next sidequest'}
          action={<button className="sq-btn sq-btn--ghost" onClick={surprise}>Shuffle</button>}>
          {renderCard(spotlight, 'lead')}
          {spotlight !== weekly && <button className="sq-return" onClick={() => setSpotlight(weekly)}>Back to this week’s challenge</button>}
        </Section>
      </div>
      <Section id="activities" eyebrow="Your collection" title="Pick a break"
        sub={tempSaved || tempDone || tempPicks ? 'Storage is blocked. Changes last until you reload.' : 'Your interests, saved ideas and progress stay in this browser.'}>
        <details className="sq-picker">
          <summary>Choose interests ({picks.length})</summary>
          <InterestSelector catalogue={interests} selectedIds={new Set(picks)}
            onToggle={id => {
              const next = toggleId(picks, id)
              setPicks(next)
              setView(next.length ? 'My interests' : 'All')
              setMinutes(0)
              setLimit(6)
            }} />
        </details>
        <div className="sq-filters" role="group" aria-label="Collection">
          {Object.entries(views).map(([label, entries]) => (
            <button key={label} aria-pressed={view === label}
              className={view === label ? 'sq-filter sq-filter--on' : 'sq-filter'}
              onClick={() => { setView(label); setLimit(6) }}>
              {label} ({entries.length})
            </button>
          ))}
          <select className="sq-filter" aria-label="Time available" value={minutes}
            onChange={e => { setMinutes(Number(e.target.value)); setLimit(6) }}>
            <option value="0">Any duration</option>
            {[5, 10, 20, 45].map(n => <option value={n} key={n}>Up to {n} min</option>)}
          </select>
        </div>
        <p className="sq-count" role="status">
          {results.length ? `Showing ${Math.min(limit, results.length)} of ${results.length} ideas`
            : !views[view].length ? {
              Saved: 'Select Save on a card to keep it here.',
              Completed: 'Mark an activity complete to see it here.',
              'My interests': 'Choose an interest above to start your collection.',
            }[view] : 'No matching activities. Try a longer break.'}
        </p>
        <div className="sq-card-grid">
          {results.slice(0, limit).map(item => renderCard(item))}
        </div>
        {results.length > limit && <button className="sq-btn sq-btn--ghost sq-more" onClick={() => setLimit(limit + 6)}>Show more</button>}
      </Section>
      <SidequestsClosing />
    </>
  )
}

export default function SidequestsPage() {
  const [catalogue, setCatalogue] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    window.scrollTo(0, 0)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 12000)
    let active = true
    async function load() {
      try {
        const response = await fetch('/api/sidequests/activities', { signal: controller.signal })
        if (!response.ok) throw new Error()
        const data = await response.json()
        if (!data.items?.length || !Array.isArray(data.interests)) throw new Error()
        if (active) setCatalogue(data)
      } catch {
        if (active) setCatalogue(false)
      } finally {
        clearTimeout(timeout)
      }
    }
    load()
    return () => { active = false; clearTimeout(timeout); controller.abort() }
  }, [attempt])

  return (
    <MotionConfig reducedMotion="user">
      <main className="sq-page">
        <Navbar />
        <div className="sq-shell">
          {catalogue ? <Activities {...catalogue} /> : catalogue === null ?
            <p className="sq-hero" role="status">Loading sidequests…</p> :
            <div className="sq-hero" role="alert">
              <p>We couldn’t load the activities. Check your connection and try again.</p>
              <button className="sq-btn sq-btn--primary" onClick={() => { setCatalogue(null); setAttempt(attempt + 1) }}>Retry</button>
            </div>}
        </div>
      </main>
    </MotionConfig>
  )
}
