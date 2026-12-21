import { motion } from 'framer-motion'
import { Glyph } from './Glyph'

const ease = [0.25, 0.1, 0.25, 1]

/** Kept as one string so the headline can never drift out of sync with itself. */
const TITLE = 'Time for a study break?'

/** The five shelves, as the legend under the buttons. */
const SHELVES = [
  { icon: 'run', label: 'Move' },
  { icon: 'guitar', label: 'Create' },
  { icon: 'compass', label: 'Explore' },
  { icon: 'bowl', label: 'Unwind' },
  { icon: 'flag', label: 'Discover' },
]

export default function SidequestsHero({ onSurprise, onBrowse }) {
  return (
    <header className="sq-hero" id="top">
      <motion.p
        className="sq-hero__eyebrow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
      >
        Sidequests
      </motion.p>

      <h1 className="sq-hero__title">{TITLE}</h1>

      <motion.p
        className="sq-hero__sub"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.2 }}
      >
        Try a five-minute creative challenge, learn a recipe or find your next read. Pick an idea you can start on your own.
      </motion.p>

      <motion.div
        className="sq-hero__actions"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease, delay: 0.28 }}
      >
        <button className="sq-btn sq-btn--primary" onClick={onBrowse}>
          Browse activities
        </button>
        <button
          type="button"
          className="sq-btn sq-btn--ghost sq-btn--surprise"
          onClick={onSurprise}
        >
          <Glyph name="sparkle" size={16} />
          <span>Surprise me</span>
        </button>
      </motion.div>

      {/* A quiet strip of the five shelves. Decorative: it names the categories,
          and the picker below is the thing you can actually use. */}
      <motion.ul
        className="sq-hero__shelves"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease, delay: 0.36 }}
        aria-label="What lives here"
      >
        {SHELVES.map((shelf) => (
          <li key={shelf.icon}>
            <Glyph name={shelf.icon} size={17} />
            <span>{shelf.label}</span>
          </li>
        ))}
      </motion.ul>
    </header>
  )
}
