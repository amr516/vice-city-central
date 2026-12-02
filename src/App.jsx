import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, Bell, BookOpen, Check, ChevronDown, ChevronRight, Clock3, Flame, Globe, Heart, Home, MapPin, Menu, MessageCircle, Newspaper, ShieldCheck, Sparkles, Trophy, Users, CarFront } from 'lucide-react'
import { characters, locations, news, polls, rankings, stories, vehicles } from './data'
import { useVotes } from './votes'
import { useOnlineFans } from './presence'
import { del, getAll, isMemoryMode, migrateLegacy, put } from './db/repository'
import { useVisits } from './db/hooks'
import { supabase } from './supabase'

const DetailPage = lazy(() => import('./ExtraPages').then(m => ({ default: m.DetailPage })))
const SearchPage = lazy(() => import('./ExtraPages').then(m => ({ default: m.SearchPage })))
const TimelinePage = lazy(() => import('./ExtraPages').then(m => ({ default: m.TimelinePage })))
const MapPage = lazy(() => import('./ExtraPages').then(m => ({ default: m.MapPage })))
const ComparePage = lazy(() => import('./ExtraPages').then(m => ({ default: m.ComparePage })))
const QuizPage = lazy(() => import('./ExtraPages').then(m => ({ default: m.QuizPage })))
const ProfilePage = lazy(() => import('./ExtraPages').then(m => ({ default: m.ProfilePage })))
const TopVotedPage = lazy(() => import('./ExtraPages').then(m => ({ default: m.TopVotedPage })))

const nav = [['Home', Home], ['News', Newspaper], ['Rankings', Trophy], ['Mini Stories', BookOpen], ['Characters', Users], ['Vehicles', CarFront], ['Places', MapPin], ['Community', MessageCircle], ['Search', Globe], ['Timeline', Clock3], ['Map', MapPin], ['Compare', CarFront], ['Quiz', Sparkles], ['Profile', Heart], ['Top voted', Flame]]

// Rutas por hash (#/news/3): el botón "atrás", F5 y los enlaces compartidos funcionan.
const ROUTES = { home: 'Home', news: 'News', rankings: 'Rankings', stories: 'Mini Stories', characters: 'Characters', vehicles: 'Vehicles', places: 'Places', community: 'Community', search: 'Search', timeline: 'Timeline', map: 'Map', compare: 'Compare', quiz: 'Quiz', profile: 'Profile', 'top-voted': 'Top voted' }
const SLUGS = Object.fromEntries(Object.entries(ROUTES).map(([k, v]) => [v, k]))
const parseHash = () => { const [, r, id] = window.location.hash.replace('#', '').split('/'); return { page: ROUTES[r] || 'Home', id: id || null } }

const formatDate = d => new Date(d).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/\./g, '').toUpperCase()
const readTime = n => Math.max(1, Math.round(`${n.excerpt} ${n.body.join(' ')}`.split(/\s+/).length / 200))

function App() {
  const [route, setRoute] = useState(parseHash)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [filter, setFilter] = useState('Todos')
  const [story, setStory] = useState(null)
  const [episode, setEpisode] = useState(0)
  const [toast, setToast] = useState('')
  const [saved, setSaved] = useState([])
  const [dataReady, setDataReady] = useState(false)
  const [storageWarning, setStorageWarning] = useState(false)
  const { counts, mine, cast, syncError, isShared } = useVotes()
  const online = useOnlineFans()
  const visits = useVisits()
  const page = route.page

  useEffect(() => { const on = () => setRoute(parseHash()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  useEffect(() => { if (route.page === 'Mini Stories' && route.id && stories.some(s => s.id === route.id)) { setStory(route.id); setEpisode(0) } }, [route.page, route.id])
  useEffect(() => { document.title = `${route.id ? 'Ficha' : page} · Vice City Central`; const meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = `Vice City Central: ${route.id ? 'ficha de contenido' : page.toLowerCase()} de la comunidad fan de GTA VI.` }, [page, route.id])
  useEffect(() => { const onFallback = () => setStorageWarning(true); window.addEventListener('vcc:storage-fallback', onFallback); return () => window.removeEventListener('vcc:storage-fallback', onFallback) }, [])
  useEffect(() => { (async () => { try { await migrateLegacy(); setSaved((await getAll('favorites')).map(x => x.id)); window.dispatchEvent(new Event('vcc:db-ready')) } catch { setSaved([]) } finally { setDataReady(true); setStorageWarning(isMemoryMode()) } })() }, [])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) }, [toast])
  const go = (p, id) => {
    window.location.hash = `/${SLUGS[p]}${id ? `/${id}` : ''}`
    setRoute({ page: p, id: id ? String(id) : null })
    setMobileOpen(false); setStory(null); window.scrollTo(0, 0)
  }

  const voteRank = async id => {
    const r = await cast('ranking', id, 'vote')
    setToast(r === 'ok' ? 'Voto añadido al ranking' : r === 'already' ? 'Ya has votado por este elemento' : 'No se pudo registrar el voto. Inténtalo de nuevo.')
  }
  const castPoll = async (pollId, option) => {
    const r = await cast('poll', pollId, option)
    setToast(r === 'ok' ? '¡Voto registrado!' : r === 'already' ? 'Ya has participado en esta encuesta' : 'No se pudo registrar el voto. Inténtalo de nuevo.')
  }
  const toggleSave = async id => { if (saved.includes(id)) { await del('favorites', id); setSaved(s => s.filter(x => x !== id)) } else { await put('favorites', { id, type: id.startsWith('n') ? 'news' : 'item', date: new Date().toISOString() }); setSaved(s => [...s, id]) } }

  const results = useMemo(() => rankings.map(x => ({ ...x, votes: counts.ranking[x.id] || 0 })).sort((a, b) => b.votes - a.votes), [counts])
  const totalVotes = results.reduce((a, b) => a + b.votes, 0)
  const filteredChars = characters.filter(c => filter === 'Todos' || c.type === filter)

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand" onClick={() => go('Home')} onKeyDown={e => e.key === 'Enter' && go('Home')} role="button" tabIndex={0}><div className="brand-mark"><span>VC</span></div><div><b>VICE CITY</b><small>CENTRAL <i>●</i></small></div></div>
      <div className="side-label">MENÚ PRINCIPAL</div>
      <nav>{nav.map(([label, Icon]) => { const es = { Home:'Inicio',News:'Noticias',Rankings:'Rankings','Mini Stories':'Mini relatos',Characters:'Personajes',Vehicles:'Vehículos',Places:'Localidades',Community:'Comunidad',Search:'Buscar',Timeline:'Cronología',Map:'Mapa de Leonida',Compare:'Comparador',Quiz:'Quiz',Profile:'Mi colección','Top voted':'Lo más votado' }[label]; return <button key={label} onClick={() => go(label)} className={`nav-link ${page === label ? 'active' : ''}`}><Icon size={18} /><span>{es}</span>{page === label && <span className="active-dot" />}</button> })}</nav>
      <div className="sidebar-bottom">
        <div className="live-card">
          <span className={`live-dot ${online == null ? 'off' : ''}`} /> <span>COMMUNITY ONLINE</span>
          <strong>{supabase ? (online ?? '—') : visits}</strong>
          <small>{supabase ? (online == null ? 'sin conexión en tiempo real' : 'fans conectados') : 'tus visitas en este navegador'}</small>
        </div>
        <div className="profile-row"><div className="avatar">VC</div><div><b>Visitante</b><small>Miembro de la comunidad</small></div><ChevronDown size={15} /></div>
        <div className="disclaimer">Proyecto fan no afiliado a Rockstar Games.</div>
      </div>
    </aside>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Cerrar menú" />}
    <main className="main-area">
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menú"><Menu /></button>
        <div className="breadcrumb"><span>VICE CITY CENTRAL</span><ChevronRight size={14} /><b>{page.toUpperCase()}</b></div>
        <div className="top-actions">
          <button className="icon-btn notification" onClick={() => setToast('Estás al día. No hay notificaciones nuevas.')} aria-label="Notificaciones"><Bell size={18} /><i /></button>
          <div className="top-avatar">V</div>
        </div>
      </header>
      <div className="content">
        {page === 'Home' && <HomePage go={go} saved={saved} toggleSave={toggleSave} />}
        {page === 'News' && <NewsPage items={news} saved={saved} toggleSave={toggleSave} initialOpen={route.id} />}
        {page === 'Rankings' && <RankingsPage items={results} vote={voteRank} total={totalVotes} mine={mine} isShared={isShared} syncError={syncError} />}
        {page === 'Mini Stories' && <StoriesPage story={story} setStory={setStory} episode={episode} setEpisode={setEpisode} />}
        {page === 'Characters' && !route.id && <CharactersPage items={filteredChars} filter={filter} setFilter={setFilter} saved={saved} toggleSave={toggleSave} go={go} />}
        {page === 'Vehicles' && !route.id && <CatalogPage title="Vehículos" eyebrow="GARAGE DE LEONIDA" intro="Modelos nombrados por Rockstar y tipos de transporte visibles en material oficial. Los modelos sin confirmar están marcados." items={vehicles} icon="vehicle" go={go} />}
        {page === 'Places' && !route.id && <CatalogPage title="Localidades" eyebrow="MAPA DE LEONIDA" intro="Regiones oficiales y barrios reconocibles en el material publicado por Rockstar." items={locations} icon="place" go={go} />}
        {page === 'Community' && <CommunityPage counts={counts} mine={mine} castPoll={castPoll} isShared={isShared} />}
        <Suspense fallback={<div className="empty skeleton" role="status">Cargando sección…</div>}>
          {page === 'Search' && <SearchPage go={go} />}{page === 'Timeline' && <TimelinePage go={go} />}{page === 'Map' && <MapPage go={go} />}
          {page === 'Compare' && <ComparePage />}{page === 'Quiz' && <QuizPage />}
          {page === 'Profile' && <ProfilePage saved={saved} mine={mine} visits={visits} go={go} />}
          {page === 'Top voted' && <TopVotedPage items={results} />}
          {['Characters','Vehicles','Places'].includes(page) && route.id && <DetailPage page={page} id={route.id} saved={saved} toggleSave={toggleSave} go={go} vote={voteRank} />}
        </Suspense>
        {!dataReady && <div className="storage-notice" role="status">Preparando almacenamiento local…</div>}
        {dataReady && (storageWarning || isMemoryMode()) && <div className="storage-notice" role="status">Almacenamiento temporal en memoria: IndexedDB no está disponible.</div>}
      </div>
      <footer><span>© 2026 VICE CITY CENTRAL</span><span>HECHO POR FANS, PARA FANS <i>✦</i></span><span>PROYECTO NO AFILIADO A ROCKSTAR GAMES</span></footer>
    </main>
    {toast && <div className="toast" role="status" aria-live="polite"><Check size={17} />{toast}</div>}
  </div>
}

function SectionTitle({ eyebrow, title, sub, action }) { return <div className="section-title"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{sub && <p>{sub}</p>}</div>{action}</div> }

function SaveButton({ id, saved, toggleSave, className = '' }) {
  const on = saved.includes(id)
  return <button className={`save-btn ${className} ${on ? 'saved' : ''}`} onClick={e => { e.stopPropagation(); toggleSave(id) }} aria-label={on ? 'Quitar de guardados' : 'Guardar'} aria-pressed={on}><Heart size={16} fill={on ? 'currentColor' : 'none'} /></button>
}

function HomePage({ go, saved, toggleSave }) {
  return <>
    <section className="hero">
      <div className="hero-image" /><div className="hero-overlay" />
      <div className="hero-content"><div className="eyebrow"><span className="live-dot" /> TRANSMITIENDO DESDE LEONIDA</div><div className="hero-kicker">BIENVENIDO A</div><h1>VICE<br /><em>CITY</em></h1><p className="hero-copy">El paraíso tiene otra cara.<br />Y aquí empieza tu historia.</p>
        <div className="hero-buttons"><button className="btn-primary" onClick={() => go('News')}>Explorar novedades <ArrowRight size={17} /></button><button className="btn-ghost" onClick={() => go('Community')}>Únete a la comunidad <Users size={16} /></button></div>
        <div className="hero-meta"><span>COMUNIDAD ABIERTA</span><span>LEONIDA</span><span>EDICIÓN FAN 01</span></div></div>
      <div className="hero-stamp"><span>THE SUN<br />NEVER SETS</span><b>VI</b><small>LEONIDA · 2026</small></div>
    </section>
    <div className="ticker"><span>✦ ÚLTIMAS NOVEDADES</span><div>VICE CITY NUNCA DUERME <i>✦</i> TU CIUDAD. TUS HISTORIAS. <i>✦</i> BIENVENIDO A LEONIDA <i>✦</i> VICE CITY NUNCA DUERME</div></div>
    <section className="section-block"><SectionTitle eyebrow="EN EL RADAR" title="Lo más destacado" sub="Lo que está pasando en las calles de Leonida." action={<button className="text-link" onClick={() => go('News')}>Ver todas las noticias <ArrowRight size={15} /></button>} />
      <div className="news-grid">{news.slice(0, 3).map((n, i) => <article className={`news-card ${i === 0 ? 'featured' : ''}`} key={n.id}>
        <div className="news-image" style={{ backgroundImage: `url(${n.image})` }}><span className="tag">{n.tag}</span><SaveButton id={'n' + n.id} saved={saved} toggleSave={toggleSave} /></div>
        <div className="news-info"><div className="news-meta">{n.category} <span>·</span> {formatDate(n.date)}</div><h3>{n.title}</h3><p>{n.excerpt}</p>
          <div className="news-foot"><span><Globe size={13} /> {n.source}</span><button onClick={() => go('News', n.id)}>Leer más <ArrowUpRight size={14} /></button></div></div>
      </article>)}</div></section>
    <section className="feature-strip"><div className="feature-art"><div className="sun-disc" /><div className="palm palm-a">♣</div><div className="feature-words">TU<br /><i>HISTORIA</i><br />EMPIEZA AQUÍ</div></div>
      <div className="feature-copy"><div className="eyebrow">MÁS ALLÁ DEL JUEGO</div><h2>Una ciudad.<br /><em>Infinitas historias.</em></h2><p>Descubre personajes, comparte teorías y crea tu propio lugar en la comunidad de Vice City Central.</p><button className="btn-primary" onClick={() => go('Mini Stories')}>Leer Mini Stories <BookOpen size={16} /></button></div></section>
    <section className="section-block bottom-block"><SectionTitle eyebrow="TU VOZ CUENTA" title="La comunidad decide" sub="Vota, compara y descubre qué piensa el resto de fans." />
      <div className="quick-links">
        <button onClick={() => go('Rankings')}><div className="quick-icon pink"><Trophy /></div><span><b>Rankings de fans</b><small>Los favoritos de la comunidad</small></span><ArrowRight /></button>
        <button onClick={() => go('Characters')}><div className="quick-icon cyan"><Users /></div><span><b>Fichas de personajes</b><small>Conoce a los protagonistas</small></span><ArrowRight /></button>
        <button onClick={() => go('Community')}><div className="quick-icon gold"><Activity /></div><span><b>Encuestas</b><small>Tu opinión mueve la ciudad</small></span><ArrowRight /></button>
        <button onClick={() => go('Search')}><div className="quick-icon cyan"><Globe /></div><span><b>Buscador global</b><small>Encuentra una ficha o noticia</small></span><ArrowRight /></button>
        <button onClick={() => go('Timeline')}><div className="quick-icon gold"><Clock3 /></div><span><b>Cronología</b><small>Noticias por fecha</small></span><ArrowRight /></button>
        <button onClick={() => go('Map')}><div className="quick-icon pink"><MapPin /></div><span><b>Mapa de Leonida</b><small>Esquema orientativo</small></span><ArrowRight /></button>
        <button onClick={() => go('Compare')}><div className="quick-icon cyan"><CarFront /></div><span><b>Comparador</b><small>Revisa fichas de vehículos</small></span><ArrowRight /></button>
        <button onClick={() => go('Quiz')}><div className="quick-icon pink"><Sparkles /></div><span><b>Quiz</b><small>Pon a prueba lo que sabes</small></span><ArrowRight /></button>
        <button onClick={() => go('Profile')}><div className="quick-icon gold"><Heart /></div><span><b>Mi colección</b><small>Favoritos, votos y notas</small></span><ArrowRight /></button>
      </div></section>
  </>
}

function NewsPage({ items, saved, toggleSave, initialOpen }) {
  const [open, setOpen] = useState(initialOpen)
  useEffect(() => { if (initialOpen) document.getElementById('news-' + initialOpen)?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }, [initialOpen])
  const toggle = id => {
    const next = open === String(id) ? null : String(id)
    setOpen(next)
    window.history.replaceState(null, '', `#/news${next ? '/' + next : ''}`) // enlace directo a la noticia abierta
  }
  return <>
    <SectionTitle eyebrow="NOTICIAS" title="Últimas noticias" sub="Novedades, análisis y conversación desde el corazón de Leonida. Pulsa una noticia para leerla." />
    <div className="filter-row"><span>{items.length} RESULTADOS</span><span className="source-note"><ShieldCheck size={14} /> Fuente indicada en cada publicación</span></div>
    <div className="news-list">{items.map(n => {
      const isOpen = open === String(n.id)
      return <article className={`news-item ${isOpen ? 'open' : ''}`} id={'news-' + n.id} key={n.id}>
        <div className="news-row" onClick={() => toggle(n.id)}>
          <div className="news-row-image" style={{ backgroundImage: `url(${n.image})` }} />
          <div className="news-row-body">
            <div className="news-meta">{n.category} <span>·</span> {formatDate(n.date)}</div>
            <h3><button className="news-title" aria-expanded={isOpen} aria-controls={'news-body-' + n.id}>{n.title}</button></h3>
            <p>{n.excerpt}</p>
            <div className="news-foot"><span><Globe size={13} /> Fuente: {n.source}</span><span className="read-time"><Clock3 size={13} /> {readTime(n)} min lectura</span><span className="read-toggle">{isOpen ? 'Cerrar' : 'Leer noticia'} <ChevronDown size={14} className="chev" /></span></div>
          </div>
          <SaveButton id={'n' + n.id} saved={saved} toggleSave={toggleSave} className="row-save" />
        </div>
        {isOpen && <div className="news-body" id={'news-body-' + n.id}>{n.body.map((p, i) => <p key={i}>{p}</p>)}
          {n.sources?.length > 0 && <div className="news-sources"><b>Fuentes:</b> {n.sources.map((s, i) => <span key={s.url}>{i > 0 && ' · '}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></span>)}</div>}
          <p className="news-note">Resumen redactado por Vice City Central a partir de las fuentes indicadas.</p>
          <button className="text-link" onClick={() => toggle(n.id)}>Cerrar noticia</button></div>}
      </article>
    })}</div>
    {!items.length && <Empty text="No encontramos noticias con esa búsqueda." />}
  </>
}

function RankingsPage({ items, vote, total, mine, isShared, syncError }) {
  const [category, setCategory] = useState('Todos')
  const filtered = items.filter(x => category === 'Todos' || x.category === category)
  const max = Math.max(0, ...items.map(x => x.votes))
  return <>
    <SectionTitle eyebrow="LA COMUNIDAD DECIDE" title="Rankings de fans" sub="Los favoritos de la comunidad. Cada voto cuenta." />
    <div className="rank-summary">
      <div><span>VOTOS REGISTRADOS</span><b>{total.toLocaleString('es-ES')}</b></div>
      <div><span>ELEMENTOS EN LISTA</span><b>{items.length.toString().padStart(2, '0')}</b></div>
      <div><span>SINCRONIZACIÓN</span><b>{isShared ? (syncError ? 'SIN CONEXIÓN' : 'COMPARTIDO') : 'SOLO LOCAL'}</b></div>
    </div>
    <div className="tabs">{['Todos', 'Personajes', 'Vehículos', 'Lugares'].map(x => <button className={category === x ? 'selected' : ''} onClick={() => setCategory(x)} key={x}>{x}</button>)}</div>
    <div className="ranking-list">{filtered.map((x, i) => {
      const voted = !!mine['ranking:' + x.id]
      return <div className="rank-row" key={x.id}>
        <div className={`rank-number ${i === 0 && x.votes > 0 ? 'top' : ''}`}>{String(i + 1).padStart(2, '0')}</div>
        <div className="rank-main"><div className="rank-name"><b>{x.name}</b><span>{x.category}</span></div><small>{x.detail}</small><div className="rank-bar"><i style={{ width: `${max ? (x.votes / max) * 100 : 0}%` }} /></div></div>
        <div className="rank-count"><b>{x.votes}</b><small>{x.votes === 1 ? 'VOTO' : 'VOTOS'}</small></div>
        <button className="vote-btn" disabled={voted} onClick={() => vote(x.id)}>{voted ? <><Check size={15} /> VOTADO</> : <><Flame size={15} /> VOTAR</>}</button>
      </div>
    })}</div>
    <p className="footnote">{isShared
      ? 'Los votos se comparten entre todos los visitantes y se actualizan cada pocos segundos. Se limita a un voto por persona y elemento, pero este sistema no es infalible.'
      : 'Modo local: los votos solo existen en este navegador. Para compartirlos entre visitantes, configura Supabase (ver README).'}</p>
  </>
}

function StoriesPage({ story, setStory, episode, setEpisode }) {
  if (story) {
    const s = stories.find(x => x.id === story); const ep = s.episodes[episode]
    return <>
      <button className="back-link" onClick={() => setStory(null)}><ArrowLeft size={16} /> VOLVER A MINI STORIES</button>
      <div className="story-reader"><div className="eyebrow">FICCIÓN ORIGINAL · {s.genre.toUpperCase()}</div><h2>{s.title}</h2>
        <div className="episode-nav">{s.episodes.map((e, i) => <button className={i === episode ? 'current' : ''} onClick={() => setEpisode(i)} key={e.title}>EP. {String(i + 1).padStart(2, '0')}</button>)}</div>
        <div className="reader-paper"><div className="reader-kicker">CAPÍTULO {String(episode + 1).padStart(2, '0')}</div><h3>{ep.title}</h3>{ep.body.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}<div className="reader-end">— FIN DEL EPISODIO —</div></div>
        <div className="reader-controls"><button className="btn-ghost" disabled={episode === 0} onClick={() => setEpisode(x => x - 1)}><ArrowLeft size={16} /> Anterior</button><span>{episode + 1} / {s.episodes.length}</span><button className="btn-primary" disabled={episode === s.episodes.length - 1} onClick={() => setEpisode(x => x + 1)}>Siguiente <ArrowRight size={16} /></button></div>
      </div></>
  }
  return <>
    <SectionTitle eyebrow="FICCIÓN ORIGINAL" title="Mini Stories" sub="Relatos independientes, sin relación con personajes, lugares ni trama de GTA VI." />
    <div className="story-grid">{stories.map((s, i) => <article className="story-card" key={s.id}>
      <div className={`story-cover cover-${i}`} style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 10, 18, .82), rgba(8, 10, 18, .18)), url("${s.image}")` }}><span>RELATO ORIGINAL</span><b>{s.title}</b><small>{s.genre.toUpperCase()} · {s.episodes.length} CAPÍTULOS</small></div>
      <div className="story-card-body"><h3>{s.title}</h3><p>{s.excerpt}</p><button className="btn-primary" onClick={() => { setStory(s.id); setEpisode(0) }}>Abrir historia <BookOpen size={15} /></button></div>
    </article>)}</div></>
}
function CharacterPhoto({ c, saved, toggleSave, go }) {
  const [broken, setBroken] = useState(false)
  const initials = c.name.split(' ').map(w => w[0]).join('')
  return <div className="character-photo" style={{ '--c': c.color }} role="link" tabIndex={0} aria-label={`Abrir ficha de ${c.name}`} onClick={() => go('Characters', c.id)} onKeyDown={e => e.key === 'Enter' && go('Characters', c.id)}>
    {!broken ? <img className="character-img" src={c.image} alt={c.name} loading="lazy" onError={() => setBroken(true)} /> : <div className="character-fallback" aria-hidden="true"><span>{initials}</span></div>}
    <div className="character-shade" />
    <span className="character-type">{c.type}</span>
    <SaveButton id={c.id} saved={saved} toggleSave={toggleSave} />
    <div className="character-name"><small>{c.role.toUpperCase()}</small><h3>{c.name}</h3></div>
  </div>
}

function CharactersPage({ items, filter, setFilter, saved, toggleSave, go }) {
  return <>
    <SectionTitle eyebrow="ARCHIVO DE PERSONAJES" title="Personajes" sub="Fichas de personajes y figuras del universo de GTA VI." />
    <div className="tabs">{['Todos', 'Principal', 'Secundario'].map(x => <button className={filter === x ? 'selected' : ''} onClick={() => setFilter(x)} key={x}>{x}</button>)}</div>
    <div className="character-grid">{items.map(c => <article className="character-card" key={c.id}>
      <CharacterPhoto c={c} saved={saved} toggleSave={toggleSave} go={go} />
      <div className="character-bio"><p>{c.bio}</p><blockquote>“{c.quote}”</blockquote></div>
    </article>)}</div>
    {!items.length && <Empty text="No hay fichas en esta categoría." />}
    <p className="footnote">Fichas escritas por fans. Las frases son ficticias, no citas oficiales. Consulta fuentes oficiales para información confirmada.</p>
  </>
}

function CatalogPage({ title, eyebrow, intro, items, icon, go }) {
  const Icon = icon === 'vehicle' ? CarFront : MapPin
  return <>
    <SectionTitle eyebrow={eyebrow} title={title} sub={intro} />
    <div className="catalog-grid">{items.map(item => <article className="catalog-card clickable-card" key={item.id} tabIndex={0} role="link" aria-label={`Abrir ficha de ${item.name}`} onClick={() => go(icon === 'vehicle' ? 'Vehicles' : 'Places', item.id)} onKeyDown={e => e.key === 'Enter' && go(icon === 'vehicle' ? 'Vehicles' : 'Places', item.id)}>
      <div className="catalog-icon"><Icon size={22} /></div>
      <div className="catalog-copy"><span className="catalog-kind">{item.kind}</span><h3>{item.name}</h3><p>{item.detail}</p></div>
      <span className={`catalog-status ${item.official ? 'confirmed' : ''}`}>{item.official ? 'ROCKSTAR' : 'VISTO · NOMBRE SIN CONFIRMAR'}</span>
    </article>)}</div>
    <p className="footnote">Los elementos marcados Rockstar tienen nombre en material oficial. Los demás son tipos o zonas reconocibles en imágenes oficiales; no son nombres confirmados por Rockstar. <a href="https://www.rockstargames.com/VI" target="_blank" rel="noreferrer">Web oficial de GTA VI</a>.</p>
  </>
}
function CommunityPage({ counts, mine, castPoll, isShared }) {
  return <>
    <SectionTitle eyebrow="TU CIUDAD, TU VOZ" title="Comunidad" sub="La conversación no termina cuando se apaga la consola." />
    <div className="community-banner"><div><div className="eyebrow"><span className="live-dot" /> CENTRAL COMMUNITY</div><h2>La ciudad es<br /><em>de todos.</em></h2><p>Participa en las encuestas y ayuda a decidir qué temas exploramos después.</p></div><div className="community-symbol"><Users size={90} /><span>VCC<br />FAMILY</span></div></div>
    <SectionTitle eyebrow="OPINA" title="Encuestas activas" sub="Un voto por encuesta. Verás los resultados en cuanto votes." />
    <div className="poll-grid">{polls.map(p => {
      const selected = mine['poll:' + p.id]
      const res = counts.poll[p.id] || {}
      const total = p.options.reduce((a, o) => a + (res[o] || 0), 0)
      return <article className="poll-card" key={p.id}>
        <div className="poll-top"><span className="tag">ENCUESTA</span><span>{total} {total === 1 ? 'VOTO' : 'VOTOS'}</span></div>
        <h3>{p.question}</h3>
        <div className="poll-options">{p.options.map(o => {
          const n = res[o] || 0; const pct = total ? Math.round(n / total * 100) : 0
          return <button key={o} disabled={!!selected} className={`${selected === o ? 'chosen' : ''} ${selected ? 'has-result' : ''}`} style={{ '--pct': `${pct}%` }} onClick={() => castPoll(p.id, o)}>
            <span>{o}</span>{selected ? <span className="poll-pct">{pct}% · {n}</span> : <ChevronRight size={16} />}
          </button>
        })}</div>
        {selected && <div className="poll-thanks"><Check size={14} /> Tu elección: {selected}</div>}
      </article>
    })}</div>
    <div className="community-note"><Sparkles size={18} /><p><b>Tu opinión construye Central.</b><br />{isShared ? 'Los resultados se comparten con el resto de visitantes.' : 'Modo local: los resultados solo existen en este navegador hasta que se configure Supabase.'}</p></div>
  </>
}

function Empty({ text }) { return <div className="empty"><Newspaper size={25} /><p>{text}</p></div> }
export default App
