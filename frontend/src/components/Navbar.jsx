import ThemePicker from './ThemePicker'
import { useEffect, useState } from 'react'
import './Navbar.css'

const links = [
  { label: 'Learn', href: '#/learn' },
  { label: 'Career', href: '#/career' },
  { label: 'Fun', href: '#/fun' },
  { label: 'Tools', href: '#/tools' },
  { label: 'Sidequests', href: '#/sidequests' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="navbar">
      <a className="navbar__brand" href="#top" aria-label="AiO World home">
        <img className="navbar__mark" src="/sheep.png" width="38" height="38" alt="" />
        <span className="navbar__name">AiO World</span>
      </a>
      <nav className="navbar__links" aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="navbar__auth">
        <ThemePicker />
        <a className="navbar__login" href="#/focus">
          Soundscape
        </a>
        <a className="navbar__cta" href="#/learn/resources">
          Resources
        </a>
        <button
          type="button"
          className={`navbar__toggle${open ? ' navbar__toggle--open' : ''}`}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">Menu</span>
          <span className="navbar__toggle-bar" aria-hidden="true" />
          <span className="navbar__toggle-bar" aria-hidden="true" />
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`navbar__mobile${open ? ' navbar__mobile--open' : ''}`}
        aria-label="Mobile"
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href="#/focus" onClick={() => setOpen(false)}>
          Soundscape
        </a>
        <a
          className="navbar__mobile-cta"
          href="#/learn/resources"
          onClick={() => setOpen(false)}
        >
          Resources
        </a>
      </nav>
    </header>
  )
}

export default Navbar