import { subjectLabel } from '../../../shared/taxonomy.js'

export function isNote(value) {
  return value && ['id', 'title', 'body', 'subject'].every((key) => typeof value[key] === 'string')
}

export function saveNote(notes, draft) {
  const title = draft.title.trim()
  const body = draft.body.trim()
  if (!title || !body) return notes
  const note = { ...draft, title, body, id: draft.id || crypto.randomUUID() }
  return [note, ...notes.filter((entry) => entry.id !== note.id)]
}

export function matchingNotes(notes, search) {
  const query = search.toLowerCase().trim()
  return notes.filter(({ title, body, subject }) =>
    [title, body, subjectLabel(subject)].some((value) => value.toLowerCase().includes(query)))
}

export function toMarkdown(notes) {
  return notes.map((note) => {
    const topic = note.subject ? `\n\nSubject: ${subjectLabel(note.subject)}` : ''
    return `# ${note.title}${topic}\n\n${note.body}\n`
  }).join('\n---\n\n')
}
