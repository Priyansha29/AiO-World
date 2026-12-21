import { useEffect, useState } from 'react'
import Navbar from '../../../components/Navbar'
import useLocalList from '../../resources/use-local-list'
import { practice, tracks } from '../domain/placement'
import '../placement.css'

export default function PlacementPage() {
  const [track, setTrack] = useState('All')
  const [level, setLevel] = useState('Any level')
  const [pending, setPending] = useState(false)
  const [done, save, temporary] = useLocalList('aioworld.placement.done', id => practice.some(item => item.id === id))
  const tasks = practice.filter(item =>
    (track === 'All' || item.track === track) && (level === 'Any level' || level === item.level) &&
    (!pending || !done.includes(item.id)),
  )

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <main className="pf-page">
      <Navbar />
      <div className="pf-shell prep">
        <a href="#/career">← Career</a>
        <header className="pf-hero">
          <h1 className="pf-hero__title">Placement prep</h1>
          <p className="pf-hero__sub">Try each question on your own. Open a hint if you get stuck, then use the self-check to review your approach.</p>
        </header>
        <div className="prep-progress">
          <strong role="status">{done.length} of {practice.length} complete</strong>
          <progress aria-label="Total progress" value={done.length} max={practice.length} />
          <span>{temporary ? 'Changes last until reload. Storage is blocked.' : 'Saved in this browser'}</span>
        </div>
        <div className="prep-controls">
          {['All', ...tracks].map(name => <button key={name} aria-pressed={track === name}
            onClick={() => setTrack(name)}>{name}</button>)}
          <select aria-label="Difficulty" value={level} onChange={e => setLevel(e.target.value)}>
            <option>Any level</option><option>Easy</option><option>Medium</option>
          </select>
          <label><input type="checkbox" checked={pending} onChange={e => setPending(e.target.checked)} /> Unfinished only</label>
        </div>
        <div className="prep-grid">
          {tasks.map(item => (
            <article key={item.id}>
              <span>{item.track} · {item.level}</span>
              <h2>{item.title}</h2>
              <p>{item.prompt}</p>
              <details><summary>Hint</summary><p>{item.hint}</p></details>
              <details><summary>Self-check</summary><p>{item.check}</p></details>
              <footer>
                <label><input type="checkbox" checked={done.includes(item.id)}
                  onChange={e => save(e.target.checked ? [...done, item.id] : done.filter(id => id !== item.id))} /> Complete</label>
                {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">Try on LeetCode →</a>}
              </footer>
            </article>
          ))}
        </div>
        {!tasks.length && <button onClick={() => setPending(false)}>All caught up here. Show completed questions</button>}
        <div className="prep-controls">
          <a href="#/career/companies">Practise by company →</a>
          <a href="#/career/interviews">Interview resources →</a>
          <a href="#/career/ats-scanner">Check your résumé →</a>
        </div>
      </div>
    </main>
  )
}
