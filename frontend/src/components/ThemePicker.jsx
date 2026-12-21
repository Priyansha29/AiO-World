import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './themes.css'

const themes = ['Obsidian', 'Ocean', 'Twilight', 'Ember', 'Forest', 'Paper']
const key = 'aioworld.theme'
const root = document.documentElement

function applyTheme(name) {
  root.dataset.theme = themes.includes(name) ? name : themes[0]
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim()
}

try {
  applyTheme(localStorage.getItem(key))
} catch {
  applyTheme(themes[0])
}

export default function ThemePicker() {
  const dialog = useRef(null)
  const [current, setCurrent] = useState(root.dataset.theme)
  const [temporary, setTemporary] = useState(false)

  function choose(name) {
    applyTheme(name)
    setCurrent(name)
    try {
      localStorage.setItem(key, name)
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
  }

  return (
    <>
      <button type="button" className="theme-trigger" aria-label="Choose theme" title="Choose theme"
        aria-haspopup="dialog" onClick={() => {
          setCurrent(root.dataset.theme)
          dialog.current.showModal()
        }}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20c3 0 3-2 2-3.5S14 15 16 15h2a4 4 0 0 0 4-4c0-5-5-9-10-9Z"/>
          <circle cx="6.5" cy="12" r="1"/><circle cx="9.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>
        </svg>
      </button>
      {createPortal(
        <dialog className="theme-panel" ref={dialog} aria-label="Choose theme"
          onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
          <div>
            <h2>Choose a theme</h2>
            <div className="theme-grid">
              {themes.map(name => (
                <button type="button" key={name} aria-pressed={name === current} onClick={() => choose(name)}>
                  <span data-theme={name} aria-hidden="true" />
                  {name} {name === current && <b aria-hidden="true">✓</b>}
                </button>
              ))}
            </div>
            {temporary && <p role="status">Storage is blocked. Your theme lasts until you reload.</p>}
            <button type="button" className="theme-done" onClick={() => dialog.current.close()}>Done</button>
          </div>
        </dialog>, document.body,
      )}
    </>
  )
}
