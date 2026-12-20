import { useEffect, useRef, useState } from 'react'
import Navbar from '../../../components/Navbar'
import { SUBJECTS, subjectLabel } from '../../../shared/taxonomy'
import useLocalList from '../../resources/use-local-list'
import { isNote, matchingNotes, saveNote, toMarkdown } from './notes'
import '../../resources/resources.css'
import './notes.css'

const subjects = [...SUBJECTS].sort((a, b) => a.label.localeCompare(b.label))
const empty = { id: '', title: '', body: '', subject: '' }

function initialDraft() {
  const subject = new URLSearchParams(window.location.hash.split('?')[1]).get('subject')
  return subjects.some((item) => item.key === subject) ? { ...empty, subject } : empty
}

function exportNotes(notes) {
  const url = URL.createObjectURL(new Blob([toMarkdown(notes)], { type: 'text/markdown;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'AiO-notes.md'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function NotesPage() {
  const [notes, persist, temporary] = useLocalList('aioworld.learn.notes', isNote)
  const [draft, setDraft] = useState(initialDraft)
  const [query, setQuery] = useState('')
  const [message, setMessage] = useState('')
  const titleInput = useRef(null)
  const results = matchingNotes(notes, query)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  function update(event) {
    setDraft({ ...draft, [event.target.name]: event.target.value })
    setMessage('')
  }

  function submit(event) {
    event.preventDefault()
    const next = saveNote(notes, draft)
    if (next === notes) {
      setMessage('Add a title and some text before saving.')
      return
    }
    persist(next)
    setMessage(draft.id ? 'Note updated.' : 'Note added.')
    setDraft({ ...empty, subject: draft.subject })
    setQuery('')
  }

  function edit(note) {
    const original = notes.find((entry) => entry.id === draft.id) ?? empty
    const changed = draft.title !== original.title || draft.body !== original.body || (draft.id && draft.subject !== original.subject)
    if (changed && !window.confirm('Discard unsaved changes?')) return
    setMessage('')
    setDraft(note)
    titleInput.current.focus()
  }

  function remove(note) {
    if (!window.confirm(`Delete “${note.title}” from this device?`)) return
    if (draft.id === note.id) setDraft(empty)
    persist(notes.filter((entry) => entry.id !== note.id))
    setMessage('Note deleted.')
  }

  return (
    <main className="pf-page res-page">
      <Navbar />
      <div className="pf-shell">
        <nav className="res-crumbs" aria-label="Notes navigation">
          <a href="#/learn">← Learn</a>
          <a href="#/learn/resources">Student resources →</a>
        </nav>
        <header className="res-hero">
          <div>
            <h1>My notes<span>.</span></h1>
            <p>Notes stay in this browser. Export a copy before clearing site data or switching devices.</p>
          </div>
        </header>
        {temporary && <p className="res-warning" role="alert">Storage unavailable. Export your notes before reloading or closing this tab.</p>}
        <div className="notes-layout">
          <form className="note-form" onSubmit={submit}>
            <h2>{draft.id ? 'Edit note' : 'New note'}</h2>
            <label>Title
              <input name="title" value={draft.title} ref={titleInput} maxLength={150} required onChange={update} />
            </label>
            <label>Subject
              <select name="subject" value={draft.subject} onChange={update}>
                <option value="">General</option>
                {subjects.map((subject) => <option key={subject.key} value={subject.key}>{subject.label}</option>)}
              </select>
            </label>
            <label>Note
              <textarea name="body" value={draft.body} required rows={8} onChange={update} />
            </label>
            <div className="notes-actions">
              <button type="submit" className="pf-btn pf-btn--primary">{draft.id ? 'Update note' : 'Save note'}</button>
              {draft.id && <button type="button" onClick={() => edit(empty)}>Cancel</button>}
              <span role="status">{message}</span>
            </div>
          </form>
          <section aria-label="Your notes">
            <label className="res-search">
              <input type="search" value={query} aria-label="Search notes" placeholder="Search notes or subjects" onChange={(event) => setQuery(event.target.value)} />
            </label>
            <div className="res-count">
              <h2>{results.length} {results.length === 1 ? 'note' : 'notes'}</h2>
              {notes.length > 0 && <button type="button" onClick={() => exportNotes(notes)}>Export all (.md)</button>}
            </div>
            {!results.length && <p className="note-hint">{notes.length ? 'No matching notes. Try another search.' : 'Your first saved note will appear here.'}</p>}
            {results.map((note) => (
              <article key={note.id} className="note-entry">
                {note.subject && <a href={`#/learn/subjects/${note.subject}`}>{subjectLabel(note.subject)} →</a>}
                <h3>{note.title}</h3>
                <p>{note.body}</p>
                <div className="notes-actions">
                  <button type="button" onClick={() => edit(note)}>Edit</button>
                  <button type="button" onClick={() => remove(note)}>Delete</button>
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  )
}
