// Datos y resúmenes editoriales. Los datos del juego enlazan a fuentes oficiales.
const photo = file => `${import.meta.env.BASE_URL}characters/${file}`
const R = 'https://www.rockstargames.com/VI'
const newswire = 'https://www.rockstargames.com/newswire'
const IMG_A = 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85'
const IMG_B = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'
const IMG_C = 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=900&q=80'

export const news = [
  { id: 1, category: 'LANZAMIENTO', tag: 'YA DISPONIBLE', date: '2026-11-19', image: IMG_A, title: 'GTA VI ya está disponible para PS5 y Xbox Series X|S', excerpt: 'Rockstar confirmó el estreno mundial y publicó material oficial, incluido un mapa imprimible de Leonida.', source: 'Rockstar Games', sources: [{ name: 'Anuncio oficial de lanzamiento', url: `${newswire}/article/39akk424a9oo53/grand-theft-auto-vi-now-available` }], body: ['Rockstar anunció el 19 de noviembre de 2026 que Grand Theft Auto VI ya estaba disponible en PlayStation 5 y Xbox Series X|S.', 'El anuncio también enlaza a tráileres, capturas, ilustraciones y un mapa imprimible de Leonida. La página oficial describe la historia de Jason y Lucia, pero aquí evitamos revelar detalles de la trama.'] },
  { id: 2, category: 'MÚSICA', tag: 'RADIO', date: '2026-10-08', image: IMG_B, title: 'Rockstar presenta las emisoras de radio de Leonida', excerpt: 'La web oficial adelanta emisoras y música que acompañan los recorridos por Vice City y el resto del estado.', source: 'Rockstar Games', sources: [{ name: 'La música de GTA VI: emisoras de radio', url: `${R}/music` }], body: ['Rockstar publicó información sobre la música y las emisoras que se escuchan dentro del juego. La selección mezcla estilos y artistas para dar personalidad a las distintas zonas de Leonida.', 'La música de las emisoras forma parte del mundo del juego y es diferente del álbum oficial con canciones originales. Consulta la página enlazada para ver las novedades publicadas por Rockstar.'] },
  { id: 3, category: 'TRÁILER', tag: 'VÍDEO OFICIAL', date: '2026-10-15', image: IMG_C, title: 'El tráiler de lanzamiento muestra más rincones de Leonida', excerpt: 'El vídeo oficial ofrece nuevas imágenes del estado, sus habitantes y sus paisajes.', source: 'Rockstar Games', sources: [{ name: 'Tráiler de lanzamiento', url: `${newswire}/article/4k2a9k4a4a8a82/grand-theft-auto-vi-launch-trailer` }], body: ['El tráiler de lanzamiento publicado por Rockstar reúne escenas de Vice City y otras zonas del estado ficticio de Leonida.', 'Las imágenes sirven para observar ambientes y detalles del mundo. No añadimos teorías sobre escenas concretas como si fueran información confirmada.'] },
  { id: 4, category: 'MUNDO', tag: 'LEONIDA', date: '2025-05-06', image: IMG_A, title: 'Leonida reúne seis grandes regiones', excerpt: 'Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia y Mount Kalaga forman el mapa presentado por Rockstar.', source: 'Rockstar Games', sources: [{ name: 'Personas y lugares de Leonida', url: `${R}/people-and-places` }, { name: 'Página oficial de GTA VI', url: R }], body: ['La presentación oficial sitúa la aventura en Leonida, un estado ficticio inspirado en Florida. Rockstar destaca seis grandes regiones con paisajes y ambientes distintos.', 'Entre las zonas descritas están la ciudad de Vice City, los Cayos, humedales, una localidad costera, un área industrial y el parque nacional de Mount Kalaga. Las fichas de lugares de esta web resumen lo que la compañía ha publicado.'] },
  { id: 5, category: 'PERSONAJES', tag: 'FICHAS OFICIALES', date: '2025-05-06', image: IMG_B, title: 'Rockstar amplía las fichas de los habitantes de Leonida', excerpt: 'Las páginas oficiales presentan a protagonistas, amistades, artistas y figuras locales.', source: 'Rockstar Games', sources: [{ name: 'Personas y lugares de Leonida', url: `${R}/people-and-places` }], body: ['La página oficial presenta a Jason Duval y Lucia Caminos, además de personajes como Cal Hampton, Brian Heder, Boobie Ike, Dre’Quan Priest, Real Dimez y Raul Bautista.', 'Hemos ampliado la base de personajes con esos nombres y resúmenes breves basados en las descripciones publicadas por Rockstar.'] },
  { id: 6, category: 'MÚSICA', tag: 'ÁLBUM', date: '2026-11-20', image: IMG_C, title: 'Grand Theft Auto VI: The Album sale con 34 canciones originales', excerpt: 'Rockstar anunció el álbum oficial junto a Atlantic Records, con lanzamiento vinculado al estreno del juego.', source: 'Rockstar Games', sources: [{ name: 'Anuncio oficial del álbum', url: `${newswire}/article/7599a881942544/announcing-grand-theft-auto-vi-the-album-coming-november-19` }, { name: 'Anuncio de disponibilidad', url: `${newswire}/article/8k5k2k82a1a1a1/grand-theft-auto-vi-the-album-now-available` }], body: ['Rockstar y Atlantic Records anunciaron Grand Theft Auto VI: The Album como una colección de 34 canciones originales relacionada con el juego.', 'El álbum es una publicación musical propia. No debe confundirse con todas las emisoras ni con la banda sonora original del juego.'] },
  { id: 7, category: 'GALERÍA', tag: 'CAPTURAS', date: '2026-11-05', image: IMG_A, title: 'La galería oficial reúne nuevas imágenes de Leonida', excerpt: 'Capturas publicadas por Rockstar permiten echar un vistazo a paisajes, personajes y vehículos.', source: 'Rockstar Games', sources: [{ name: 'Capturas oficiales de GTA VI', url: `${R}/media/screenshots` }], body: ['Rockstar mantiene una galería oficial de imágenes del juego. Es una referencia útil para descubrir detalles visuales sin depender de imágenes sin fuente.', 'En la galería también aparecen rótulos asociados a contenido del juego, incluidos algunos vehículos y establecimientos.'] },
  { id: 8, category: 'PLATAFORMAS', tag: 'INFO OFICIAL', date: '2026-11-18', image: IMG_B, title: 'Plataformas y ediciones confirmadas por Rockstar', excerpt: 'La información oficial de lanzamiento recoge PS5 y Xbox Series X|S.', source: 'Rockstar Support', sources: [{ name: 'Plataformas, ediciones y versiones', url: 'https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions' }], body: ['La página de soporte de Rockstar enumera PlayStation 5 y Xbox Series X|S como plataformas de Grand Theft Auto VI.', 'Rockstar ofrece allí detalles de las ediciones. No se ha anunciado una fecha oficial para PC en esa ficha.'] }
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
