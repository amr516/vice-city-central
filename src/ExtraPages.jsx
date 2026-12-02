import { useEffect, useState } from 'react'
import { characters, locations, news, stories, vehicles } from './data'
import { clearAllData, exportData, getAll, importData, put } from './db/repository'

const Heading = ({ eyebrow, title, sub }) => <header className="section-title"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p>{sub}</p></div></header>

export function DetailPage({ page, id, saved, toggleSave, go, vote }) {
  const [note, setNote] = useState(''), [loaded, setLoaded] = useState(false), [broken, setBroken] = useState(false)
  const list = page === 'Characters' ? characters : page === 'Vehicles' ? vehicles : locations
  const item = list.find(x => x.id === id)
  useEffect(() => { let active = true; getAll('notes').then(rows => { if (active) setNote(rows.find(x => x.id === `${page}:${id}`)?.text || '') }).finally(() => active && setLoaded(true)); return () => { active = false } }, [page, id])
  if (!item) return <section><Heading eyebrow="FICHA" title="No encontrado" sub="No hay contenido con ese identificador."/><button className="btn-primary" onClick={() => go(page)}>Volver a la lista</button></section>
  const isCharacter = page === 'Characters', previous = list[(list.indexOf(item) - 1 + list.length) % list.length], next = list[(list.indexOf(item) + 1) % list.length]
  const related = isCharacter
    ? [...(item.relatedCharacters || []).map(x => [characters.find(a => a.id === x), 'Characters']), ...(item.relatedVehicles || []).map(x => [vehicles.find(a => a.id === x), 'Vehicles']), ...(item.relatedPlaces || []).map(x => [locations.find(a => a.id === x), 'Places'])]
    : page === 'Vehicles'
      ? vehicles.filter(x => x.id !== id && x.kind === item.kind).map(x => [x, 'Vehicles'])
      : [...(item.relatedPlaces || []).map(x => [locations.find(a => a.id === x), 'Places']), ...(item.relatedCharacters || []).map(x => [characters.find(a => a.id === x), 'Characters']), ...(item.relatedVehicles || []).map(x => [vehicles.find(a => a.id === x), 'Vehicles'])]
  const official = isCharacter || item.confirmed
  return <article className="detail-page">
    <button className="back-link" onClick={() => go(page)}>← Volver a la lista</button>
    <div className="detail-head">{isCharacter && (broken ? <div className="detail-fallback" aria-label={`Sin foto disponible de ${item.name}`}>{item.name.split(' ').map(x => x[0]).join('')}</div> : <img src={item.image} alt={item.name} loading="lazy" onError={() => setBroken(true)}/>)}
      <div><div className="eyebrow">{isCharacter ? item.role : item.kind}</div><h1>{item.name}</h1><p>{item.longDescription || item.bio || item.detail}</p>
        <p className={`catalog-status ${official ? 'confirmed' : ''}`}>{official ? 'Nombre oficial' : 'Por confirmar · visto en material, nombre sin confirmar'}</p>
        <a href={item.sourceUrl || item.source || 'https://www.rockstargames.com/VI'} target="_blank" rel="noreferrer">Fuente de Rockstar</a>
        <div className="detail-actions"><button className="btn-ghost" aria-pressed={saved.includes(id)} onClick={() => toggleSave(id)}>{saved.includes(id) ? 'Quitar favorito' : 'Añadir a favoritos'}</button>{isCharacter && <button className="vote-btn" onClick={() => vote(id)}>Votar</button>}</div>
      </div>
    </div>
    {isCharacter && <blockquote>“{item.quote}”</blockquote>}
    {related.some(([x]) => x) && <section><Heading eyebrow="FICHAS VINCULADAS" title="Relacionado con" sub="Vínculos respaldados por las descripciones existentes."/>{related.filter(([x]) => x).map(([x, group]) => <button className="related-link" key={`${group}-${x.id}`} onClick={() => go(group, x.id)}>{x.name}</button>)}</section>}
    <Heading eyebrow="TU ESPACIO" title="Nota personal" sub="La nota se guarda en IndexedDB de este navegador."/>
    <textarea aria-label="Nota personal" value={note} onChange={e => setNote(e.target.value)} placeholder="Escribe una nota privada…"/>
    <button className="btn-primary" onClick={() => put('notes', { id: `${page}:${id}`, type: page, itemId: id, text: note, updatedAt: new Date().toISOString() })}>Guardar nota</button>{!loaded && <small>Cargando nota…</small>}
    <div className="reader-controls"><button className="btn-ghost" onClick={() => go(page, previous.id)}>Anterior · {previous.name}</button><button className="btn-primary" onClick={() => go(page, next.id)}>Siguiente · {next.name}</button></div>
  </article>
}

export function SearchPage({ go }) {
  const [query, setQuery] = useState('')
  useEffect(() => { const onKey = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); document.getElementById('vcc-search')?.focus() } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey) }, [])
  const rows = [...news.map(x => ({ ...x, group: 'News', label: x.title, text: `${x.title} ${x.excerpt}` })), ...characters.map(x => ({ ...x, group: 'Characters', label: x.name, text: `${x.name} ${x.role} ${x.bio}` })), ...vehicles.map(x => ({ ...x, group: 'Vehicles', label: x.name, text: `${x.name} ${x.kind} ${x.detail}` })), ...locations.map(x => ({ ...x, group: 'Places', label: x.name, text: `${x.name} ${x.kind} ${x.detail}` })), ...stories.map(x => ({ ...x, group: 'Mini Stories', label: x.title, text: `${x.title} ${x.excerpt}` }))]
  const matches = query ? rows.filter(x => x.text.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es'))) : []
  const labels = { News: 'Noticias', Characters: 'Personajes', Vehicles: 'Vehículos', Places: 'Localidades', 'Mini Stories': 'Mini relatos' }
  return <><Heading eyebrow="BUSCADOR GLOBAL" title="Buscar" sub="Busca noticias, personajes, vehículos, lugares y relatos. Atajo Ctrl/Cmd + K."/><input id="vcc-search" autoFocus aria-label="Buscar en Vice City Central" value={query} onChange={e => setQuery(e.target.value)} placeholder="Escribe para buscar…"/>
    {Object.keys(labels).map(group => { const subset = matches.filter(x => x.group === group); return subset.length ? <section className="search-group" key={group}><h3>{labels[group]}</h3>{subset.map(x => <button key={`${group}-${x.id}`} onClick={() => go(group, x.id)}>{x.label}<small>{x.excerpt || x.role || x.kind || x.genre}</small></button>)}</section> : null })}{query && !matches.length && <p>No hay resultados para esa búsqueda.</p>}</>
}

export function TimelinePage({ go }) {
  const categories = ['Todas', ...new Set(news.map(x => x.category))], [filter, setFilter] = useState('Todas')
  return <><Heading eyebrow="ARCHIVO" title="Cronología" sub="Noticias incluidas en el archivo, ordenadas por fecha."/><div className="tabs">{categories.map(x => <button key={x} className={filter === x ? 'selected' : ''} onClick={() => setFilter(x)}>{x}</button>)}</div>
    {[...news].sort((a, b) => b.date.localeCompare(a.date)).filter(x => filter === 'Todas' || x.category === filter).map(x => <article className="timeline-entry" key={x.id}><time>{x.date}</time><h3><button className="timeline-link" onClick={() => go('News', x.id)}>{x.title}</button></h3><p>{x.excerpt}</p></article>)}</>
}

export function MapPage({ go }) {
  return <><Heading eyebrow="ESQUEMA ORIENTATIVO" title="Mapa de Leonida" sub="Diagrama propio para explorar las fichas; no es un mapa oficial ni representa ubicaciones exactas."/>
    <svg className="leonida-map" viewBox="0 0 640 420" role="img" aria-label="Diagrama orientativo de regiones de Leonida"><path d="M80 80Q220 10 335 78T565 90L530 300Q400 390 260 320T80 340Z" fill="#162c38" stroke="#39d9dc" strokeWidth="3"/>
      {locations.map((item, i) => { const x = 120 + (i % 4) * 120, y = 110 + Math.floor(i / 4) * 110; return <g key={item.id} tabIndex="0" role="link" aria-label={`Abrir ${item.name}`} onClick={() => go('Places', item.id)} onKeyDown={e => e.key === 'Enter' && go('Places', item.id)}><circle cx={x} cy={y} r="11" fill="#ff5eae"/><text x={x + 15} y={y + 4} fill="white" fontSize="12">{item.name}</text></g> })}</svg></>
}

export function ComparePage() {
  const [ids, setIds] = useState([])
  const toggle = id => setIds(current => current.includes(id) ? current.filter(x => x !== id) : current.length < 3 ? [...current, id] : current)
  return <><Heading eyebrow="GARAJE" title="Comparador de vehículos" sub="Selecciona dos o tres fichas. Sin estadísticas de rendimiento inventadas."/><div className="compare-options">{vehicles.map(x => <label key={x.id}><input type="checkbox" checked={ids.includes(x.id)} onChange={() => toggle(x.id)}/>{x.name}</label>)}</div>
    {ids.length >= 2 && <table className="compare-table"><tbody>{['Categoría', 'Estado oficial', 'Descripción'].map((field, row) => <tr key={field}><th>{field}</th>{ids.map(id => { const item = vehicles.find(x => x.id === id); return <td key={id}>{row === 0 ? item.kind : row === 1 ? (item.official ? 'Nombre oficial' : 'Por confirmar') : item.detail}</td> })}</tr>)}</tbody></table>}</>
}

const questions = [
  ['¿Quién tiene un astillero?', 'Brian Heder'], ['¿Quién es protagonista?', 'Lucia Caminos'], ['¿Qué personaje pasó por el ejército?', 'Jason Duval'],
  ['¿Qué localidad es un archipiélago?', 'Leonida Keys'], ['¿Qué región es de humedales?', 'Grassrivers'], ['¿Quién dirige Only Raw Records?', 'Dre’Quan Priest'],
  ['¿Qué personaje es ladrón de bancos?', 'Raul Bautista'], ['¿Qué localidad es un parque nacional?', 'Parque Nacional Mount Kalaga'],
  ['¿Qué categoría tiene Dinka Enduro?', 'Moto'], ['¿Quién es rapero local?', 'DWNPLY']
]
export function QuizPage() {
  const [index, setIndex] = useState(0), [score, setScore] = useState(0), [done, setDone] = useState(false)
  const answer = questions[index]?.[1], pool = [...new Set(questions.map(x => x[1]).filter(x => x !== answer))]
  const options = [answer, ...Array.from({ length: 3 }, (_, n) => pool[(index * 3 + n) % pool.length])]
  const choose = async selected => { const next = score + Number(selected === answer); if (index === questions.length - 1) { setScore(next); setDone(true); await put('quizResults', { score: next, total: questions.length, date: new Date().toISOString() }) } else { setScore(next); setIndex(index + 1) } }
  return <><Heading eyebrow="10 PREGUNTAS" title="Quiz de GTA VI" sub="Preguntas generadas a partir de las fichas existentes."/>{done ? <p>Resultado: {score} de {questions.length}</p> : <article className="poll-card"><p>{index + 1}/10 · {questions[index][0]}</p>{[...new Set(options)].map(x => <button className="quiz-option" key={x} onClick={() => choose(x)}>{x}</button>)}</article>}</>
}

export function ProfilePage({ saved, mine, visits, go }) {
  const [notes, setNotes] = useState([]), [scores, setScores] = useState([]), [message, setMessage] = useState('')
  const refresh = () => Promise.all([getAll('notes'), getAll('quizResults')]).then(([n, q]) => { setNotes(n); setScores(q) })
  useEffect(() => { refresh() }, [])
  const download = async () => { const blob = new Blob([JSON.stringify(await exportData(), null, 2)], { type: 'application/json' }), link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'vice-city-central-datos.json'; link.click(); URL.revokeObjectURL(link.href) }
  const upload = async event => { try { const file = event.target.files?.[0]; if (!file) return; await importData(JSON.parse(await file.text())); await refresh(); setMessage('Datos importados. Recarga para actualizar votos y favoritos.') } catch { setMessage('No se pudo importar: el archivo no es válido.') } }
  const erase = async () => { if (window.confirm('¿Borrar todos tus datos locales? Esta acción no se puede deshacer.')) { await clearAllData(); location.reload() } }
  const fav = id => { if (id.startsWith('n')) { const n = news.find(x => `n${x.id}` === id); return n ? <button key={id} onClick={() => go('News', n.id)}>{n.title}</button> : id } const c = characters.find(x => x.id === id), v = vehicles.find(x => x.id === id), l = locations.find(x => x.id === id); return <button key={id} onClick={() => c ? go('Characters', id) : v ? go('Vehicles', id) : l ? go('Places', id) : undefined}>{c?.name || v?.name || l?.name || id}</button> }
  return <><Heading eyebrow="SOLO EN ESTE NAVEGADOR" title="Mi colección" sub="Tus datos se guardan solo en este navegador."/><div className="profile-stats"><span>Visitas: {visits}</span><span>Favoritos: {saved.length}</span><span>Votos: {Object.keys(mine).length}</span><span>Notas: {notes.length}</span><span>Quizzes: {scores.length}</span><span>Mejor resultado: {Math.max(0, ...scores.map(x => x.score))}</span></div>
    <h3>Favoritos</h3>{saved.length ? saved.map(fav) : <p>Aún no has guardado favoritos.</p>}<h3>Mis votos</h3>{Object.entries(mine).length ? Object.entries(mine).map(([key, value]) => <p key={key}>{key}: {value}</p>) : <p>Aún no has votado.</p>}
    <h3>Mis notas</h3>{notes.length ? notes.map(x => <p key={x.id}>{x.itemId}: {x.text}</p>) : <p>Aún no has escrito notas.</p>}<h3>Resultados del quiz</h3>{scores.length ? scores.map(x => <p key={x.id}>{x.score}/{x.total} · {new Date(x.date).toLocaleDateString('es')}</p>) : <p>Aún no has completado el quiz.</p>}
    <div className="profile-actions"><button className="btn-primary" onClick={download}>Exportar datos JSON</button><label className="btn-ghost import-label">Importar JSON<input type="file" accept="application/json,.json" onChange={upload}/></label><button className="btn-ghost" onClick={erase}>Borrar todos mis datos</button></div>{message && <p role="status">{message}</p>}</>
}

export function TopVotedPage({ items }) { return <><Heading eyebrow="VOTOS LOCALES" title="Lo más votado" sub="Elementos ordenados por los votos registrados en este navegador."/>{items.filter(x => x.votes > 0).map((x, i) => <p key={x.id}>{i + 1}. {x.name} · {x.votes}</p>)}</> }
