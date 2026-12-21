/** Example events can be filtered by date, cost and selected interests. */
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Glyph } from './Glyph'
import { CardSkeleton, EmptyState, ErrorState } from './States'
import { useEvents } from '../services/use-sidequests'
import { formatEventWhen, isWeekend } from '../domain/sidequest-types'

const ease = [0.25, 0.1, 0.25, 1]

const FILTERS = [
  { key: 'thisWeek', label: 'This week' },
  { key: 'weekend', label: 'Weekend' },
  { key: 'free', label: 'Free' },
  { key: 'myInterests', label: 'My interests' },
]

/**
 * @param {{
 *   visible: boolean,
 *   interestSlugs: string[],
 *   hasInterests: boolean,
 *   interestNameFor: (slug: string) => string,
 * }} props
 */
export default function LocalEvents({ visible, interestSlugs, hasInterests, interestNameFor }) {
  const [active, setActive] = useState(() => new Set())

  const myInterests = active.has('myInterests') && hasInterests
  const { data, loading, error, retry } = useEvents({
    enabled: visible,
    interests: myInterests ? interestSlugs : [],
    free: active.has('free'),
    weekend: active.has('weekend'),
    within: active.has('thisWeek') ? 7 : 60,
  })

  const events = data?.events ?? []

  const toggle = (key) => {
    setActive((current) => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <div className="sq-events">
      <div
        className="sq-filters"
        role="group"
        aria-label="Filter events"
      >
        {FILTERS.map((filter) => {
          const unavailable = filter.key === 'myInterests' && !hasInterests
          const isOn = active.has(filter.key)

          return (
            <button
              type="button"
              key={filter.key}
              className={`sq-filter${isOn ? ' sq-filter--on' : ''}`}
              onClick={() => toggle(filter.key)}
              aria-pressed={isOn}
              disabled={unavailable}
              title={unavailable ? 'Pick an interest first' : undefined}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      <p className="sq-events__disclaimer">
        Demo listings. Every event below is invented for this preview — nothing
        here is a real gathering.
      </p>

      {error ? (
        <ErrorState onRetry={retry} what="local events" />
      ) : loading ? (
        <CardSkeleton count={3} />
      ) : events.length === 0 ? (
        <EmptyState
          title="Nothing matches those filters."
          hint={
            active.size > 0
              ? 'Try loosening one — the weekend and free filters are the strictest.'
              : 'No upcoming events in the demo catalogue right now.'
          }
        />
      ) : (
        <ul className="sq-event-list">
          {events.map((event, index) => (
            <motion.li
              className="sq-event"
              key={event.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, ease, delay: Math.min(index, 6) * 0.04 }}
            >
              <div className="sq-event__when">
                <span
                  className={`sq-event__day${isWeekend(event.startTime) ? ' sq-event__day--weekend' : ''}`}
                >
                  {formatEventWhen(event.startTime)}
                </span>
                {event.isFree ? <span className="sq-event__free">Free</span> : null}
              </div>

              <div className="sq-event__what">
                <h3 className="sq-event__title">{event.title}</h3>
                <p className="sq-event__desc">{event.description}</p>
                <p className="sq-event__where">
                  <Glyph name="compass" size={13} />
                  <span>
                    {event.venue} · {event.city}
                    {event.collegeId ? '' : ' · city-wide'}
                  </span>
                </p>
                <p className="sq-event__tags">
                  {event.interestSlugs.slice(0, 3).map((slug) => (
                    <span className="sq-tag" key={slug}>
                      {interestNameFor(slug)}
                    </span>
                  ))}
                </p>
              </div>

              {event.registrationUrl ? (
                <a
                  className="sq-event__link"
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Details
                  <span className="sq-sr-only">
                    {' '}
                    for {event.title} (opens in a new tab)
                  </span>
                </a>
              ) : null}
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  )
}
