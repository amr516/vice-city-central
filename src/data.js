// Datos y resúmenes editoriales. Los datos del juego enlazan a fuentes oficiales.
const photo = file => `${import.meta.env.BASE_URL}characters/${file}`
const R = 'https://www.rockstargames.com/VI'
const newswire = 'https://www.rockstargames.com/newswire'
const IMG_A = 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85'
const IMG_B = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'
const IMG_C = 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=900&q=80'

export const news = [
  { id: 1, category: 'ACTUALIZACIÓN', tag: '30 NOV', date: '2026-11-30', image: IMG_A,
    title: 'GTA VI recibe una gran actualización con más de 100 correcciones',
    excerpt: 'El Title Update 930.087.001 corrige bloqueos de misiones, errores de guardado, clima, audio, GPS y más.',
    source: 'Rockstar Support', sources: [
      { name: 'Notas oficiales del parche', url: 'https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s' },
      { name: 'GamesRadar', url: 'https://www.gamesradar.com/games/grand-theft-auto/gta-6-update-patch-notes/' },
      { name: 'The Verge', url: 'https://www.theverge.com/entertainment/1046322/gta-6-update-november-30' }
    ],
    body: [
      'Rockstar publicó el 30 de noviembre el Title Update 930.087.001 para PS5 y Xbox Series X|S. Las notas oficiales reúnen más de cien correcciones y ajustes.',
      'Entre las correcciones destacadas hay bloqueos de misiones y actividades, problemas para cambiar de personaje, errores de guardado automático, pantallas negras, fallos de audio y problemas del GPS. También se corrigieron errores de clima, daños de vehículos y del comportamiento de personajes no jugadores.',
      'La lista incluye fallos curiosos: un personaje podía quedarse sudando, y algunos NPC en kayaks huían a gran velocidad. En Xbox también se corrigió una tasa de imágenes incorrecta al reanudar la partida.'
    ] },
  { id: 2, category: 'MÚSICA', tag: 'N.º 1 BILLBOARD', date: '2026-11-30', image: 'https://images.openai.com/static-rsc-4/umBwBtbzC7tL_6BwI7R8C_rFLn8MSHT5wi3VFqwee9EQkMynOQgFFJ7HYoAnpUSNSimQIMCwiMpqCASn0fGRuKbCWV9WYcFDxSk7eD3prVb1tp6ZDuPPVXr6-erkCi2yD-6gJyzvY2iuyrkKCHUV6CxMkk_fN8kiC3_iK9mX3ig?purpose=inline',
    title: 'GTA VI: The Album llega al número uno del Billboard 200',
    excerpt: 'El álbum ocupa el primer puesto de la lista con fecha del 5 de diciembre y marca un hito para las bandas sonoras de videojuegos.',
    source: 'Billboard / RockstarINTEL', sources: [
      { name: 'Billboard', url: 'https://www.videogameschronicle.com/news/gta-6-the-album-tops-the-billboard-200-becoming-the-first-video-game-soundtrack-to-even-reach-the-top-20/' },
      { name: 'RockstarINTEL', url: 'https://rockstarintel.com/gta-vi-breaks-records-with-billboard-no-1-album/' }
    ],
    body: [
      'Grand Theft Auto VI: The Album debutó en el número uno del Billboard 200, en la edición de la lista fechada el 5 de diciembre de 2026. Billboard informó del resultado el 29 de noviembre.',
      'Según los datos citados por Billboard, el álbum sumó 165.000 unidades equivalentes en Estados Unidos durante su primera semana. Es la primera banda sonora de un videojuego que alcanza el número uno de esta lista.'
    ] },
  { id: 3, category: 'COMUNIDAD', tag: 'RÉCORD EN PS5', date: '2026-11-23', image: IMG_C,
    title: 'Jugadores de PS5 sumaron 683 millones de horas en GTA VI',
    excerpt: 'PlayStation compartió las cifras de actividad de sus jugadores durante la ventana de lanzamiento, del 19 al 22 de noviembre.',
    source: 'PlayStation.Blog', sources: [
      { name: 'Comunicado de PlayStation', url: 'https://blog.playstation.com/?p=425938' },
      { name: 'Business Insider', url: 'https://www.businessinsider.com/gta-6-playstation-logged-nearly-78k-years-on-ps5-2026-11' }
    ],
    body: [
      'Sony informó que, en PS5, los jugadores acumularon 683 millones de horas en GTA VI entre el 19 y el 22 de noviembre. PlayStation también comunicó un promedio de 17,4 horas por jugador durante esos primeros días.',
      'La publicación de Sony habla de más de 39 millones de jugadores únicos en PS5 y describe el estreno como el mayor lanzamiento de la historia de PlayStation. Estas cifras corresponden a PlayStation; no incluyen la actividad de Xbox.'
    ] },
  { id: 4, category: 'ACTUALIZACIÓN', tag: '23 NOV', date: '2026-11-23', image: IMG_B,
    title: 'GTA VI recibe su primera actualización tras el estreno',
    excerpt: 'El primer parche posterior al lanzamiento abordó errores de estabilidad, clima, guardado automático y llamadas del teléfono.',
    source: 'Rockstar Support', sources: [
      { name: 'Notas oficiales de lanzamiento', url: 'https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s' },
      { name: 'Seguimiento de actualizaciones', url: 'https://gta6guide.help/e/launch-release--official-news-since-launch' }
    ],
    body: [
      'Cuatro días después del estreno, Rockstar publicó una actualización para PS5 y Xbox Series X|S. Las notas oficiales mencionan correcciones de cierres inesperados, errores del clima y problemas con el guardado automático.',
      'También se corrigieron llamadas que no se activaban, problemas con el nivel de búsqueda policial y errores en ciertas actividades y en el comportamiento de compañeros. Fue una primera ronda de arreglos; el parche del 30 de noviembre añadió muchas más correcciones.'
    ] },
  { id: 5, category: 'RÉCORD', tag: 'TAKE-TWO', date: '2026-11-20', image: 'https://images.openai.com/static-rsc-4/zTs0jNOJVhmcuYGkzJmy0nQDn1gpNu6UsK7_mkb6GMT3xnaDxxPVULZc-HcWlrqN0zpbmrD7BfyBsfLnIfDSyeKiB7HBl5ZiDddYkDNKvKa9q5_QL1DWnD5mASOsZ7mj-UlJKe9yTo0UEf8D5B6ft9I5SRjnynAnGg6YhVuWi7Q?purpose=inline',
    title: 'GTA VI registra 3.790 millones de dólares en ventas el primer día',
    excerpt: 'Take-Two comunicó una cifra récord de ventas minoristas estimadas y 32,5 millones de unidades vendidas antes del estreno.',
    source: 'Take-Two Interactive', sources: [
      { name: 'Comunicado oficial de Take-Two', url: 'https://ir.take2games.com/static-files/3a79aae6-5ca4-465c-851a-3a90d83e39f3' },
      { name: 'Associated Press', url: 'https://apnews.com/article/15c69f76548ab5659bc3fe44a69756d8' }
    ],
    body: [
      'Take-Two informó el 20 de noviembre que las ventas minoristas mundiales de GTA VI durante su primer día alcanzaron los 3.790 millones de dólares, según estimaciones de la compañía.',
      'La editora también dijo que se habían vendido 32,5 millones de unidades antes del lanzamiento. Son cifras comunicadas por Take-Two; la empresa las describe como un récord para un estreno de entretenimiento.'
    ] },
  { id: 6, category: 'GALERÍA', tag: 'CAPTURAS 4K', date: '2026-08-31', image: 'https://images.openai.com/static-rsc-4/9XOT4thnqgrKecyV_TsdDhC1VK1bkUZXGRuFH_BGN6qc_VAt4PbulJf-TPjGyfEfeg0tWlG91_rNtSrop3wmgBpenUV4eiZmiuh4wO976J5iJg1N2XxJfpd3F8Wbz44rcJ-BQ4CrJ8BE4i4fZMpJAcYxQ78YTqFo1gipD7yl84w?purpose=inline',
    title: 'Rockstar publica cuatro nuevas capturas oficiales en 4K',
    excerpt: 'Las imágenes muestran a Jason y Lucia, distintos estilos y una panorámica de Vice City.',
    source: 'Unboxholics / Rockstar Games', sources: [
      { name: 'Galería oficial de Rockstar', url: 'https://www.rockstargames.com/VI/media/screenshots' },
      { name: 'Unboxholics', url: 'https://unboxholics.com/en/news/gaming/134330-gta-6-four-new-official-4k-screenshots-revealed' }
    ],
    body: [
      'El 31 de agosto de 2026, Unboxholics informó de cuatro nuevas capturas añadidas a la página oficial de GTA VI. Las imágenes muestran a Jason y Lucia con distintos atuendos y peinados, una escena de acción y el perfil urbano de Vice City.',
      'Las capturas se pueden consultar en la galería oficial de Rockstar. La noticia se limita a describir lo que muestran las imágenes; no presenta como confirmadas las teorías sobre mecánicas que algunos medios dedujeron de ellas.'
    ] }
]
// Los nombres y perfiles se resumen desde la sección oficial de Personas y lugares.
const official = `${R}/people-and-places`
export const characters = [
  { id: 'lucia', name: 'Lucia Caminos', role: 'Protagonista', type: 'Principal', color: '#ff5eae', image: photo('lucia.jpg'), bio: 'Tras una vida difícil y una temporada en la penitenciaría de Leonida, quiere tomar las riendas de su futuro.', quote: 'Fichas en contra; determinación a favor.', source: official },
  { id: 'jason', name: 'Jason Duval', role: 'Protagonista', type: 'Principal', color: '#35d9db', image: photo('jason.jpg'), bio: 'Creció rodeado de estafadores, pasó por el ejército y terminó trabajando para traficantes locales en los Cayos.', quote: 'Un día más en el paraíso.', source: official },
  { id: 'cal', name: 'Cal Hampton', role: 'Amigo de Jason', type: 'Secundario', color: '#a78bfa', image: photo('cal.jpg'), bio: 'Amigo de Jason, prefiere investigar comunicaciones desde casa y desconfiar de lo que ve en internet.', quote: '¿Y si todo lo de internet fuera verdad?', source: official },
  { id: 'brian', name: 'Brian Heder', role: 'Contrabandista', type: 'Secundario', color: '#f8b84e', image: photo('brian.jpg'), bio: 'Veterano del contrabando en los Cayos. Tiene un astillero y deja que Jason se quede en una de sus propiedades.', quote: 'Nada como un Mudslide al atardecer.', source: official },
  { id: 'boobie', name: 'Boobie Ike', role: 'Empresario local', type: 'Secundario', color: '#ef789b', image: photo('boobie.jpg'), bio: 'Leyenda de Vice City con negocios inmobiliarios, un club y un estudio de grabación.', quote: 'Jack of Hearts te robará el corazón.', source: official },
  { id: 'drequan', name: 'Dre’Quan Priest', role: 'Productor musical', type: 'Secundario', color: '#55d6a5', image: photo('drequan.jpg'), bio: 'Músico y emprendedor que dirige Only Raw Records y busca abrirse camino en la escena de Vice City.', quote: 'Only Raw… Records.', source: official },
  { id: 'real-dimez', name: 'Bae-Luxe y Roxy (Real Dimez)', role: 'Dúo musical', type: 'Secundario', color: '#ff84c1', image: photo('real-dimez.jpg'), bio: 'Amigas desde el instituto que combinan rap, vídeos virales y presencia en redes.', quote: 'Vídeos virales. Temas virales.', source: official },
  { id: 'raul', name: 'Raul Bautista', role: 'Ladrón de bancos', type: 'Secundario', color: '#ffad5c', image: photo('raul.jpg'), bio: 'Ladrón veterano, seguro de sí mismo y siempre atento a encontrar gente dispuesta a asumir riesgos.', quote: 'La experiencia importa.', source: official },
  { id: 'dwnply', name: 'DWNPLY', role: 'Rapero local', type: 'Secundario', color: '#79bbff', image: photo('dwnply.jpg'), bio: 'Rapero local cuyo sencillo con Real Dimez ayudó a impulsar al dúo.', quote: 'Una colaboración que dejó huella.', source: official },
  { id: 'lori', name: 'Lori', role: 'Habitante de los Cayos', type: 'Secundario', color: '#ff8e72', image: photo('lori.jpg'), bio: 'Tercera esposa de Brian; comparte con él la vida alrededor del astillero.', quote: 'Una copa al atardecer.', source: official }
]

export const vehicles = [
  { id: 'cheetah', name: '’95 Grotti Cheetah', kind: 'Deportivo', detail: 'Modelo nombrado por Rockstar en el contenido de la edición Ultimate.', official: true },
  { id: 'stanier', name: '’55 Vapid Stanier', kind: 'Sedán', detail: 'Vehículo clásico nombrado en material oficial de la edición.', official: true },
  { id: 'ganado', name: 'Vapid Ganado Retro Build', kind: 'Clásico personalizado', detail: 'Construcción retro mencionada en la página de ediciones.', official: true },
  { id: 'enduro', name: 'Dinka Enduro', kind: 'Moto', detail: 'La galería oficial incluye imágenes con este nombre.', official: true },
  { id: 'squalo', name: 'Shitzu Squalo', kind: 'Lancha', detail: 'Embarcación nombrada en el contenido oficial de la edición.', official: true },
  { id: 'dominator', name: '’67 Vapid Dominator Buggy', kind: 'Todoterreno', detail: 'Buggy clásico nombrado por Rockstar.', official: true },
  { id: 'kayak', name: 'Crest Kayak', kind: 'Embarcación ligera', detail: 'Kayak nombrado en la galería oficial.', official: true },
  { id: 'safehouse', name: 'Vehículos del refugio de Jason', kind: 'Colección', detail: 'La edición Ultimate menciona vehículos asociados al refugio de Jason.', official: true },
  { id: 'police', name: 'Vehículos policiales', kind: 'Emergencia', detail: 'Vehículos de servicio visibles en el material oficial; Rockstar no ha publicado aquí un catálogo completo.', official: false },
  { id: 'airboat', name: 'Aerodeslizador', kind: 'Acuático', detail: 'Transporte adecuado para los humedales mostrado en imágenes del mundo.', official: false },
  { id: 'seaplane', name: 'Hidroavión', kind: 'Aeronave', detail: 'Aeronave visible en escenas de los Cayos; nombre de modelo sin confirmar.', official: false },
  { id: 'atv', name: 'Quad todoterreno', kind: 'Todoterreno', detail: 'Vehículo todoterreno reconocible en material visual; modelo sin confirmar.', official: false },
  { id: 'jetski', name: 'Moto acuática', kind: 'Acuático', detail: 'Tipo de transporte acuático visible en material promocional.', official: false },
  { id: 'lowrider', name: 'Lowrider', kind: 'Coche personalizado', detail: 'Estilo de vehículo visible en escenas urbanas; modelo sin confirmar.', official: false }
]

export const locations = [
  { id: 'vice-city', name: 'Vice City', kind: 'Ciudad', detail: 'Metrópolis costera de neón inspirada en Miami, con barrios y zonas de ocio.', official: true },
  { id: 'keys', name: 'Leonida Keys', kind: 'Archipiélago', detail: 'Cayos y comunidades junto al mar, donde Jason trabaja para contrabandistas.', official: true },
  { id: 'grassrivers', name: 'Grassrivers', kind: 'Humedales', detail: 'Extensa región de humedales y naturaleza salvaje.', official: true },
  { id: 'port-gellhorn', name: 'Port Gellhorn', kind: 'Localidad costera', detail: 'Zona turística venida a menos, con moteles y comercios.', official: true },
  { id: 'ambrosia', name: 'Ambrosia', kind: 'Área industrial', detail: 'Región marcada por la industria y la producción local.', official: true },
  { id: 'mount-kalaga', name: 'Parque Nacional Mount Kalaga', kind: 'Parque nacional', detail: 'Paisajes naturales y terrenos montañosos en el interior de Leonida.', official: true },
  { id: 'little-havana', name: 'Little Havana', kind: 'Barrio', detail: 'Barrio de Vice City destacado en escenas y material oficial.', official: false },
  { id: 'ocean-beach', name: 'Ocean Beach', kind: 'Barrio costero', detail: 'Zona costera de Vice City reconocible en el material promocional.', official: false },
  { id: 'starfish', name: 'Starfish Island', kind: 'Isla', detail: 'Isla residencial asociada a Vice City en imágenes del juego.', official: false },
  { id: 'south-beach', name: 'South Beach', kind: 'Zona urbana', detail: 'Zona de playa y vida nocturna representada en el paisaje de Vice City.', official: false }
]

export const rankings = [
  ...characters.slice(0, 8).map(c => ({ id: c.id, name: c.name, category: 'Personajes', detail: c.role })),
  ...vehicles.slice(0, 8).map(v => ({ id: v.id, name: v.name, category: 'Vehículos', detail: `${v.kind} · ${v.official ? 'nombre oficial' : 'tipo visto en material'}` })),
  ...locations.slice(0, 8).map(l => ({ id: l.id, name: l.name, category: 'Lugares', detail: l.kind }))
]

// Relatos de ficción original: no usan personajes, trama ni lugares de GTA VI.
export const stories = [
  { id: 'faro', title: 'La última luz del faro', genre: 'Misterio · Aventura', excerpt: 'Tres amigos encuentran una señal que nadie más parece escuchar.', image: IMG_C, episodes: [
    { title: 'La frecuencia', body: 'En el pueblo costero de Bruma, el viejo faro llevaba años apagado. Nora, Teo y Abril subieron una tarde para grabar el viento. Al revisar el audio, encontraron una voz contando hacia atrás desde cien.' },
    { title: 'La isla que no estaba', body: 'La voz repetía unas coordenadas. Al amanecer, los tres salieron en una barca prestada y descubrieron una isla pequeña que no aparecía en sus mapas. Sobre la arena había marcas frescas, aunque no encontraron huellas.' },
    { title: 'Una señal de vuelta', body: 'Dentro de una caseta hallaron una radio antigua. Nora respondió al mensaje y la voz dejó de contar. A cambio, alguien respondió desde el faro: era la grabación de ellos mismos, transmitida desde el día siguiente.' }
  ] },
  { id: 'estacion', title: 'El tren de las 00:17', genre: 'Fantasía · Misterio', excerpt: 'Una estación cerrada vuelve a anunciar un tren que desapareció hace años.', image: IMG_A, episodes: [
    { title: 'Andén vacío', body: 'Cada noche, Leo cruzaba la plaza camino a casa. Un martes, el reloj de la estación abandonada se encendió y los altavoces anunciaron el tren de las 00:17. El andén estaba vacío, pero las puertas se abrieron.' },
    { title: 'Billete sin destino', body: 'En el suelo apareció un billete con el nombre de Leo y una fecha de hacía veinte años. Lo guardó en el bolsillo. A la mañana siguiente, la estación había desaparecido tras una pared cubierta de ladrillos nuevos.' },
    { title: 'La parada siguiente', body: 'La noche siguiente volvió con una linterna y una cámara. El tren llegó sin ruido. Dentro, los pasajeros leían periódicos de mañana. El revisor señaló el billete: “Tu parada es la que elijas”, dijo, mientras las puertas esperaban.' }
  ] },
  { id: 'azotea', title: 'El jardín de la azotea', genre: 'Slice of life · Amistad', excerpt: 'Un pequeño jardín transforma la rutina de un edificio entero.', image: IMG_B, episodes: [
    { title: 'La caja de semillas', body: 'Mina encontró una caja de semillas junto al ascensor. Nadie en el edificio sabía de quién era. Con permiso de la comunidad, llenó tres macetas en la azotea y puso un cartel: “Riega si puedes”.' },
    { title: 'Turnos de verano', body: 'El cartel se llenó de horarios y notas. Un vecino regaba al volver del trabajo; otra persona dejó una silla; alguien instaló un espantapájaros hecho con una bufanda. Las macetas empezaron a dar tomates.' },
    { title: 'La mesa larga', body: 'Al final del verano, el edificio organizó una cena en la azotea. Cada vecino trajo algo y la caja de semillas seguía allí, ahora con sobres nuevos. Mina la dejó junto al ascensor para que el jardín pudiera empezar en otro barrio.' }
  ] }
]

export const polls = [
  { id: 'duo', question: '¿Qué personaje te intriga más?', options: ['Lucia', 'Jason', 'Cal'] },
  { id: 'setting', question: '¿Qué zona explorarías primero?', options: ['Vice City', 'Leonida Keys', 'Mount Kalaga'] },
  { id: 'feature', question: '¿Qué ficha quieres que ampliemos?', options: ['Personajes', 'Vehículos', 'Localidades'] }
]

// Campos opcionales comunes de las fichas. Se basan solo en la información ya
// resumida arriba; los vínculos se dejan vacíos si el contenido no los establece.
for (const c of characters) Object.assign(c, { longDescription: c.bio, sourceUrl: c.source || official, confirmed: true, relatedCharacters: [], relatedVehicles: [], relatedPlaces: ['jason','brian','lori'].includes(c.id) ? ['keys'] : [], tags: [c.type, c.role] })
for (const v of vehicles) Object.assign(v, { longDescription: v.detail, sourceUrl: 'https://www.rockstargames.com/VI', confirmed: !!v.official, relatedCharacters: [], relatedVehicles: [], relatedPlaces: [], tags: [v.kind] })
for (const l of locations) Object.assign(l, { longDescription: l.detail, sourceUrl: 'https://www.rockstargames.com/VI', confirmed: !!l.official, relatedCharacters: l.id === 'keys' ? ['jason','brian','lori'] : [], relatedVehicles: [], relatedPlaces: [], tags: [l.kind] })
