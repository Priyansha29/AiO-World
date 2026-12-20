import { useEffect } from 'react'
import Navbar from '../../../../components/Navbar'
import PlatformNav from '../../../../components/platform/PlatformNav'
import CatalogDetail from '../../../../shared/catalog/CatalogDetail'
import {
  LEGACY_LIBRARY_CATEGORIES,
  groupForSubject,
  skillsForSubject,
  SUBJECT_BY_KEY,
} from '../../../../shared/taxonomy'
import { SUBJECT_NOTES } from '../data/notes'
import { getSubjectNotes } from '../services/notes'
import ResourceGrid from '../../../resources/ResourceGrid'
import { useBookmarks } from '../../../resources/use-bookmarks'
import { forSubject } from '../../../resources/catalog'
import { BOOKS } from '../../library/data/books'
import { ROADMAPS } from '../../../career/data/roadmaps'
import '../subjects.css'

// Library subjects use broader categories. Only include books with matching
// primary subjects, plus the language-specific titles collected below.
const bookSubjects = {
  'automate-the-boring-stuff': ['python'],
  'think-python': ['python'],
  'javascript-info': ['javascript'],
  'book-of-proof': ['discrete-mathematics'],
  'deep-learning': ['machine-learning'],
  'game-programming-patterns': ['cpp', 'oop'],
  'pro-git': ['software-engineering'],
}

const tracks = {
  'full-stack': ['html', 'css', 'javascript', 'typescript', 'node', 'react', 'dbms'],
  frontend: ['html', 'css', 'react', 'javascript', 'typescript'],
  backend: ['backend', 'node', 'dbms', 'computer-networks'],
  'cpp-systems': ['c', 'cpp', 'operating-systems'],
  python: ['python'],
  java: ['java', 'oop'],
  'ai-engineer': ['ai', 'machine-learning', 'generative-ai'],
  'data-scientist': ['data-science', 'statistics', 'data-analytics', 'probability', 'linear-algebra'],
  devops: ['operating-systems', 'software-engineering', 'cloud'],
  'cloud-engineer': ['cloud', 'computer-networks'],
  'cybersecurity-engineer': ['cybersecurity', 'network-security', 'web-security', 'digital-forensics', 'ethical-hacking', 'cryptography'],
  'embedded-systems': ['embedded', 'c'],
  'ui-ux': ['design'],
}

function relatedSections(key, skills, files) {
  const category = LEGACY_LIBRARY_CATEGORIES.find((entry) => entry.sharedKey === key)?.legacyKey
  const books = BOOKS.filter((book) => book.category === category || bookSubjects[book.id]?.includes(key))
  const roadmaps = ROADMAPS.filter((roadmap) => tracks[roadmap.id]?.includes(key))
  return [
    { heading: 'Class notes', items: files.map((file) => ({ label: file.name.replace(/\.pdf$/i, ''), href: file.url })) },
    { heading: 'Books', items: books.map((book) => ({ label: book.title, href: `#/learn/library/book/${book.id}` })) },
    { heading: 'Related roadmaps', items: roadmaps.map((track) => ({ label: track.title, href: `#/career/roadmaps/${track.id}` })) },
    { heading: 'Related skills', items: skills },
  ].filter((section) => section.items.length)
}

export default function SubjectDetailPage({ subjectId }) {
  const bookmarks = useBookmarks()
  const subject = Object.hasOwn(SUBJECT_BY_KEY, subjectId) ? SUBJECT_BY_KEY[subjectId] : null
  const resources = forSubject(subjectId)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [subjectId])

  if (!subject) {
    return (
      <main className="sbj-page">
        <Navbar />
        <div className="sbj-shell">
          <PlatformNav />
          <CatalogDetail
            title="Subject"
            record={null}
            missingTitle="Subject not found."
            missingBody="That subject is not in the catalogue yet — check the spelling, or head back and browse all subjects."
            backHref="#/learn/subjects"
            backLabel="All subjects"
          />
        </div>
      </main>
    )
  }

  const group = groupForSubject(subject.key)
  const skills = skillsForSubject(subject.key).map((skill) => skill.label)
  const notesEntry = SUBJECT_NOTES[subject.key]
  const noteFiles = getSubjectNotes({
    key: subject.key,
    label: subject.label,
    notes: notesEntry?.files,
    notesFolder: notesEntry?.folder,
  })

  return (
    <main className="sbj-page">
      <Navbar />
      <div className="sbj-shell">
        <PlatformNav />
        <CatalogDetail
          eyebrow="Learn · Subject"
          title={subject.label}
          sub={subject.description}
          record={subject}
          backHref="#/learn/subjects"
          backLabel="All subjects"
          facts={[{ label: 'Subject group', value: group?.label ?? 'Ungrouped' }]}
          sections={relatedSections(subject.key, skills, noteFiles)}
        >
          <div className="res-count sbj-links">
            <h2>Study resources</h2>
            <a href={`#/learn/notes?subject=${subject.key}`}>Take notes →</a>
          </div>
          <ResourceGrid items={resources} bookmarks={bookmarks} />
          <div className="sbj-links">
            <a href="#/learn/resources">All student resources →</a>
          </div>
        </CatalogDetail>
      </div>
    </main>
  )
}
