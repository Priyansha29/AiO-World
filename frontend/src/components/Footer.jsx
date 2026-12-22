import { useState } from 'react'
import './Footer.css'

function Footer() {
  const [taps, setTaps] = useState(0)
  const night = taps === 3
  return (
    <footer className={night ? "footer footer--stars" : "footer"} id="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <button type="button" className="footer__mark" aria-expanded={night}
            title={night ? 'Close the night sky' : 'Tap three times'}
            aria-label={night ? 'Close the night sky' : 'AiO secret, tap three times'}
            onClick={() => setTaps(night ? 0 : taps + 1)}>
            {night ? '✦' : taps ? '·'.repeat(taps) : <img src="/sheep.png" width="40" height="40" alt="" />}
          </button>
          <span className="footer__name">AiO World</span>
        </div>
        {night && (
          <aside className="footer__secret" role="status">
            <h2>You found the night shift.</h2>
            <p>Two more secrets are hiding in <a href="#/learn/resources">Student resources</a>. Search for <strong>chai</strong> or <strong>42</strong>.</p>
          </aside>
        )}
        <p className="footer__note">Made by students, for students.</p>
        <p className="footer__legal">
          © {new Date().getFullYear()} AiO World
        </p>
      </div>
    </footer>
  )
}

export default Footer
