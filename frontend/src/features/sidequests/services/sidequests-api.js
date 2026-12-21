/** Anonymous Sidequests requests go through the same-origin API proxy. */
import { getUserId } from './sidequests-store'

/** How long any single request may take before it is treated as failed. */
const REQUEST_TIMEOUT_MS = 12_000

const BASE = '/api/sidequests'

/**
 * An error carrying the backend's own machine code, so a component can tell
 * "you already saved this" (409) apart from "that does not exist" (404) without
 * string-matching a message.
 */
export class SidequestsError extends Error {
  constructor(message, { code = 'unknown', status = 0 } = {}) {
    super(message)
    this.name = 'SidequestsError'
    this.code = code
    this.status = status
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  // Let a caller's signal (an unmounted section) cancel us, without leaking
  // listeners on the timeout.
  const onExternalAbort = () => controller.abort()
  signal?.addEventListener('abort', onExternalAbort)

  try {
    const response = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        'x-aioworld-user': getUserId(),
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })

    const text = await response.text()
    let payload = null
    if (text) {
      try {
        payload = JSON.parse(text)
      } catch {
        throw new SidequestsError('The server sent something we did not understand.', {
          code: 'bad_response',
          status: response.status,
        })
      }
    }

    if (!response.ok) {
      throw new SidequestsError(
        payload?.message ?? 'Something got lost somewhere.',
        { code: payload?.error ?? 'request_failed', status: response.status },
      )
    }

    return payload
  } catch (error) {
    if (error instanceof SidequestsError) throw error
    if (error?.name === 'AbortError') {
      // Distinguish "we ran out of time" from "the caller cancelled", so a
      // section that unmounted mid-flight does not flash an error state.
      const cancelled = signal?.aborted === true
      throw new SidequestsError(
        cancelled ? 'Cancelled.' : 'The server took too long to answer.',
        { code: cancelled ? 'cancelled' : 'timeout' },
      )
    }
    // Network-level failure: backend not running, CORS, offline.
    throw new SidequestsError(
      'We could not reach Sidequests. Is the backend running?',
      { code: 'network_error' },
    )
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', onExternalAbort)
  }
}

/** Build a query string from defined values only. */
function qs(params) {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    search.set(key, Array.isArray(value) ? value.join(',') : String(value))
  }
  const encoded = search.toString()
  return encoded ? `?${encoded}` : ''
}

/* ── Reads ───────────────────────────────────────────────────────────────── */

/**
 * The single request the first viewport needs: interests, the personalised
 * shelf, the weekly sidequest, a few circles and the "people around you"
 * counts. Roughly a fifth of the catalogue — the rest of the page loads its
 * own section when that section is reached.
 */
export function fetchOverview({ signal } = {}) {
  return request('/overview', { signal })
}

export function fetchForYou({ limit, signal } = {}) {
  return request(`/for-you${qs({ limit })}`, { signal })
}

/**
 * One surprise. The server records it as seen so it will not repeat.
 *
 * `exclude` is the id of the card currently on screen. The preview in the
 * overview is deliberately not recorded as seen — loading a page should not
 * spend a turn — which means without this the first press of "Give me another"
 * can legitimately return the same card. It is asking for another one.
 */
export function fetchDiscover({ exclude, signal } = {}) {
  return request(`/discover${qs({ exclude })}`, { signal })
}

export function fetchWeekly({ signal } = {}) {
  return request('/weekly', { signal })
}

export function fetchEvents({
  interests,
  category,
  free,
  weekend,
  within,
  signal,
} = {}) {
  return request(
    `/events${qs({
      interests: interests?.length ? interests : undefined,
      category,
      free: free ? 'true' : undefined,
      weekend: weekend ? 'true' : undefined,
      within,
    })}`,
    { signal },
  )
}

export function fetchCircles({ interest, signal } = {}) {
  return request(`/circles${qs({ interest })}`, { signal })
}

export function fetchPeople({ signal } = {}) {
  return request('/people', { signal })
}

export function fetchSaved({ signal } = {}) {
  return request('/saved', { signal })
}

export function fetchInterestDetail(slug, { signal } = {}) {
  return request(`/interests/${encodeURIComponent(slug)}`, { signal })
}

/* ── Writes ──────────────────────────────────────────────────────────────── */

export function addInterests(interestIds) {
  return request('/interests', { method: 'POST', body: { interestIds } })
}

export function removeInterest(interestId) {
  return request(`/interests/${encodeURIComponent(interestId)}`, { method: 'DELETE' })
}

export function saveContent(contentId) {
  return request(`/saved/${encodeURIComponent(contentId)}`, { method: 'POST' })
}

export function unsaveContent(contentId) {
  return request(`/saved/${encodeURIComponent(contentId)}`, { method: 'DELETE' })
}

export function joinCircle(circleId) {
  return request(`/circles/${encodeURIComponent(circleId)}/join`, { method: 'POST' })
}

export function leaveCircle(circleId) {
  return request(`/circles/${encodeURIComponent(circleId)}/leave`, { method: 'DELETE' })
}

export function completeWeekly(contentId) {
  return request(`/weekly/${encodeURIComponent(contentId)}/complete`, { method: 'POST' })
}

export function uncompleteWeekly(contentId) {
  return request(`/weekly/${encodeURIComponent(contentId)}/complete`, { method: 'DELETE' })
}
