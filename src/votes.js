import { useCallback, useEffect, useState } from 'react'
import { get, getAll, put, registerVote, undoVote } from './db/repository'
import { supabase } from './supabase'

const EMPTY = { ranking: {}, poll: {} }
const rowsToCounts = rows => rows.reduce((acc, r) => {
  if (r.kind === 'ranking') acc.ranking[r.scope] = (acc.ranking[r.scope] || 0) + r.total
  else (acc.poll[r.scope] ||= {})[r.option] = (acc.poll[r.scope][r.option] || 0) + r.total
  return acc
}, { ranking: {}, poll: {} })

async function voterId() {
  let row = await get('meta', 'voterId')
  if (!row?.value) {
    const value = globalThis.crypto?.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16) })
    row = { key: 'voterId', value }
    await put('meta', row)
  }
  return row.value
}

export function useVotes() {
  const [counts, setCounts] = useState(EMPTY)
  const [mine, setMine] = useState({})
  const [syncError, setSyncError] = useState(false)
  const refresh = useCallback(async () => {
    const [votes, localRows] = await Promise.all([getAll('votes'), getAll('counts')])
    setMine(Object.fromEntries(votes.map(v => [v.key, v.option])))
    if (supabase) {
      const { data, error } = await supabase.from('vote_counts').select('kind,scope,option,total')
      if (!error) { setCounts(rowsToCounts(data || [])); setSyncError(false); return }
      setSyncError(true)
    }
    setCounts(rowsToCounts(localRows))
  }, [])
  useEffect(() => {
    refresh()
    if (!supabase) return
    const timer = setInterval(refresh, 20000)
    return () => clearInterval(timer)
  }, [refresh])
  const cast = async (kind, scope, option) => {
    const key = `${kind}:${scope}`
    if (mine[key]) return 'already'
    try {
      const result = await registerVote(kind, scope, option)
      if (result === 'already') return 'already'
      if (supabase) {
        const { error } = await supabase.from('votes').insert({ kind, scope, option, voter_id: await voterId() })
        if (error?.code === '23505') { await undoVote(kind, scope, option); await refresh(); return 'already' }
        if (error) setSyncError(true)
        else await refresh()
      } else await refresh()
      return 'ok'
    } catch { return 'error' }
  }
  return { counts, mine, cast, syncError, isShared: !!supabase }
}
