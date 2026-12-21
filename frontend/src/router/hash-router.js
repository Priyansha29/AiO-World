import { useSyncExternalStore } from 'react'
import { routePath } from './routes.js'

export function getRoute() {
  return routePath(window.location.hash)
}

export function navigate(path) {
  window.location.hash = path
}

function subscribe(onChange) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

// A navigation can finish while a lazy page is still mounting.
export function useHashRoute() {
  return useSyncExternalStore(subscribe, getRoute)
}
