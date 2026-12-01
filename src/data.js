// ───────────────────────── NOTICIAS ─────────────────────────
// Resúmenes redactados por Vice City Central a partir de las fuentes indicadas en cada noticia.
// Para añadir una: copia un bloque, cambia el id y escribe el texto en "body" (un párrafo por elemento).
// "sources" se muestra como enlaces al final de la noticia desplegada.
const IMG_A = 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85'
const IMG_B = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'
const IMG_C = 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=900&q=80'

export const news = [
  { id: 1, category: 'ÚLTIMA HORA', tag: 'ÚLTIMA HORA', date: '2026-11-30', image: IMG_A,
    title: 'GTA 6 recibe su mayor actualización hasta ahora, con más de un centenar de correcciones',
    excerpt: 'El Title Update 930.087.001 llega a PS5 y Xbox Series X|S con arreglos de misiones, cierres inesperados, clima y rendimiento en Xbox.',
    source: 'The Verge y notas del parche',
    sources: [
      { name: 'The Verge', url: 'https://www.theverge.com/entertainment/1046322/gta-6-update-november-30' },
      { name: 'Playday (notas del parche)', url: 'https://playday.one/2026/11/30/gta-6-november-30-update-patch-notes/' },
      { name: 'Sportskeeda (lista de correcciones)', url: 'https://tech.sportskeeda.com/gaming-news/all-bugs-glitches-fixed-gta-6-930-087-001-update-november-30-2026-did-rockstar-fix-graphics' }
    ],
    body: [
      'Rockstar publicó el 30 de noviembre de 2026 el Title Update 930.087.001 de GTA 6 para PlayStation 5 y Xbox Series X|S. Es la segunda actualización tras el lanzamiento, once días después de salir el juego y una semana después de un parche más pequeño del 23 de noviembre.',
      'Las notas del parche enumeran en torno a 117 correcciones. Entre las más comentadas está la de los jugadores que, tras completar la misión «Missing Tourists» (capítulo 3), no podían cambiar de personaje, y la de un marcador de misión que desaparecía del mapa. También se corrigen cierres inesperados, pantallas negras, fallos visuales, clima que se quedaba atascado y comportamientos extraños de algunos personajes no jugables.',
      'En Xbox, el parche soluciona un problema de tasa de imágenes tras reanudar la partida (Quick Resume). Varios medios apuntan que esto elimina un truco que permitía superar el límite de fotogramas del juego, algo que no todos los jugadores recibirán con alegría.',
      'Los tamaños de descarga que circulan varían según el medio y la consola, así que conviene mirar el que muestra tu propia consola antes de actualizar.'
    ] },
  { id: 2, category: 'ÉXITO MUNDIAL', tag: 'RÉCORD', date: '2026-11-20', image: IMG_B,
    title: 'GTA 6 factura 3.790 millones de dólares en su primer día, según Take-Two',
    excerpt: 'La compañía habla del mayor lanzamiento de entretenimiento de la historia y de 32,5 millones de unidades vendidas antes del estreno.',
    source: 'Take-Two Interactive (vía TweakTown)',
    sources: [
      { name: 'TweakTown', url: 'https://www.tweaktown.com/news/114806/gta-6-makes-dollars3-79-billion-with-32-5-million-copies-sold/index.html' },
      { name: 'Trending Topics', url: 'https://www.trendingtopics.eu/gta-6-day-one-sales-3-79-billion/' }
    ],
    body: [
      'Take-Two Interactive, la editora de Rockstar, comunicó el 20 de noviembre que GTA 6 había generado 3.790 millones de dólares en ventas minoristas mundiales durante su primer día, el 19 de noviembre de 2026. La propia compañía lo describe como el mayor lanzamiento de entretenimiento de la historia, por encima de cine y música.',
      'La empresa añade que se habían vendido 32,5 millones de unidades antes del estreno. Los medios no coinciden del todo al describir si esa cifra incluye solo reservas o también ventas del primer día, y Take-Two no ha detallado el desglose, así que conviene leerla con cautela.',
      'Para ponerlo en perspectiva: GTA V facturó en torno a 800 millones de dólares en su primer día, en 2013. Aun así, el nuevo juego también tiene un precio más alto, lo que influye en la comparación.',
      'Ojo con el matiz: son cifras de la propia compañía y estimaciones hasta el final del 19 de noviembre. Firmas externas como Sensor Tower manejan estimaciones más bajas solo para ventas digitales.'
    ] },
  { id: 3, category: 'HISTORIA', tag: 'PERSONAJES', date: '2026-11-19', image: IMG_C,
    title: 'Jason y Lucia, una pareja atrapada en una conspiración criminal',
    excerpt: 'La historia sigue a dos personas que acaban en el lado más oscuro del estado de Leonida, y su relación es el centro de la aventura.',
    source: 'Rockstar Games',
    sources: [
      { name: 'Rockstar Newswire: Grand Theft Auto VI ya disponible', url: 'https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available' }
    ],
    body: [
      'Según la presentación oficial de Rockstar, Jason y Lucia saben desde siempre que las cartas están marcadas en su contra. Cuando un golpe que parecía fácil sale mal, acaban en el lado más oscuro del lugar más soleado, metidos en una conspiración criminal que se extiende por todo el estado de Leonida.',
      'Ese planteamiento obliga a la pareja a depender más que nunca el uno del otro si quieren salir con vida, y convierte su relación en el eje de la historia más que un simple añadido.',
      'En esta web evitamos destripar la trama. Si quieres conocer mejor a los protagonistas sin spoilers, visita la sección Personajes.'
    ] },
  { id: 4, category: 'MUNDO ABIERTO', tag: 'LEONIDA', date: '2026-11-18', image: IMG_A,
    title: 'Vice City y seis regiones: así es el mapa de Leonida',
    excerpt: 'Rockstar describe seis zonas muy distintas, de la ciudad de neón a un parque nacional salvaje.',
    source: 'PlayStation Blog y Rockstar Games',
    sources: [
      { name: 'PlayStation Blog: guía de Leonida', url: 'https://blog.playstation.com/2026/11/18/grand-theft-auto-vi-launches-tomorrow-november-19' },
      { name: 'Web oficial de GTA VI', url: 'https://www.rockstargames.com/VI' },
      { name: 'ComputerBase (cita a Game Informer)', url: 'https://www.computerbase.de/news/gaming/gta-6-leonida-wird-die-groesste-open-world-map-von-rockstar.99616/' }
    ],
    body: [
      'GTA 6 se ambienta en Leonida, un estado ficticio inspirado en Florida. La guía oficial divide el mapa en seis regiones: Vice City, los Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia y el Parque Nacional Mount Kalaga.',
      'Vice City es la ciudad de neón de inspiración miamense; los Leonida Keys y Grassrivers recuerdan a los Cayos de Florida y a los Everglades; Port Gellhorn muestra una costa de moteles y zonas turísticas venidas a menos; Ambrosia es el lado industrial; y Mount Kalaga se centra en naturaleza y fauna.',
      'Según una entrevista a Aaron Garbut en Game Informer, recogida por la prensa, Rockstar calcula que el mapa es aproximadamente el doble de grande que el de GTA V. Es una estimación del estudio, no una medida exacta.'
    ] },
  { id: 5, category: 'MÚSICA', tag: 'ÁLBUM', date: '2026-11-19', image: IMG_B,
    title: 'GTA VI: The Album, 34 canciones originales con Travis Scott o Keith Richards',
    excerpt: 'Rockstar y Atlantic Records lo anunciaron en septiembre y lo programaron para el mismo día del lanzamiento del juego.',
    source: 'Rockstar Newswire',
    sources: [
      { name: 'Rockstar Newswire: anuncio del álbum', url: 'https://www.rockstargames.com/newswire/article/7599a881942544/announcing-grand-theft-auto-vi-the-album-coming-november-19' },
      { name: 'Billboard Canadá', url: 'https://ca.billboard.com/music/music-news/grand-theft-auto-vi-the-album-videogame-soundtrack-1236342337/' },
      { name: 'Rolling Stone Canadá', url: 'https://ca.rollingstone.com/culture/gta-vi-original-album-travis-scott-keith-richards/' }
    ],
    body: [
      'El 17 de septiembre de 2026 Rockstar y Atlantic Records anunciaron «Grand Theft Auto VI: The Album», una colección de 34 canciones originales que, según la compañía, capturan la energía de Vice City y Leonida. Estaba programado para el 19 de noviembre, el mismo día que el juego.',
      'Seis temas se publicaron como adelanto, entre ellos «RHYNO» de Travis Scott (producido por Guy-Manuel de Homem-Christo, de Daft Punk), «That\'s It» de Yung Lean con Future y Metro Boomin, y «Bright Lights, Big City» de Keith Richards. También hay canciones de Morgan Wallen, Rauw Alejandro y una colaboración entre CA7RIEL & Paco Amoroso, PinkPantheress, Fred again.. y Étienne de Crécy.',
      'Hubo ediciones en vinilo y CD. Rockstar aclaró que el álbum no es todo el universo musical del juego: la banda sonora y la radio dentro del juego son aparte.'
    ] },
  { id: 6, category: 'CURIOSIDADES', tag: 'DETRÁS DEL JUEGO', date: '2026-11-26', image: IMG_C,
    title: 'Rockstar explica por qué no puedes usar motosierras ni katanas',
    excerpt: 'El codirector de Rockstar North dice que no fue por falta de recursos, sino por el tono del juego y de sus protagonistas.',
    source: 'AS / Meristation y VGC',
    sources: [
      { name: 'AS / Meristation', url: 'https://as.com/meristation/noticias/rockstar-explica-el-motivo-por-el-que-gta-6-no-te-deja-usar-motosierras-ni-katanas-f202611-n/' },
      { name: 'PlayStation Trophies (resume la entrevista de VGC)', url: 'https://www.playstationtrophies.org/news/rockstar-explains-why-no-chainsaws-and-katanas-gta-6/' }
    ],
    body: [
      'En una entrevista con Video Game Chronicle publicada el 26 de noviembre, Rob Nelson, codirector de Rockstar North, explicó por qué las armas más extremas de entregas clásicas, como la motosierra, no son utilizables en GTA 6.',
      'Nelson aseguró que no es una cuestión de recursos. Con la resolución y el nivel de detalle del juego, y teniendo en cuenta cómo son Jason y Lucia, el estudio consideró que esas armas serían excesivas. Las motosierras sí aparecen como elementos del escenario, pero no se pueden recoger.',
      'En el caso de la katana, la ausencia la señala VGC al describir esas armas; la frase de Nelson se refiere sobre todo a la motosierra. Rockstar no ha anunciado que vayan a añadirse más adelante.',
      'La entrevista completa de VGC contiene spoilers, por lo que aquí solo recogemos este apartado.'
    ] }
]

// ───────────────────────── PERSONAJES ─────────────────────────
// FOTOS: copia tus imágenes en  public/characters/  con el nombre indicado en "photo".
// Si el archivo no existe, se muestra automáticamente un avatar con iniciales.
// Usa imágenes que tengas derecho a usar (arte propio, fan art con permiso o material oficial permitido).
const photo = file => `${import.meta.env.BASE_URL}characters/${file}`
export const characters = [
  { id: 'lucia', name: 'Lucia Caminos', role: 'Protagonista', type: 'Principal', color: '#ff5eae', image: photo('lucia.jpg'),
    bio: 'Ambición, determinación y una nueva oportunidad. Lucia busca escribir sus propias reglas en Leonida.', quote: 'El mundo no te regala nada.' },
  { id: 'jason', name: 'Jason Duval', role: 'Protagonista', type: 'Principal', color: '#35d9db', image: photo('jason.jpg'),
    bio: 'Un superviviente pragmático que conoce demasiado bien el lado menos amable del paraíso.', quote: 'Siempre hay otra forma de salir.' },
  { id: 'raul', name: 'Brian Heder', role: 'Figura criminal', type: 'Secundario', color: '#f8b84e', image: photo('brian.jpg'),
    bio: 'Carismático, calculador y siempre atento a la próxima oportunidad.', quote: 'Todo tiene un precio.' },
  { id: 'cal', name: 'Cal Hampton', role: 'Contacto', type: 'Secundario', color: '#a78bfa', image: photo('cal.jpg'),
    bio: 'Un observador de la vida costera que prefiere mantenerse lejos de los focos.', quote: 'A veces, saber menos es vivir más.' }
]

// ───────────────────────── RANKINGS ─────────────────────────
// Sin votos iniciales: todo empieza en 0 y se suma con cada voto.
export const rankings = [
  { id: 'lucia', name: 'Lucia Caminos', category: 'Personajes', detail: 'La protagonista que marca el ritmo.' },
  { id: 'jason', name: 'Jason Duval', category: 'Personajes', detail: 'Un socio con mucho que demostrar.' },
  { id: 'sports', name: 'Deportivo clásico', category: 'Vehículos', detail: 'Diseño retro, potencia moderna.' },
  { id: 'coast', name: 'Costa de Leonida', category: 'Lugares', detail: 'Atardeceres que parecen no terminar.' },
  { id: 'raul', name: 'Brian Heder', category: 'Personajes', detail: 'El factor imprevisible.' }
]

// ───────────────────────── MINI STORIES ─────────────────────────
// (Arreglado: antes los saltos de línea estaban escapados dos veces y se veía "\n\n" en pantalla.)
export const stories = [
  { id: 'ultimo-golpe', title: 'El último golpe de Vice City', genre: 'Crimen · Thriller',
    excerpt: 'Dinero, traición y una última oportunidad para escapar.',
    image: 'https://images.openai.com/static-rsc-4/WMrQgAIackGu8mpoaSrQzh65yhx-wgxAhH1cscBDKkhEC7hjdFOIO48p3jNOFzeq2Q8rO7J6u6lRqyRGbnti1RoP84AfgE0AdyLaYVN93Nny1q9x00RuKCUWQWnMliuw6vvvYYcsjyzqWMfEW6wWGj6JTwlLwG13NGcfCz-FnsE?purpose=inline',
    source: 'Arkaia Corporation', sourceUrl: 'https://arkaiacorp.com/blog/gta-vi-todo-lo-que-sabemos-2026?utm_source=chatgpt.com', episodes: [
      { title: 'El negocio perfecto', body: 'Jason recibe una llamada de un antiguo conocido que le ofrece un trabajo sencillo: robar un maletín lleno de dinero de un casino de Vice City. Lucia desconfía, pero Jason acepta convencido de que será el golpe que necesitan para empezar una nueva vida. Lo que no saben es que alguien ha filtrado sus nombres a la policía.' },
      { title: 'Nadie juega limpio', body: 'Durante el robo, todo sale mal. Las alarmas se activan, la policía rodea el edificio y su contacto desaparece con parte del dinero. Jason y Lucia consiguen escapar por los canales, pero descubren algo peor: el maletín contiene documentos que incriminan a uno de los criminales más poderosos de Leonida.' },
      { title: 'Una ciudad contra ellos', body: 'El misterioso criminal ofrece una recompensa por sus cabezas. Sin opciones, Jason y Lucia deciden devolverle el golpe robando sus cuentas secretas. Consiguen escapar con millones, pero cuando llegan a su escondite encuentran una nota: «Disfrutad del dinero. Esto acaba de empezar».' }
    ] },
  { id: 'sangre-leonida', title: 'Sangre en Leonida', genre: 'Crimen · Drama',
    excerpt: 'Una deuda del pasado puede convertirse en una guerra.',
    image: 'https://images.openai.com/static-rsc-4/0gjiCyB8j1u9t0E33OrM9t6bZg4r3Epues0FxzQQFn0USJyngktT6S_cJgT6q-CN1PktPQCkFmL_UKhLF6gsjyOGEUfwLNvYe-l5XFLXNmRyoAvmk9uRhs9FQ_5qoH0Bleq8A8DwCh6zV_DE5gYSghD9NSc7OMRviuR0LEqJXwg?purpose=inline',
    source: 'GTA VI Central', sourceUrl: 'https://gtavicentral.com/news/rockstars-new-gta-vi-graphics-are-almost-too-real?utm_source=chatgpt.com', episodes: [
      { title: 'Viejas deudas', body: 'Lucia recibe un mensaje de un antiguo amigo de su padre, quien asegura tener información sobre el hombre que arruinó a su familia. A cambio de revelar su identidad, le pide recuperar un cargamento ilegal escondido en los pantanos de Leonida. Lucia convence a Jason para acompañarla.' },
      { title: 'La emboscada', body: 'Al llegar al escondite, descubren que el cargamento ya ha sido robado. Un grupo armado los sorprende y comienza un tiroteo entre los árboles. Tras escapar por los pantanos, encuentran un teléfono perteneciente al líder de la banda. En él hay fotografías de Lucia y Jason tomadas semanas antes.' },
      { title: 'El verdadero enemigo', body: 'Siguiendo las pistas del teléfono, llegan hasta una mansión de Vice City. Allí descubren que el hombre que buscaba Lucia lleva años financiando operaciones criminales y que conocía todos sus movimientos. Jason quiere acabar con él inmediatamente, pero Lucia tiene otro plan: quedarse con todo su imperio. Esa noche, Leonida está a punto de cambiar de dueños.' }
    ] }
]

// ───────────────────────── ENCUESTAS ─────────────────────────
export const polls = [
  { id: 'duo', question: '¿Qué dúo te intriga más?', options: ['Lucia & Jason', 'Lucia en solitario', 'Jason en solitario'] },
  { id: 'setting', question: '¿Qué zona explorarías primero?', options: ['Vice City', 'Los Cayos', 'Interior de Leonida'] },
  { id: 'feature', question: '¿Qué contenido quieres ver después?', options: ['Guías de vehículos', 'Perfiles de personajes', 'Historias de la comunidad'] }
]
