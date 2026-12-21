import { useId } from 'react'
import ContentVisual from './ContentVisual'
import SaveButton from './SaveButton'
import { CATEGORY_META, contentTypeLabel, difficultyLabel, hasDifficulty } from '../domain/sidequest-types'

export default function ContentCard({ item, size, interestName, saved, onSave, done, onComplete }) {
  const titleId = useId()
  const meta = CATEGORY_META[item.category] ?? CATEGORY_META.explore
  return (
    <article className={`sq-card sq-card--${size}`} style={{ '--sq-accent': meta.accent }} aria-labelledby={titleId}>
      <ContentVisual item={item} size={size === 'lead' ? 'lg' : 'sm'} />
      <div className="sq-card__body">
        <p className="sq-card__kicker">
          {contentTypeLabel(item.type)} · {interestName ?? item.interestSlug}
        </p>
        <h3 className="sq-card__title" id={titleId}>{item.title}</h3>
        <p className="sq-card__desc">{item.description}</p>
        {item.steps?.length > 0 && (
          <details className="sq-steps">
            <summary>{item.ingredients?.length ? 'Ingredients and steps' : 'How to do it'}</summary>
            {item.ingredients?.length > 0 && <p>{item.ingredients.join(' · ')}</p>}
            <ol>{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
          </details>
        )}
        <div className="sq-card__meta">
          {hasDifficulty(item) && <span className="sq-tag">{difficultyLabel(item.difficulty)}</span>}
          {item.duration && <span className="sq-tag">{item.duration}</span>}
        </div>
        {item.sourceUrl ?
          <a className="sq-card__link" href={item.sourceUrl} target="_blank" rel="noreferrer noopener">
            {item.sourceName || 'Source'} →
          </a> : item.sourceName && <span className="sq-card__source">{item.sourceName}</span>}
        <div className="sq-card__foot">
          <button className={done ? 'sq-save sq-save--on' : 'sq-save'} aria-pressed={done} onClick={onComplete}>
            {done ? '✓ Completed' : 'Mark complete'}
          </button>
          <SaveButton saved={saved} item={item} onToggle={onSave} />
        </div>
      </div>
    </article>
  )
}
