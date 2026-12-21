import { useMemo, useState } from 'react'
import { InterestIcon } from './Glyph'
import { CATEGORY_ORDER, CATEGORY_META } from '../domain/sidequest-types'

export default function InterestSelector({ catalogue, selectedIds, onToggle }) {
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const matched = needle
      ? catalogue.filter(
          (interest) =>
            interest.name.toLowerCase().includes(needle) ||
            interest.description.toLowerCase().includes(needle),
        )
      : catalogue

    return CATEGORY_ORDER.map((category) => ({
      category,
      items: matched.filter((interest) => interest.category === category),
    })).filter((group) => group.items.length > 0)
  }, [catalogue, query])

  const selectedCount = selectedIds?.size ?? 0

  return (
    <div className="sq-interests">
      <div className="sq-interests__bar">
        <label className="sq-search" htmlFor="sq-interest-search">
          <span className="sq-sr-only">Search interests</span>
          <input
            id="sq-interest-search"
            type="search"
            value={query}
            placeholder="Search interests…"
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
        </label>

        <p className="sq-interests__count" role="status">
          {selectedCount === 0
            ? 'Nothing picked yet'
            : `${selectedCount} picked`}
        </p>
      </div>

      <div className="sq-interests__groups">
        {groups.map(({ category, items }) => {
          const meta = CATEGORY_META[category]
          return (
            <fieldset className="sq-interest-group" key={category}>
              <legend className="sq-interest-group__legend">
                <span className="sq-interest-group__label" style={{ color: meta.accent }}>
                  {meta.label}
                </span>
                <span className="sq-interest-group__blurb">{meta.blurb}</span>
              </legend>

              <div className="sq-chips">
                {items.map((interest) => {
                  const isSelected = selectedIds.has(interest.id)
                  return (
                    <button
                      type="button"
                      key={interest.id}
                      className={`sq-chip${isSelected ? ' sq-chip--on' : ''}`}
                      style={{ '--sq-accent': meta.accent }}
                      onClick={() => onToggle(interest.id)}
                      aria-pressed={isSelected}
                      title={interest.description}
                    >
                      <InterestIcon icon={interest.icon} size={15} />
                      <span className="sq-chip__name">{interest.name}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>
          )
        })}

        {groups.length === 0 ? (
          <p className="sq-interests__none" role="status">
            Nothing matches “{query.trim()}”. Try a shorter word.
          </p>
        ) : null}
      </div>
    </div>
  )
}
