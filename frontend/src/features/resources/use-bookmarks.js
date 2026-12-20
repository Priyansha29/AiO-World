import { CATALOG } from './catalog'
import useLocalList from './use-local-list'

const ids = new Set(CATALOG.map((entry) => entry.id))

export function useBookmarks() {
  const [saved, save, temporary] = useLocalList('aioworld.resources.saved', (id) => ids.has(id))
  function toggle(id) {
    save(saved.includes(id) ? saved.filter((key) => key !== id) : [...saved, id])
  }
  return { saved, toggle, temporary }
}
