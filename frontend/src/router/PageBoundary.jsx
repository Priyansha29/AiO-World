import { Component, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'

export function LoadingPage() {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 8000)
    return () => clearTimeout(timer)
  }, [])
  return (
    <main className="pf-page">
      <Navbar />
      <div className="pf-shell">
        <p role="status">{slow ? 'This page is taking longer than usual.' : 'Loading…'}</p>
        {slow && <button className="pf-btn pf-btn--primary" onClick={() => location.reload()}>Reload page</button>}
      </div>
    </main>
  )
}

// A deployment can remove chunks referenced by an already open tab.
// Refresh once on import failure, then leave the visitor in control.
export default class PageBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    if (!/dynamic(ally imported)? module|module script|loading chunk|preload css/i.test(error.message)) return
    try {
      const key = 'aioworld.lastChunkReload'
      const now = Date.now()
      if (now - Number(sessionStorage.getItem(key)) < 60000) return
      sessionStorage.setItem(key, String(now))
      location.reload()
    } catch {
      // If storage is blocked, automatic reloads could loop.
    }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="pf-page">
        <Navbar />
        <div className="pf-shell" role="alert">
          <h1 className="pf-hero__title">This page couldn’t load</h1>
          <p>Check your connection and reload, or choose another section above.</p>
          <button className="pf-btn pf-btn--primary" onClick={() => location.reload()}>Reload page</button>
        </div>
      </main>
    )
  }
}
