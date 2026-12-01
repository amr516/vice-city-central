import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase'

const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback } catch { return fallback } }
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* modo privado / cuota */ } }

export function getVoterId() {
  let id = localStorage.getItem('vcc-voter-id')
  if (!id) {
    id = globalThis.crypto?.randomUUID?.() ??
      'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16) })
    try { localStorage.setItem('vcc-voter-id', id) } catch { /* ignore */ }
  }
  return id
}

const EMPTY = { ranking: {}, poll: {} }

const rowsToCounts = rows => rows.reduce((acc, r) => {
  if (r.kind === 'ranking') acc.ranking[r.scope] = (acc.ranking[r.scope] || 0) + r.total
  else (acc.poll[r.scope] ||= {})[r.option] = r.total
  return acc
}, { ranking: {}, poll: {} })

const bump = (c, kind, scope, option, d) => kind === 'ranking'
  ? { ...c, ranking: { ...c.ranking, [scope]: Math.max(0, (c.ranking[scope] || 0) + d) } }
  : { ...c, poll: { ...c.poll, [scope]: { ...(c.poll[scope] || {}), [option]: Math.max(0, ((c.poll[scope] || {})[option] || 0) + d) } } }

/** Todos los contadores empiezan en 0 y suben con cada voto. */
export function useVotes() {
  const [counts, setCounts] = useState(() => supabase ? EMPTY : read('vcc-local-counts', EMPTY))
  const [mine, setMine] = useState(() => read('vcc-my-votes', {}))
  const [syncError, setSyncError] = useState(false)

  const refresh = useCallback(async () => {
    if (!supabase) return
    const { data, error } = await supabase.from('vote_counts').select('kind,scope,option,total')
    if (error) { setSyncError(true); return }
    setSyncError(false); setCounts(rowsToCounts(data))
  }, [])

  useEffect(() => {
    refresh()
    if (!supabase) return
    const t = setInterval(refresh, 20000)
    return () => clearInterval(t)
  }, [refresh])

  /** Devuelve 'ok' | 'already' | 'error' */
  const cast = async (kind, scope, option) => {
    const key = `${kind}:${scope}`
    if (mine[key]) return 'already'
    const nextMine = { ...mine, [key]: option }
    setMine(nextMine); write('vcc-my-votes', nextMine)
    setCounts(c => bump(c, kind, scope, option, 1))

    if (!supabase) { write('vcc-local-counts', bump(counts, kind, scope, option, 1)); return 'ok' }

    const { error } = await supabase.from('votes').insert({ kind, scope, option, voter_id: getVoterId() })
    if (!error) { refresh(); return 'ok' }
    setCounts(c => bump(c, kind, scope, option, -1))            // deshacer voto optimista
    if (error.code === '23505') { refresh(); return 'already' } // la base de datos ya tenía tu voto
    const { [key]: _removed, ...rest } = nextMine
    setMine(rest); write('vcc-my-votes', rest)
    return 'error'
  }

  return { counts, mine, cast, syncError, isShared: !!supabase }
}
