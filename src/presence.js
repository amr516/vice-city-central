import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { get, put } from './db/repository'

/** Fans conectados ahora (Supabase Realtime Presence). Devuelve null si no está configurado. */
export function useOnlineFans() {
  const [online, setOnline] = useState(null)
  useEffect(() => {
    if (!supabase) return
    let active = true, channel
    ;(async () => {
      let voter = await get('meta','voterId')
      if (!voter?.value) { voter = { key:'voterId', value: globalThis.crypto?.randomUUID?.() || `vcc-${Date.now()}-${Math.random().toString(36).slice(2)}` }; await put('meta',voter) }
      if (!active) return
      // Misma clave por persona => varias pestañas del mismo navegador cuentan como 1.
      channel = supabase.channel('vcc-online', { config: { presence: { key: voter.value } } })
      channel.on('presence', { event: 'sync' }, () => setOnline(Object.keys(channel.presenceState()).length)).subscribe(status => {
        if (status === 'SUBSCRIBED') channel.track({ since: new Date().toISOString() })
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') setOnline(null)
      })
    })().catch(() => setOnline(null))
    return () => { active = false; if (channel) supabase.removeChannel(channel) }
  }, [])
  return online
}
