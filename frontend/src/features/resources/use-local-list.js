import { useState } from 'react'
import { isTemporary, readList, writeList } from './storage.js'

export default function useLocalList(key, valid) {
  const [items, setItems] = useState(() => readList(key, valid))
  const [temporary, setTemporary] = useState(() => isTemporary(key))

  function save(next) {
    setTemporary(!writeList(key, next))
    setItems(next)
  }

  return [items, save, temporary]
}
