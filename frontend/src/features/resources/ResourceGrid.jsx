import { SECTION_ICONS } from '../../components/platform/platform-data'
import './resources.css'

const icons = { playlists: 'courses', study: 'library', tools: 'subjects', tech: 'dsa' }

export function BookmarkIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden>
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z" />
    </svg>
  )
}

export default function ResourceGrid({ items, bookmarks }) {
  const { saved, toggle, temporary } = bookmarks
  return (
    <>
      {temporary && <p className="res-warning" role="status">Browser storage is unavailable. Bookmarks will last until you reload this tab.</p>}
      <ul className="res-grid">
        {items.map((item) => {
          const marked = saved.includes(item.id)
          return (
            <li className="res-card" data-certificate={item.access === 'Free certificate'} data-topic={item.topic} key={item.id}>
              <div className="res-card__top">
                <span className="res-card__icon" aria-hidden>{SECTION_ICONS[icons[item.collection] ?? item.collection]}</span>
                <span className="res-card__provider">{item.provider}</span>
                <button type="button" className="res-save" aria-pressed={marked}
                  aria-label={`Save ${item.title}`} title={marked ? 'Remove from saved' : 'Save on this device'}
                  onClick={() => toggle(item.id)}>
                  <BookmarkIcon filled={marked} />
                </button>
              </div>
              <h3>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.title}<span className="sr-only"> (opens in a new tab)</span>
                  <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden>
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </a>
              </h3>
              <p>{item.description}</p>
              <div className="res-card__bottom">
                <span>{item.language ? 'YouTube · ' + item.language : item.label}</span>
                <span>{item.access}</span>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
