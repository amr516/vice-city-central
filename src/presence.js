import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { getVoterId } from './votes'

/** Fans conectados ahora (Supabase Realtime Presence). Devuelve null si no está configurado. */
export function useOnlineFans() {
  const [online, setOnline] = useState(null)
  useEffect(() => {
    if (!supabase) return
    // Misma clave por persona => varias pestañas del mismo navegador cuentan como 1.
    const channel = supabase.channel('vcc-online', { config: { presence: { key: getVoterId() } } })
    channel
      .on('presence', { event: 'sync' }, () => setOnline(Object.keys(channel.presenceState()).length))
      .subscribe(status => {
        if (status === 'SUBSCRIBED') channel.track({ since: new Date().toISOString() })
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') setOnline(null)
      })
    return () => { supabase.removeChannel(channel) }
  }, [])
  return online
}
