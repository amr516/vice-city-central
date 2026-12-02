import { DB_NAME, STORES, openDB } from './db'

const memory = Object.fromEntries(STORES.map(name => [name, new Map()]))
let memoryMode = false
export const isMemoryMode = () => memoryMode
function enableMemoryMode() {
  if (memoryMode) return
  memoryMode = true
  globalThis.window?.dispatchEvent(new Event('vcc:storage-fallback'))
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('Error de IndexedDB'))
  })
}

async function run(store, mode, action, value) {
  try {
    const db = await openDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode)
      const objectStore = tx.objectStore(store)
      let request
      if (action === 'getAll') request = objectStore.getAll()
      if (action === 'get') request = objectStore.get(value)
      if (action === 'put') request = objectStore.put(value)
      if (action === 'delete') request = objectStore.delete(value)
      if (action === 'clear') request = objectStore.clear()
      if (action === 'count') request = objectStore.count()
      let result
      request.onsuccess = () => { result = request.result }
      request.onerror = () => reject(request.error)
      tx.oncomplete = () => resolve(result)
      tx.onerror = () => reject(tx.error || new Error('Error al escribir IndexedDB'))
      tx.onabort = () => reject(tx.error || new Error('Operación local cancelada'))
    })
  } catch (error) {
    enableMemoryMode()
    const records = memory[store]
    if (action === 'getAll') return [...records.values()]
    if (action === 'get') return records.get(value)
    if (action === 'put') {
      const key = value.key ?? value.id ?? (store === 'quizResults' ? records.size + 1 : undefined)
      records.set(key, store === 'quizResults' && value.id == null ? { ...value, id: key } : value)
      return key
    }
    if (action === 'delete') return records.delete(value)
    if (action === 'clear') return records.clear()
    if (action === 'count') return records.size
    throw error
  }
}

export const getAll = store => run(store, 'readonly', 'getAll')
export const get = (store, key) => run(store, 'readonly', 'get', key)
export const put = (store, value) => run(store, 'readwrite', 'put', value)
export const del = (store, key) => run(store, 'readwrite', 'delete', key)
export { del as delete }
export const clear = store => run(store, 'readwrite', 'clear')
export const count = store => run(store, 'readonly', 'count')

export async function registerVote(kind, scope, option) {
  const key = `${kind}:${scope}`
  try {
    const db = await openDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(['votes', 'counts'], 'readwrite')
      const votes = tx.objectStore('votes'), counts = tx.objectStore('counts')
      const voteRequest = votes.get(key)
      let outcome = 'ok'
      voteRequest.onsuccess = () => {
        if (voteRequest.result) { outcome = 'already'; return }
        votes.put({ key, kind, scope, option, date: new Date().toISOString() })
        const countKey = kind === 'ranking' ? `${kind}:${scope}` : `${kind}:${scope}:${option}`
        const countRequest = counts.get(countKey)
        countRequest.onsuccess = () => counts.put({ key: countKey, kind, scope, option: kind === 'poll' ? option : undefined, total: (countRequest.result?.total || 0) + 1 })
      }
      tx.oncomplete = () => resolve(outcome)
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
  } catch {
    enableMemoryMode()
    if (memory.votes.has(key)) return 'already'
    memory.votes.set(key, { key, kind, scope, option, date: new Date().toISOString() })
    const countKey = kind === 'ranking' ? `${kind}:${scope}` : `${kind}:${scope}:${option}`
    const old = memory.counts.get(countKey)
    memory.counts.set(countKey, { key: countKey, kind, scope, option: kind === 'poll' ? option : undefined, total: (old?.total || 0) + 1 })
    return 'ok'
  }
}

export async function undoVote(kind, scope, option) {
  const key = `${kind}:${scope}`, countKey = kind === 'ranking' ? `${kind}:${scope}` : `${kind}:${scope}:${option}`
  try {
    const db = await openDB()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(['votes', 'counts'], 'readwrite')
      tx.objectStore('votes').delete(key)
      const counts = tx.objectStore('counts'), req = counts.get(countKey)
      req.onsuccess = () => {
        const total = req.result?.total || 0
        if (total <= 1) counts.delete(countKey)
        else counts.put({ ...req.result, total: total - 1 })
      }
      tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error)
    })
  } catch {
    enableMemoryMode()
    memory.votes.delete(key)
    const row = memory.counts.get(countKey)
    if ((row?.total || 0) <= 1) memory.counts.delete(countKey)
    else memory.counts.set(countKey, { ...row, total: row.total - 1 })
  }
}

export async function getOrCreateVoterId() {
  let row = await get('meta', 'voterId')
  if (row?.value) return row.value
  const value = globalThis.crypto?.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16) })
  await put('meta', { key: 'voterId', value })
  return value
}

export async function exportData() {
  const data = Object.fromEntries(await Promise.all(STORES.map(async name => [name, await getAll(name)])))
  return { schemaVersion: 1, exportedAt: new Date().toISOString(), data }
}

export async function importData(payload) {
  if (!payload || payload.schemaVersion !== 1 || !payload.data || !STORES.every(s => Array.isArray(payload.data[s]))) throw new Error('El archivo no tiene un formato de Vice City Central válido')
  for (const store of STORES) for (const row of payload.data[store]) {
    if (!row || typeof row !== 'object' || Array.isArray(row) || (row.key == null && row.id == null)) throw new Error(`Registro inválido en ${store}`)
  }
  // Valida todo antes de reemplazar datos para evitar importaciones parciales por JSON mal formado.
  for (const store of STORES) {
    await clear(store)
    for (const row of payload.data[store]) await put(store, row)
  }
}

export async function migrateLegacy(storage = globalThis.localStorage) {
  if (!storage) return false
  if ((await get('meta', 'legacyMigration'))?.value) return false
  const parse = key => { try { return JSON.parse(storage.getItem(key)) } catch { return null } }
  const votes = parse('vcc-my-votes') || {}
  const oldCounts = parse('vcc-local-counts') || {}
  const favorites = parse('vcc-saved') || []
  const oldVoterId = storage.getItem('vcc-voter-id')
  for (const [composite, option] of Object.entries(votes)) {
    const separator = composite.indexOf(':')
    if (separator <= 0) continue
    const kind = composite.slice(0, separator), scope = composite.slice(separator + 1)
    await put('votes', { key: composite, kind, scope, option, date: new Date().toISOString() })
  }
  for (const [scope, total] of Object.entries(oldCounts.ranking || {})) await put('counts', { key: `ranking:${scope}`, kind: 'ranking', scope, total: Number(total) || 0 })
  for (const [scope, options] of Object.entries(oldCounts.poll || {})) for (const [option, total] of Object.entries(options || {})) await put('counts', { key: `poll:${scope}:${option}`, kind: 'poll', scope, option, total: Number(total) || 0 })
  for (const id of favorites) await put('favorites', { id: String(id), type: String(id).startsWith('n') ? 'news' : 'item', date: new Date().toISOString() })
  if (oldVoterId) await put('meta', { key: 'voterId', value: oldVoterId })
  if (!memoryMode) {
    for (const key of ['vcc-voter-id', 'vcc-my-votes', 'vcc-local-counts', 'vcc-saved']) storage.removeItem(key)
    await put('meta', { key: 'legacyMigration', value: true })
    return true
  }
  return false
}

export async function clearAllData() {
  for (const store of STORES) await clear(store)
  try { for (const key of ['vcc-voter-id', 'vcc-my-votes', 'vcc-local-counts', 'vcc-saved']) globalThis.localStorage?.removeItem(key) } catch { /* el almacenamiento del navegador puede estar bloqueado */ }
}

export async function deleteDatabase() {
  if (!globalThis.indexedDB) return
  const db = await openDB()
  db.close()
  const request = indexedDB.deleteDatabase(DB_NAME)
  await requestResult(request)
}
