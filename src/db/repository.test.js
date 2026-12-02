import { beforeEach, describe, expect, it } from 'vitest'
import 'fake-indexeddb/auto'
import { clear, exportData, getAll, importData, migrateLegacy, put, registerVote } from './repository'

beforeEach(async () => { for (const store of ['votes','counts','favorites','notes','quizResults','settings','meta']) await clear(store) })

describe('repositorio IndexedDB', () => {
  it('solo permite un voto por categoría y mantiene el contador', async () => {
    expect(await registerVote('ranking','lucia','vote')).toBe('ok')
    expect(await registerVote('ranking','lucia','vote')).toBe('already')
    expect(await getAll('votes')).toHaveLength(1)
    expect((await getAll('counts'))[0].total).toBe(1)
  })
  it('guarda y borra favoritos', async () => { await put('favorites',{id:'lucia',type:'character'}); expect(await getAll('favorites')).toHaveLength(1); await clear('favorites'); expect(await getAll('favorites')).toHaveLength(0) })
  it('guarda notas por ficha', async () => { await put('notes',{id:'Places:vice-city',text:'Mi nota'}); expect((await getAll('notes'))[0].text).toBe('Mi nota') })
  it('exporta e importa JSON validado', async () => { await put('settings',{key:'theme',value:'dark'}); const data=await exportData(); await clear('settings'); await importData(data); expect(await getAll('settings')).toEqual([{key:'theme',value:'dark'}]); await expect(importData({})).rejects.toThrow() })
  it('migra las claves antiguas una sola vez', async () => {
    const values = new Map([['vcc-my-votes',JSON.stringify({'ranking:lucia':'vote'})],['vcc-local-counts',JSON.stringify({ranking:{lucia:3},poll:{}})],['vcc-saved',JSON.stringify(['lucia'])],['vcc-voter-id','visitor-1']])
    const storage = { getItem: key => values.get(key) ?? null, removeItem: key => values.delete(key) }
    expect(await migrateLegacy(storage)).toBe(true)
    expect((await getAll('votes'))[0].option).toBe('vote')
    expect((await getAll('favorites'))[0].id).toBe('lucia')
    expect(values.has('vcc-saved')).toBe(false)
    expect(await migrateLegacy(storage)).toBe(false)
  })
})
