// Persist only on this device. Keep a session copy if the browser blocks storage.
const memory = new Map()

export function readList(key, valid) {
  if (memory.has(key)) return memory.get(key)
  try {
    const list = JSON.parse(window.localStorage.getItem(key))
    return Array.isArray(list) ? list.filter(valid) : []
  } catch {
    return []
  }
}

export function writeList(key, list) {
  try {
    window.localStorage.setItem(key, JSON.stringify(list))
    memory.delete(key)
    return true
  } catch {
    memory.set(key, list)
    return false
  }
}

export function isTemporary(key) {
  return memory.has(key)
}
