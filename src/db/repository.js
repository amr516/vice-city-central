import { openDB, storeNames } from './db'

const memory = Object.fromEntries(storeNames.map(name => [name, new Map()]))
let degraded = false
export const isMemoryMode = () => degraded

async function operation(store, action, value) {
  try {
    const db = await openDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(store, action === 'getAll' || action === 'get' || action === 'count' ? 'readonly' : 'readwrite')
      const os = tx.objectStore(store)
      let req
      if (action === 'getAll') req = os.getAll()
      if (action === 'get') req = os.get(value)
      if (action === 'put') req = os.put(value)
      if (action === 'delete') req = os.delete(value)
      if (action === 'clear') req = os.clear()
      if (action === 'count') req = os.count()
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
      tx.onabort = () => reject(tx.error || new Error('Error de almacenamiento'))
    })
  } catch (error) {
    degraded = true
    const map = memory[store]
    if (action === 'getAll') return [...map.values()]
    if (action === 'get') return map.get(value)
    if (action === 'put') {
      const key = value.key ?? value.id ?? (store === 'quizResults' ? map.size + 1 : undefined)
      const row = store === 'quizResults' && value.id == null ? { ...value, id: key } : value
      map.set(key, row)
      return key
    }
    if (action === 'delete') return map.delete(value)
    if (action === 'clear') return map.clear()
    if (action === 'count') return map.size
    throw error
  }
}
export const getAll = store => operation(store, 'getAll')
export const get = (store, key) => operation(store, 'get', key)
export const put = (store, value) => operation(store, 'put', value)
export const del = (store, key) => operation(store, 'delete', key)
export { del as delete }
export const clear = store => operation(store, 'clear')
export const count = store => operation(store, 'count')
export const remove = del

export async function registerVote(kind, scope, option) {
  const key = `${kind}:${scope}`
  try {
    const db = await (await import('./db')).openDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(['votes','counts'], 'readwrite'), vs = tx.objectStore('votes'), cs = tx.objectStore('counts')
      const check = vs.get(key)
      check.onsuccess = () => {
        if (check.result) { resolve('already'); return }
        vs.put({ key, kind, scope, option, date: new Date().toISOString() })
        const countKey = kind === 'ranking' ? `${kind}:${scope}` : `${kind}:${scope}:${option}`
        const countReq = cs.get(countKey)
        countReq.onsuccess = () => cs.put({ key: countKey, kind, scope, option: kind === 'poll' ? option : undefined, total: (countReq.result?.total || 0) + 1 })
      }
      tx.oncomplete = () => resolve('ok')
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
  } catch {
    degraded = true
    const m = memory.votes
    if (m.has(key)) return 'already'
    m.set(key, { key, kind, scope, option, date: new Date().toISOString() })
    const countKey = kind === 'ranking' ? `${kind}:${scope}` : `${kind}:${scope}:${option}`
    const row = memory.counts.get(countKey)
    memory.counts.set(countKey, { key: countKey, kind, scope, option: kind === 'poll' ? option : undefined, total: (row?.total || 0) + 1 })
    return 'ok'
  }
}

export async function undoVote(kind, scope, option) {
  const key = `${kind}:${scope}`, countKey = kind === 'ranking' ? `${kind}:${scope}` : `${kind}:${scope}:${option}`
  try {
    const db = await (await import('./db')).openDB()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(['votes','counts'], 'readwrite'), vs = tx.objectStore('votes'), cs = tx.objectStore('counts')
      vs.delete(key)
      const req = cs.get(countKey)
      req.onsuccess = () => { const total = req.result?.total || 0; if (total <= 1) cs.delete(countKey); else cs.put({ ...req.result, total: total - 1 }) }
      tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error)
    })
  } catch {
    degraded = true
    memory.votes.delete(key)
    const row = memory.counts.get(countKey)
    if ((row?.total || 0) <= 1) memory.counts.delete(countKey)
    else memory.counts.set(countKey, { ...row, total: row.total - 1 })
  }
}

export async function exportData() {
  const data = {}
  for (const name of storeNames) data[name] = await getAll(name)
  return { schemaVersion: 1, exportedAt: new Date().toISOString(), data }
}
export async function importData(payload) {
  if (!payload || payload.schemaVersion !== 1 || !payload.data || !storeNames.every(s => Array.isArray(payload.data[s]))) throw new Error('Archivo JSON no válido')
  for (const name of storeNames) for (const item of payload.data[name]) {
    if (!item || (item.key == null && item.id == null) || typeof item !== 'object' || Array.isArray(item)) throw new Error(`Registro no válido en ${name}`)
  }
  for (const name of storeNames) {
    await clear(name)
    for (const item of payload.data[name]) await put(name, item)
  }
}

export async function migrateLegacy(storage = globalThis.localStorage) {
  if (!storage) return false
  const done = await get('meta', 'legacyMigration')
  if (done?.value) return false
  const parse = key => { try { return JSON.parse(storage.getItem(key)) } catch { return null } }
  try {
    const votes = parse('vcc-my-votes') || {}
    for (const [key, option] of Object.entries(votes)) {
      const [kind, ...scopeParts] = key.split(':'); const scope = scopeParts.join(':')
      if (kind && scope) await put('votes', { key, kind, scope, option, date: new Date().toISOString() })
    }
    const counts = parse('vcc-local-counts') || {}
    for (const kind of ['ranking', 'poll']) for (const [scope, value] of Object.entries(counts[kind] || {})) {
      if (kind === 'ranking') await put('counts', { key: `ranking:${scope}`, kind, scope, total: Number(value) || 0 })
      else for (const [option, total] of Object.entries(value || {})) await put('counts', { key: `poll:${scope}:${option}`, kind, scope, option, total: Number(total) || 0 })
    }
    const saved = parse('vcc-saved') || []
    for (const id of saved) await put('favorites', { id: String(id), type: String(id).startsWith('n') ? 'news' : 'item', date: new Date().toISOString() })
    const voterId = storage.getItem('vcc-voter-id')
    if (voterId) await put('meta', { key: 'voterId', value: voterId })
    // No borres la copia persistente antigua si solo se pudo escribir en RAM.
    if (!degraded) {
      for (const key of ['vcc-my-votes', 'vcc-local-counts', 'vcc-saved', 'vcc-voter-id']) storage.removeItem(key)
      await put('meta', { key: 'legacyMigration', value: true })
    }
    return true
  } catch (error) { throw error }
}
