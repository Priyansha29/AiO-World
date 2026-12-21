// Only durations expressed in minutes belong in a short break.
// In particular, "8 week plan" and "1 hr episodes" are not short activities.
export function fitsBreak(item, minutes) {
  if (!minutes) return true
  const match = item.duration?.match(/^(\d+) min\b/)
  return Boolean(match && Number(match[1]) <= minutes)
}

export function weeklyPick(items, now = Date.now()) {
  const challenges = items.filter(item => item.type === 'challenge' && item.steps?.length && fitsBreak(item, 20))
  // Anchor the rotation to Monday at midnight UTC.
  const week = Math.floor((now + 3 * 86400000) / 604800000)
  return challenges.length ? challenges[week % challenges.length] : items[0]
}

export function toggleId(ids, id) {
  return ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]
}

export function pickAnother(items, current, completed) {
  const others = items.filter(item => item.id !== current.id)
  const fresh = others.filter(item => !completed.includes(item.id))
  const choices = fresh.length ? fresh : others
  return choices.length ? choices[Math.floor(Math.random() * choices.length)] : items[0] ?? current
}
