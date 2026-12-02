import { useCallback, useEffect, useState } from 'react'
import * as repo from './repository'

function useStore(store) {
  const [items, setItems] = useState([])
  const refresh = useCallback(async () => setItems(await repo.getAll(store)), [store])
  useEffect(() => { refresh() }, [refresh])
  return { items, refresh, put: async item => { await repo.put(store, item); await refresh() }, remove: async key => { await repo.del(store, key); await refresh() } }
}
export const useVotes = () => useStore('votes')
export const useFavorites = () => useStore('favorites')
export const useNotes = () => useStore('notes')
export const useSettings = () => useStore('settings')
export const useQuizResults = () => useStore('quizResults')
let visitCountPromise
export function useVisits() {
  const [visits, setVisits] = useState(0)
  useEffect(() => { if (!visitCountPromise) visitCountPromise = (async () => { const old = await repo.get('meta', 'visits'); const next = (old?.value || 0) + 1; await repo.put('meta', { key: 'visits', value: next }); if (!await repo.get('meta', 'firstVisit')) await repo.put('meta', { key: 'firstVisit', value: new Date().toISOString() }); return next })(); visitCountPromise.then(setVisits).catch(()=>setVisits(1)) }, [])
  return visits
}
