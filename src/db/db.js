const DB_NAME = 'vice-city-central'
const DB_VERSION = 1
const STORES = ['votes', 'counts', 'favorites', 'notes', 'quizResults', 'settings', 'meta']

let opening
export function openDB() {
  if (!globalThis.indexedDB) return Promise.reject(new Error('IndexedDB no disponible'))
  if (opening) return opening
  opening = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = event => {
      const db = request.result
      // Cada versión futura tendrá su migración incremental aquí.
      if (event.oldVersion < 1) {
        db.createObjectStore('votes', { keyPath: 'key' })
        db.createObjectStore('counts', { keyPath: 'key' })
        db.createObjectStore('favorites', { keyPath: 'id' })
        db.createObjectStore('notes', { keyPath: 'id' })
        db.createObjectStore('quizResults', { keyPath: 'id', autoIncrement: true })
        db.createObjectStore('settings', { keyPath: 'key' })
        db.createObjectStore('meta', { keyPath: 'key' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => { opening = null; reject(request.error) }
    request.onblocked = () => { opening = null; reject(new Error('Base de datos bloqueada')) }
  })
  return opening
}
export const storeNames = STORES
