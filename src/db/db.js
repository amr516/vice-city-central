export const DB_NAME = 'vice-city-central'
export const DB_VERSION = 1
export const STORES = ['votes', 'counts', 'favorites', 'notes', 'quizResults', 'settings', 'meta']

let opening
export function openDB() {
  if (!globalThis.indexedDB) return Promise.reject(new Error('IndexedDB no disponible'))
  if (opening) return opening
  opening = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = event => {
      const db = request.result
      // Añadir aquí migraciones incrementales para las versiones siguientes.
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
    request.onsuccess = () => {
      const db = request.result
      db.onversionchange = () => db.close()
      resolve(db)
    }
    request.onerror = () => { opening = null; reject(request.error || new Error('No se pudo abrir IndexedDB')) }
    request.onblocked = () => { opening = null; reject(new Error('La base local está bloqueada en otra pestaña')) }
  })
  return opening
}
