import { useEffect } from 'react'
import Navbar from '../Navbar'
import { PLATFORMS, SECTION_ICONS } from './platform-data'
import './platform.css'

export default function PlatformPage({ platformKey }) {
  const platform = PLATFORMS.find((entry) => entry.key === platformKey)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [platformKey])

  return (
    <main className="pf-page" id="top">
      <Navbar />
      <div className="pf-shell">
        <header className="pf-hero">
          <p className="pf-hero__eyebrow">{platform.label}</p>
          <h1 className="pf-hero__title">{platform.title}</h1>
          <p className="pf-hero__sub">{platform.tagline}</p>
        </header>
        <section className="pf-grid" aria-label={`${platform.label} sections`}>
          {platform.sections.map((section) => (
            <a className="pf-card" href={`#${section.href}`} key={section.href}>
              <span className="pf-card__icon" aria-hidden>{SECTION_ICONS[section.key] ?? SECTION_ICONS[section.key === 'study' ? 'library' : 'resume']}</span>
              <span className="pf-card__body">
                <span className="pf-card__name">{section.label}</span>
                <span className="pf-card__desc">{section.desc}</span>
              </span>
              <span className="pf-card__arrow" aria-hidden>→</span>
            </a>
          ))}
        </section>
      </div>
    </main>
  )
}
