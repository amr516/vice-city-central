import { useCallback, useEffect, useState } from 'react'
import { getAll, registerVote } from './db/repository'

const EMPTY = { ranking: {}, poll: {} }
export function useVotes() {
  const [counts, setCounts] = useState(EMPTY)
  const [mine, setMine] = useState({})
  const [syncError] = useState(false)
  const refresh = useCallback(async () => {
    const [votes, rows] = await Promise.all([getAll('votes'), getAll('counts')])
    setMine(Object.fromEntries(votes.map(v => [v.key, v.option])))
    const next = { ranking: {}, poll: {} }
    rows.forEach(r => { if (r.kind === 'ranking') next.ranking[r.scope] = r.total; else if (r.kind === 'poll') (next.poll[r.scope] ||= {})[r.option] = r.total })
    setCounts(next)
  }, [])
  useEffect(() => { refresh() }, [refresh])
  const cast = async (kind, scope, option) => {
    const key = `${kind}:${scope}`
    if (mine[key]) return 'already'
    try {
      const result = await registerVote(kind, scope, option)
      if (result === 'already') return 'already'
      await refresh()
      return 'ok'
    } catch { return 'error' }
  }
  return { counts, mine, cast, syncError, isShared: false }
}
