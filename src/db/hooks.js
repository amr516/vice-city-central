import { useCallback, useEffect, useState } from 'react'
import * as repository from './repository'

function useCollection(store) {
  const [items, setItems] = useState([])
  const refresh = useCallback(async () => setItems(await repository.getAll(store)), [store])
  useEffect(() => { refresh() }, [refresh])
  return {
    items, refresh,
    put: async item => { await repository.put(store, item); await refresh() },
    remove: async key => { await repository.del(store, key); await refresh() },
    clear: async () => { await repository.clear(store); await refresh() }
  }
}
export const useVotes = () => useCollection('votes')
export const useFavorites = () => useCollection('favorites')
export const useNotes = () => useCollection('notes')
export const useSettings = () => useCollection('settings')
export const useQuizResults = () => useCollection('quizResults')

let visitPromise
export function useVisits() {
  const [visits, setVisits] = useState(0)
  useEffect(() => {
    if (!visitPromise) visitPromise = (async () => {
      const current = await repository.get('meta', 'visits')
      const value = (current?.value || 0) + 1
      await repository.put('meta', { key: 'visits', value })
      if (!await repository.get('meta', 'firstVisit')) await repository.put('meta', { key: 'firstVisit', value: new Date().toISOString() })
      return value
    })()
    visitPromise.then(setVisits).catch(() => setVisits(1))
  }, [])
  return visits
}
