import { GUIDES } from './data/guides'
import { studySheet } from './study-sheet'

export default function RevisionGuide({ subject, resources }) {
  const guide = GUIDES[subject.key]
  if (!guide) return null
  const sheet = studySheet(subject, resources)

  return (
    <section className="revision" aria-labelledby="revision-title">
      <article className="revision-paper">
        <div className="revision-row">
          <span>Revision notes</span>
          <a download={subject.key + '-notes.md'} href={'data:text/markdown;charset=utf-8,' + encodeURIComponent(sheet)}>
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
            </svg>
            Download .md
          </a>
        </div>
        <h2 id="revision-title">{guide.title}</h2>
        <p>{guide.concept}</p>
        <h3>Worked example</h3>
        <p>{guide.example}</p>
        <button className="print-guide" onClick={() => window.print()}>Print or save as PDF</button>
      </article>
      <div className="revision-check">
        <span>Self-check</span>
        <h3>{guide.question}</h3>
        <details>
          <summary><span className="show-answer">Reveal answer</span><span className="hide-answer">Hide answer</span></summary>
          <p>{guide.answer}</p>
        </details>
        <p className="print-answer">{guide.answer}</p>
      </div>
    </section>
  )
}
