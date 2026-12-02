import { useCallback, useEffect, useState } from 'react'
import { getAll, getOrCreateVoterId, registerVote, undoVote } from './db/repository'
import { supabase } from './supabase'

const EMPTY = { ranking: {}, poll: {} }
const toCounts = rows => rows.reduce((acc, row) => {
  if (row.kind === 'ranking') acc.ranking[row.scope] = (acc.ranking[row.scope] || 0) + row.total
  else (acc.poll[row.scope] ||= {})[row.option] = (acc.poll[row.scope][row.option] || 0) + row.total
  return acc
}, { ranking: {}, poll: {} })

export function useVotes() {
  const [counts, setCounts] = useState(EMPTY)
  const [mine, setMine] = useState({})
  const [syncError, setSyncError] = useState(false)
  const refresh = useCallback(async () => {
    const [votes, localCounts] = await Promise.all([getAll('votes'), getAll('counts')])
    setMine(Object.fromEntries(votes.map(row => [row.key, row.option])))
    if (supabase) {
      const { data, error } = await supabase.from('vote_counts').select('kind,scope,option,total')
      if (!error) { setCounts(toCounts(data || [])); setSyncError(false); return }
      setSyncError(true)
    }
    setCounts(toCounts(localCounts))
  }, [])
  useEffect(() => {
    refresh()
    window.addEventListener('vcc:db-ready', refresh)
    const timer = supabase ? setInterval(refresh, 20000) : null
    return () => { if (timer) clearInterval(timer); window.removeEventListener('vcc:db-ready', refresh) }
  }, [refresh])

  const cast = async (kind, scope, option) => {
    if (mine[`${kind}:${scope}`]) return 'already'
    const localResult = await registerVote(kind, scope, option)
    if (localResult === 'already') return 'already'
    if (supabase) {
      try {
        const { error } = await supabase.from('votes').insert({ kind, scope, option, voter_id: await getOrCreateVoterId() })
        if (error?.code === '23505') { await undoVote(kind, scope, option); await refresh(); return 'already' }
        if (error) setSyncError(true)
        else await refresh()
      } catch { setSyncError(true) }
    } else await refresh()
    return 'ok'
  }
  return { counts, mine, cast, syncError, isShared: !!supabase }
}
