// The 3D fossil gallery, shared by /3d/ (English) and /es/3d/ (Spanish). No build step, no dependencies.
// The list comes from the published catalog, so a new model appears here without touching this file.
// Wording of pieces and kinds is the same as in the app (model3d in its lib/i18n files).

// ── The only addresses in the gallery. Change BASE here and nowhere else. ────────────────────────
const BASE = 'https://models.paleodex.co';
const VIEWER = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
const DECODER = 'https://www.gstatic.com/draco/versioned/decoders/1.5.6/';

const LANG = document.documentElement.lang === 'es' ? 'es' : 'en';
const HOME = LANG === 'es' ? '/es/3d/' : '/3d/';
const BLOG = LANG === 'es' ? '/es/blog/' : '/blog/';

// ── Words ────────────────────────────────────────────────────────────────────────────────────────
const W = {
  en: {
    search: 'Search', searchHint: 'Genus, piece or place', piece: 'Type of piece', age: 'Age, oldest to youngest', all: 'All', notStated: 'Not stated',
    sort: 'Order', sorts: { piece: 'Skeletons first', az: 'Genus A–Z', age: 'Oldest first' },
    count: (n, total, genera) => n === total ? `${total} models, ${genera} genera` : `${n} of ${total} models`,
    none: 'Nothing matches that.', suggest: 'Did you mean', clear: 'Clear search and filters',
    listLoading: 'Loading the list of models', listFail: 'The list of models could not be loaded.', listOffline: 'You are offline. Reconnect to see the models.',
    notYet: '3D models are not available on this site yet.',
    noModel: 'There is no model at this address.', noModelBody: 'It may have been renamed or withdrawn.', allModels: 'All models',
    loading: 'Loading 3D model', loaded: '3D model ready', slow: 'The connection is slow. Still loading.',
    hintTouch: 'Drag to turn · pinch to zoom', hintMouse: 'Drag to turn · scroll to zoom',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Back to the first view', full: 'Full screen', fullOff: 'Leave full screen', retry: 'Try again',
    share: 'Copy link', shared: 'Link copied', prev: 'Previous', next: 'Next',
    size: 'Size of this piece', specimen: 'Specimen', titled: 'Museum title', ageRow: 'Age on record', place: 'Place on record', credit: 'Credit', licence: 'Licence', changes: 'Changes made',
    source: 'Source', museumRecord: 'Museum record', viewSource: 'View source', newTab: 'opens in a new tab',
    older: 'Older', younger: 'Younger', to: 'to', more: g => `More from ${g}`, similar: 'similar fossils', others: 'other fossils', and: 'and', read: 'Read more on PaleoDex', open: 'Read the article', photo: 'Photo: ', cropped: ', cropped',
    about: g => `About the genus ${g}`, aboutNote: 'This is about the genus in general, not about the piece shown above.', excerpt: ['Excerpts from the Wikipedia article ', ', under the licence ', '.'], version: d => ` (version of ${d})`, changed: 'The article may have changed since.', under: (g, a) => `Wikipedia covers ${g} in its article on ${a}.`, cut: '[…] marks a passage left out.', inEnglish: null, unfold: 'Read more', fold: 'Show less',
    title: (g, p) => `${g} in 3D: ${p} — PaleoDex`,
    describe: (g, p, k) => `${g} in 3D. ${p}. ${k.replace(/\.$/, '')}. Turn it, zoom in, and see the specimen, credit and licence.`,
    kind: { museum_scan: 'Scan of a museum specimen', cast_scan: 'Scan of a museum cast, not the original fossil', relief_slab: 'Slab built from a photo, not a scan', photo_reconstruction: 'Rebuilt from photos, not a scan. The hidden sides are estimated.', fossil_scan: 'Scan of a fossil', other: '3D model' },
    ofCast: { relief_slab: 'Slab built from a photo of a cast, not a scan', photo_reconstruction: 'Rebuilt from photos of a cast, not a scan. The hidden sides are estimated.' },
    remarks: { 'The photographed skull is a museum reconstruction.': 'The photographed skull is a museum reconstruction.', 'The photographed skull is an exhibition mount.': 'The photographed skull is an exhibition mount.' },
    labels: { 'CT scan of a museum specimen': 'CT scan of a museum specimen', 'CT scan of a museum specimen, digitally restored': 'CT scan of a museum specimen, digitally restored' },
    badge: { cast_scan: 'Cast', relief_slab: 'From a photo', photo_reconstruction: 'From photos', ofCast: 'Cast, from a photo' },
    pieces: { skeleton: 'Skeleton', slab: 'Fossil slab', skull: 'Skull', jaw: 'Jaw', tooth: 'Tooth', limb_bone: 'Limb bone', vertebra: 'Vertebra', bone: 'Bone', exoskeleton: 'Exoskeleton', shell: 'Shell', plant: 'Fossil plant', trackway: 'Trackway', other: 'Fossil' },
    details: { 'bone fragment': 'bone fragment', 'claw': 'claw', 'mandible (lower jaw)': 'lower jaw', 'maxilla (upper jaw)': 'upper jaw', 'femur': 'femur', 'humerus': 'humerus', 'tibia': 'tibia', 'sternum (breastbone)': 'breastbone', 'rib': 'rib', 'pelvis': 'pelvis', 'horn core': 'horn core', 'part of a skull': 'part of a skull', 'snout (front of the skull)': 'snout', 'tail spike': 'tail spike', 'tail club': 'tail club', 'test (sea-urchin shell)': 'sea-urchin shell', 'sea-urchin shell and spines on rock': 'sea-urchin shell and spines on rock', 'mounted skeleton': 'mounted skeleton', 'foot': 'foot', 'with lower jaw': 'with lower jaw', 'cranium without lower jaw': 'without lower jaw', 'hand': 'hand', 'braincase': 'braincase', 'part of the skeleton': 'part of the skeleton', 'skull and neck': 'skull and neck', 'footprint': 'footprint', 'egg': 'egg', 'armour plate': 'armour plate', 'leaf': 'leaf', 'cone': 'cone', 'seed or fruit': 'seed or fruit', 'flower': 'flower', 'wing': 'wing', 'vertebrae': 'vertebrae' },
    error: { offline: 'You are offline. Reconnect to load this model.', model: 'This model could not be loaded.', viewer: 'The 3D viewer could not start.', stalled: 'This is taking too long. Check your connection.', graphics: 'This device ran out of graphics memory.', webgl: 'This browser cannot show 3D, so here is a picture instead. Try another browser or device to turn the model.' },
  },
  es: {
    search: 'Buscar', searchHint: 'Género, pieza o lugar', piece: 'Tipo de pieza', age: 'Edad, de más antigua a más reciente', all: 'Todo', notStated: 'Sin precisar',
    sort: 'Orden', sorts: { piece: 'Esqueletos primero', az: 'Género A–Z', age: 'Más antiguos primero' },
    count: (n, total, genera) => n === total ? `${total} modelos, ${genera} géneros` : `${n} de ${total} modelos`,
    none: 'No hay nada que coincida.', suggest: '¿Quisiste decir', clear: 'Borrar búsqueda y filtros',
    listLoading: 'Cargando la lista de modelos', listFail: 'No se pudo cargar la lista de modelos.', listOffline: 'Sin conexión. Conéctate para ver los modelos.',
    notYet: 'Los modelos 3D todavía no están disponibles en este sitio.',
    noModel: 'No hay ningún modelo en esta dirección.', noModelBody: 'Puede que haya cambiado de nombre o se haya retirado.', allModels: 'Todos los modelos',
    loading: 'Cargando modelo 3D', loaded: 'Modelo 3D listo', slow: 'La conexión es lenta. Sigue cargando.',
    hintTouch: 'Arrastra para girar · pellizca para ampliar', hintMouse: 'Arrastra para girar · usa la rueda para ampliar',
    zoomIn: 'Acercar', zoomOut: 'Alejar', reset: 'Volver a la vista inicial', full: 'Pantalla completa', fullOff: 'Salir de pantalla completa', retry: 'Reintentar',
    share: 'Copiar enlace', shared: 'Enlace copiado', prev: 'Anterior', next: 'Siguiente',
    size: 'Tamaño de esta pieza', specimen: 'Ejemplar', titled: 'Título en el museo', ageRow: 'Edad registrada', place: 'Lugar registrado', credit: 'Crédito', licence: 'Licencia', changes: 'Cambios realizados',
    source: 'Fuente', museumRecord: 'Registro del museo', viewSource: 'Ver fuente', newTab: 'se abre en otra pestaña',
    older: 'Más antiguo', younger: 'Más reciente', to: 'a', more: g => `Más de ${g}`, similar: 'fósiles parecidos', others: 'otros fósiles', and: 'y', read: 'Sigue leyendo en PaleoDex', open: 'Leer el artículo', photo: 'Foto: ', cropped: ', recortada',
    about: g => `Sobre el género ${g}`, aboutNote: 'Trata del género en general, no de la pieza que se ve arriba.', excerpt: ['Extractos del artículo de Wikipedia ', ', con licencia ', '.'], version: d => ` (versión del ${d})`, changed: 'El artículo puede haber cambiado desde entonces.', under: (g, a) => `Wikipedia trata ${g} en su artículo sobre ${a}.`, cut: '[…] indica un pasaje omitido.', inEnglish: 'Está en inglés porque no tenemos un texto en español sobre este género.', unfold: 'Leer más', fold: 'Leer menos',
    title: (g, p) => `${g} en 3D: ${p} — PaleoDex`,
    describe: (g, p, k) => `${g} en 3D. ${p}. ${k.replace(/\.$/, '')}. Gíralo, acércate y consulta el ejemplar, el crédito y la licencia.`,
    kind: { museum_scan: 'Escaneo de un ejemplar de museo', cast_scan: 'Escaneo de una réplica de museo, no del fósil original', relief_slab: 'Losa creada a partir de una foto, no es un escaneo', photo_reconstruction: 'Reconstruido a partir de fotos, no es un escaneo. Los lados ocultos son una estimación.', fossil_scan: 'Escaneo de un fósil', other: 'Modelo 3D' },
    ofCast: { relief_slab: 'Losa creada a partir de una foto de una réplica, no es un escaneo', photo_reconstruction: 'Reconstruido a partir de fotos de una réplica, no es un escaneo. Los lados ocultos son una estimación.' },
    remarks: { 'The photographed skull is a museum reconstruction.': 'El cráneo fotografiado es una reconstrucción de museo.', 'The photographed skull is an exhibition mount.': 'El cráneo fotografiado es un montaje de exposición.' },
    labels: { 'CT scan of a museum specimen': 'Escaneo por tomografía (TC) de un ejemplar de museo', 'CT scan of a museum specimen, digitally restored': 'Escaneo por tomografía (TC) de un ejemplar de museo, con restauración digital' },
    badge: { cast_scan: 'Réplica', relief_slab: 'Desde una foto', photo_reconstruction: 'Desde fotos', ofCast: 'Réplica, desde una foto' },
    pieces: { skeleton: 'Esqueleto', slab: 'Losa fósil', skull: 'Cráneo', jaw: 'Quijada', tooth: 'Diente', limb_bone: 'Hueso de extremidad', vertebra: 'Vértebra', bone: 'Hueso', exoskeleton: 'Exoesqueleto', shell: 'Concha', plant: 'Planta fósil', trackway: 'Rastro de huellas', other: 'Fósil' },
    details: { 'bone fragment': 'fragmento de hueso', 'claw': 'garra', 'mandible (lower jaw)': 'mandíbula inferior', 'maxilla (upper jaw)': 'maxilar superior', 'femur': 'fémur', 'humerus': 'húmero', 'tibia': 'tibia', 'sternum (breastbone)': 'esternón', 'rib': 'costilla', 'pelvis': 'pelvis', 'horn core': 'núcleo óseo del cuerno', 'part of a skull': 'parte de un cráneo', 'snout (front of the skull)': 'hocico', 'tail spike': 'púa de la cola', 'tail club': 'maza de la cola', 'test (sea-urchin shell)': 'caparazón de erizo de mar', 'sea-urchin shell and spines on rock': 'caparazón y púas de erizo de mar sobre roca', 'mounted skeleton': 'esqueleto montado', 'foot': 'pie', 'with lower jaw': 'con mandíbula inferior', 'cranium without lower jaw': 'sin mandíbula inferior', 'hand': 'mano', 'braincase': 'neurocráneo', 'part of the skeleton': 'parte del esqueleto', 'skull and neck': 'cráneo y cuello', 'footprint': 'huella', 'egg': 'huevo', 'armour plate': 'placa ósea', 'leaf': 'hoja', 'cone': 'cono', 'seed or fruit': 'semilla o fruto', 'flower': 'flor', 'wing': 'ala', 'vertebrae': 'vértebras' },
    error: { offline: 'Sin conexión. Conéctate para cargar este modelo.', model: 'No se pudo cargar este modelo.', viewer: 'No se pudo iniciar el visor 3D.', stalled: 'Está tardando demasiado. Revisa tu conexión.', graphics: 'El dispositivo se quedó sin memoria gráfica.', webgl: 'Este navegador no puede mostrar 3D, así que aquí tienes una imagen. Prueba con otro navegador o dispositivo para girar el modelo.' },
  },
}[LANG];

// Posts on this site about a genus in the gallery. Title and text are the post's own title and meta description, word for word.
// The pictures are 3d/read/<name>-640.webp and -1200.webp, cut to 3:2 from the first picture of the post. photo: author, licence and
// file on Wikimedia Commons, where the licence asks for a credit. The other three are free of that: public domain, or CC0 (tric).
const POSTS = {
  arch: { at: 'archaeopteryx-fossil-that-arrived-on-cue',
    en: ['Archaeopteryx: The Fossil That Arrived Right on Cue for Darwin',
    'A feathered animal with teeth and a bony tail, found two years after On the Origin of Species. The critic who called it a bird, and 2025 proof it could fly.'],
    es: ['Archaeopteryx: el fósil que llegó justo a tiempo para Darwin',
    'Un animal con plumas, dientes y cola ósea, hallado tras El origen de las especies. El esqueleto de 700 libras, y la prueba de 2025 de que podía volar.'],
    photo: ['Richard Mortel', 'by/2.0', 'Archaeopteryx,_Berlin_Natural_History_Museum_(40183890151).jpg'] },
  steg: { at: 'stegosaurus-had-no-second-brain',
    en: ['Did Stegosaurus Have a Second Brain?',
    'Stegosaurus really has a huge chamber in its hips. What O. C. Marsh wrote about it in 1881, how it became a second brain, and what living birds suggest filled it.'],
    es: ['¿Tenía el estegosaurio un segundo cerebro?',
    'El estegosaurio tiene de verdad una enorme cámara en la cadera. Lo que O. C. Marsh escribió sobre ella en 1881, cómo se convirtió en un segundo cerebro y qué sugieren las aves sobre lo que la llenaba.'] },
  spike: { at: 'did-a-stegosaurus-really-spike-an-allosaurus',
    en: ['Did a Stegosaurus Really Spike an Allosaurus?',
    'One Allosaurus tail bone from Utah has a hole that matches a Stegosaurus spike very well, rimmed with bone that rebuilt in life. Direct evidence like it is rare.'],
    es: ['¿Un estegosaurio apuñaló de verdad a un alosaurio?',
    'Una vértebra de la cola de un alosaurio de Utah tiene un agujero que coincide muy bien con una púa de estegosaurio, con hueso que se regeneró en vida. Las pruebas así escasean.'],
    photo: ['mrwynd', 'by/2.0', 'Allosaurus_attacks_Stegosaurus.jpg'] },
  tric: { at: 'triceratops-fought-triceratops',
    en: ['Triceratops Horns Weren’t Just For T. rex',
    'A 2009 statistical study of hundreds of Triceratops and Centrosaurus skulls found one bone scarred roughly ten times as often in Triceratops — and the reasoning that rules out predators as the cause.'],
    es: ['Los Cuernos Del Triceratops No Eran Solo Para El T. rex',
    'Un estudio estadístico de 2009 sobre cientos de cráneos de Triceratops y Centrosaurus encontró un hueso dañado casi diez veces más seguido en Triceratops — y el razonamiento que descarta a los depredadores como causa.'] },
  wars: { at: 'the-bone-wars',
    en: ['The Bone Wars',
    'Two 19th-century scientists hated each other so much they spent 20 years sabotaging digs — bribery, spies, dynamite — and named most dinosaurs you know.'],
    es: ['Las Guerras de los Huesos',
    'Dos científicos del siglo XIX se odiaban tanto que pasaron 20 años saboteando excavaciones, y nombraron casi todos los dinosaurios que conoces.'] },
  lyuba: { at: 'what-killed-lyuba-the-baby-mammoth',
    en: ['What Killed Lyuba, the Baby Mammoth?',
    'A month-old mammoth calf found in Siberia in 2007 was healthy when she died, and her airway was packed with fine mud. Why her body lasted 40,000 years is a proposal, not a finding.'],
    es: ['¿Qué mató a Lyuba, la cría de mamut?',
    'Una cría de mamut de un mes hallada en Siberia en 2007 estaba sana cuando murió, y tenía la vía aérea llena de barro fino. Por qué su cuerpo duró 40.000 años es una propuesta, no un hallazgo.'],
    photo: ['Ruth Hartnup', 'by/2.0', 'Lyuba_the_mummified_baby_mammoth.jpg'] },
  last: { at: 'when-did-the-last-mammoth-die',
    en: ['When Did the Last Mammoth Actually Die?',
    'Woolly mammoths were still alive in 2000 BC on a single Arctic island. In 2024, 21 genomes tested the obvious explanation for why they finally vanished — and ruled it out.'],
    es: ['¿Cuándo murió realmente el último mamut?',
    'Todavía había mamuts vivos en el año 2000 a.C., en una sola isla del Ártico. En 2024, 21 genomas pusieron a prueba la explicación obvia de por qué desaparecieron — y la descartaron.'],
    photo: ['Flying Puffin', 'by-sa/2.0', 'Woolly_mammoth.jpg'] },
  wolf: { at: 'what-colossal-actually-brought-back',
    en: ['They Brought Back the Dire Wolf. Did They?',
    'Colossal edited 14 genes in grey wolf cells, 20 changes in total, and called the result a dire wolf. No dire wolf DNA went in, and the animal is not even in the genus Canis.'],
    es: ['Revivieron Al Lobo Terrible. ¿O No?',
    'Colossal editó 14 genes en células de lobo gris, 20 cambios en total, y llamó lobo terrible al resultado. No entró ADN de lobo terrible, y el animal ni siquiera pertenece al género Canis.'],
    photo: ['Mariomassone & Momotarou2012', 'by-sa/3.0', 'Canis_lupus_%26_Aenocyon_dirus.jpg'] },
};
// The closest post first, two at most.
const READ = { Archaeopteryx: ['arch'], Stegosaurus: ['steg', 'spike'], Triceratops: ['tric', 'wars'], Allosaurus: ['spike'], Mammuthus: ['lyuba', 'last'], Canis: ['wolf'] };

// A genus that is less certain than the rest, by specimen. It says so only while the catalog gives the piece this genus.
const DOUBT = {
  'USNM V 1031': ['Merycodus', { en: 'The museum places this piece in Antilocapridae, the pronghorn family. The genus is less certain.', es: 'El museo clasifica esta pieza en Antilocapridae, la familia del berrendo. El género es menos seguro.' }[LANG]],
};

// ── The catalog ──────────────────────────────────────────────────────────────────────────────────
const RANK = ['skeleton', 'slab', 'skull', 'jaw', 'tooth', 'limb_bone', 'vertebra', 'bone', 'exoskeleton', 'shell', 'plant', 'trackway'];
const GLB = /^models\/[A-Za-z0-9._-]+\.glb$/, THUMB = /^thumbs\/[A-Za-z0-9._-]+\.webp$/;
const str = v => (typeof v === 'string' && v.trim() ? v : null);
const link = v => (/^https?:\/\//i.test(v) ? v.replace(/^http:\/\/n2t\.net\//, 'https://n2t.net/') : null);

function readCatalog(c) {
  if (c?.schema !== 1 || !Array.isArray(c.models)) return null;
  const list = c.models.filter(m => str(m?.genus) && str(m.slug) && GLB.test(m.glb) && THUMB.test(m.thumb)).map(m => {
    const age = readAge(str(m.geologic_age));
    const detail = Object.hasOwn(W.details, m.depicts_detail ?? '') ? W.details[m.depicts_detail] : null;
    const code = RANK.includes(m.depicts) ? m.depicts : 'other';
    // Sometimes the detail is the whole name: "Skeleton · mounted skeleton" says the same thing twice.
    const alone = detail && /mounted|sea-urchin|^(part of the skeleton|skull and neck|footprint|egg|vertebrae)$/.test(m.depicts_detail);
    // "With lower jaw" says nothing without the piece it belongs to, so the page title gives both.
    const both = /\bwith(out)? /.test(m.depicts_detail);
    const kind = Object.hasOwn(W.kind, m.kind) ? m.kind : 'other';
    // Some museum scans say more in their label, such as a digital restoration. A label not known here falls back to the kind.
    // A model built from a photo may show a cast. Only the list of changes says so, and a cast is always called a cast.
    const ofCast = Object.hasOwn(W.ofCast, kind) && /\b(photos? of a|shows? a) cast\b/i.test(m.changes);
    const remark = Object.keys(W.remarks).find(r => m.changes?.includes(r));
    const made = (kind === 'museum_scan' && Object.hasOwn(W.labels, m.label ?? '') ? W.labels[m.label] : ofCast ? W.ofCast[kind] : W.kind[kind]) + (remark ? ` ${W.remarks[remark]}` : '');
    const out = {
      key: `${m.genus}-${m.slug}`.toLowerCase(), genus: m.genus, slug: m.slug, glb: `${BASE}/${m.glb}`, bytes: m.glb_bytes, thumb: `${BASE}/${m.thumb}`,
      code, kind, made, badge: W.badge[ofCast ? 'ofCast' : kind], piece: alone ? cap(detail) : W.pieces[code], detail: alone ? null : detail, called: detail && both ? `${W.pieces[code]} ${detail}` : detail ?? W.pieces[code],
      metres: m.length_m > 0 ? m.length_m : null, orbit: str(m.camera_orbit) ?? '0deg 75deg auto', age, place: readPlace(str(m.locality)),
      specimen: readSpecimen(str(m.specimen)), numbered: !/^Not stated/.test(m.specimen), titled: str(m.title_at_source), doubt: DOUBT[m.specimen]?.[0] === m.genus ? DOUBT[m.specimen][1] : null, credit: str(m.credit)?.replace(/&amp;/g, '&') ?? null, changes: /^None\b/.test(m.changes) && m.credit_required !== true ? null : str(m.changes),
      licence: str(m.licence), licenceUrl: link(m.licence_url), source: link(m.source_url),
    };
    out.text = fold([out.genus, out.piece, W.pieces[code], detail, age?.long, age?.period && period(age.period), out.place, out.specimen, out.titled, Object.hasOwn(WRONG_PLACE, m.locality ?? '') ? null : m.locality, m.geologic_age].join(' '));
    return out;
  });
  return list.length ? list : null;
}
const museumGenus = m => m.titled?.split(' ')[0];   // only where the museum's name for the piece differs from ours
const rank = m => { const i = RANK.indexOf(m.code); return i < 0 ? RANK.length : i; };
const byName = (a, b) => (a.genus < b.genus ? -1 : a.genus > b.genus ? 1 : 0);
const byPiece = (a, b) => rank(a) - rank(b) || (b.metres ?? 0) - (a.metres ?? 0) || byName(a, b) || (a.slug < b.slug ? -1 : 1);
// Among the pieces of one genus, as in the app: the same type of piece as a scan comes before one rebuilt from photos, whatever its size.
const photos = m => (m.kind === 'photo_reconstruction' ? 1 : 0);
const inGenus = (a, b) => rank(a) - rank(b) || photos(a) - photos(b) || byPiece(a, b);
// The list itself shows the slabs built from one photo after the scans: there are hundreds of them.
const flat = m => (m.kind === 'relief_slab' ? 1 : 0);
const SORTS = { piece: (a, b) => flat(a) - flat(b) || byPiece(a, b), az: (a, b) => byName(a, b) || inGenus(a, b), age: (a, b) => (a.age?.order ?? 1e6) - (b.age?.order ?? 1e6) || byName(a, b) || inGenus(a, b) };

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const num = (n, d) => n.toLocaleString(LANG, { maximumFractionDigits: d });
function metres(m) {      // same steps as the app
  if (m >= 1) return `${num(m, 1)} m`;
  if (m >= 0.1) return `${Math.round(m * 100)} cm`;
  if (m >= 0.01) return `${num(m * 100, 1)} cm`;
  return `${num(Number((m * 1000).toPrecision(2)), 1)} mm`;
}

// ── Ages and places. Known names are translated; anything else stays as the record writes it. ─────
const PERIODS = ['Cambrian', 'Ordovician', 'Silurian', 'Devonian', 'Carboniferous', 'Permian', 'Triassic', 'Jurassic', 'Cretaceous', 'Paleogene', 'Neogene', 'Quaternary'];
const EPOCHS = ['Paleocene', 'Eocene', 'Oligocene', 'Miocene', 'Pliocene', 'Pleistocene', 'Holocene'];
const PARTS = ['Early', 'Middle', 'Late'];
const ERAS = ['Paleozoic', 'Mesozoic', 'Cenozoic'];
const WITHIN = { Mississippian: 'Carboniferous', Pennsylvanian: 'Carboniferous', Paleocene: 'Paleogene', Eocene: 'Paleogene', Oligocene: 'Paleogene', Miocene: 'Neogene', Pliocene: 'Neogene', Pleistocene: 'Quaternary', Holocene: 'Quaternary' };
const GEO_ES = {
  Paleozoic: 'Paleozoico', Mesozoic: 'Mesozoico', Cenozoic: 'Cenozoico', Terreneuvian: 'Terreneuviense', Miaolingian: 'Miaolingiense', Furongian: 'Furongiense', Cisuralian: 'Cisuraliense', Guadalupian: 'Guadalupiense', Lopingian: 'Lopingiense',
  Cambrian: 'Cámbrico', Ordovician: 'Ordovícico', Silurian: 'Silúrico', Devonian: 'Devónico', Carboniferous: 'Carbonífero', Permian: 'Pérmico', Triassic: 'Triásico', Jurassic: 'Jurásico', Cretaceous: 'Cretácico', Paleogene: 'Paleógeno', Neogene: 'Neógeno', Quaternary: 'Cuaternario', Tertiary: 'Terciario',
  Paleocene: 'Paleoceno', Eocene: 'Eoceno', Oligocene: 'Oligoceno', Miocene: 'Mioceno', Pliocene: 'Plioceno', Pleistocene: 'Pleistoceno', Holocene: 'Holoceno', Early: 'Temprano', Middle: 'Medio', Late: 'Tardío',
  Albian: 'Albiense', Cenomanian: 'Cenomaniense', Campanian: 'Campaniense', Maastrichtian: 'Maastrichtiense', Kimmeridgian: 'Kimmeridgiense',
  Santonian: 'Santoniense', Coniacian: 'Coniaciense', Turonian: 'Turoniense', Aptian: 'Aptiense', Barremian: 'Barremiense', Hauterivian: 'Hauteriviense', Valanginian: 'Valanginiense', Berriasian: 'Berriasiense', Tithonian: 'Titoniense', Oxfordian: 'Oxfordiense', Callovian: 'Calloviense', Bathonian: 'Bathoniense', Bajocian: 'Bajociense', Aalenian: 'Aaleniense', Toarcian: 'Toarciense', Pliensbachian: 'Pliensbachiense', Sinemurian: 'Sinemuriense', Hettangian: 'Hettangiense', Rhaetian: 'Rhaetiense', Norian: 'Noriense', Carnian: 'Carniense', Ladinian: 'Ladiniense', Anisian: 'Anisiense', Olenekian: 'Olenekiense', Induan: 'Induense', Changhsingian: 'Changhsingiense', Wuchiapingian: 'Wuchiapingiense', Capitanian: 'Capitaniense', Wordian: 'Wordiense', Roadian: 'Roadiense', Kungurian: 'Kunguriense', Artinskian: 'Artinskiense', Sakmarian: 'Sakmariense', Asselian: 'Asseliense', Gzhelian: 'Gzheliense', Kasimovian: 'Kasimoviense', Moscovian: 'Moscoviense', Bashkirian: 'Bashkiriense', Serpukhovian: 'Serpukhoviense', Visean: 'Viseense', Tournaisian: 'Tournaisiense', Famennian: 'Fameniense', Frasnian: 'Frasniense', Givetian: 'Givetiense', Eifelian: 'Eifeliense', Emsian: 'Emsiense', Pragian: 'Pragiense', Lochkovian: 'Lochkoviense', Ludfordian: 'Ludfordiense', Gorstian: 'Gorstiense', Homerian: 'Homeriense', Sheinwoodian: 'Sheinwoodiense', Telychian: 'Telychiense', Aeronian: 'Aeroniense', Rhuddanian: 'Rhuddaniense', Hirnantian: 'Hirnantiense', Katian: 'Katiense', Sandbian: 'Sandbiense', Darriwilian: 'Darriwiliense', Dapingian: 'Dapingiense', Floian: 'Floiense', Tremadocian: 'Tremadociense', Danian: 'Daniense', Selandian: 'Selandiense', Thanetian: 'Thanetiense', Ypresian: 'Ypresiense', Lutetian: 'Luteciense', Bartonian: 'Bartoniense', Priabonian: 'Priaboniense', Rupelian: 'Rupeliense', Chattian: 'Chattiense', Aquitanian: 'Aquitaniense', Burdigalian: 'Burdigaliense', Langhian: 'Langhiense', Serravallian: 'Serravalliense', Tortonian: 'Tortoniense', Messinian: 'Messiniense', Zanclean: 'Zancliense', Piacenzian: 'Piacenziense', Gelasian: 'Gelasiense', Calabrian: 'Calabriense', Chibanian: 'Chibaniense', Mississippian: 'Misisípico', Pennsylvanian: 'Pensilvánico',
};
const geo = s => (LANG === 'es' && GEO_ES[s]) || s;
const period = geo;

// "Arikareean Early" → Early Arikareean.
function stageName(s) {
  const [, name, part] = s.match(/^(\w+) (Early|Middle|Late|zone)$/) ?? [];
  if (!part || (part === 'zone' && LANG === 'en')) return geo(s);
  return part === 'zone' ? `zona de ${name}` : LANG === 'es' ? `${geo(name)} ${geo(part)}` : `${part} ${name}`;
}

// "Mesozoic / Jurassic / Late / Kimmeridgian" → Late Jurassic (Kimmeridgian), "Jurassic / UpperJurassic" → Late Jurassic.
// An era alone stays an era. Null when the record gives no age.
function readAge(text) {
  if (!text) return null;
  const spans = text.split(/\s+to\s+/).map(s => s.split('/').map(t => t.trim()).filter(Boolean)).filter(s => s.length).map(tokens => {
    const names = [];
    for (const t of tokens) {
      if (ERAS.includes(t)) continue;
      const [, level, name] = t.match(/^(Lower|Middle|Upper)([A-Z][a-z]+)$/) ?? [];
      if (level) names.push({ name, part: PARTS[['Lower', 'Middle', 'Upper'].indexOf(level)] });
      else if (PARTS.includes(t) && names.length) names.at(-1).part = t; else names.push({ name: t });
    }
    const known = n => PERIODS.includes(n.name) || n.name in WITHIN || n.name === 'Tertiary', era = !names.length && tokens.find(t => ERAS.includes(t));
    if (era) return { label: geo(era), stage: '', period: null, order: 9e5 };
    const main = names.findLast(known);
    if (!main) return null;
    const label = !main.part ? geo(main.name) : LANG === 'es' ? `${geo(main.name)} ${geo(main.part)}` : `${main.part} ${main.name}`;
    const p = names.map(n => WITHIN[n.name] ?? n.name).find(n => PERIODS.includes(n)) ?? null;
    return { label, stage: names.slice(names.indexOf(main) + 1).map(n => stageName(n.name)).join(', '), period: p,
      order: p ? PERIODS.indexOf(p) * 100 + (EPOCHS.indexOf(main.name) + 1) * 10 + PARTS.indexOf(main.part) + 1 : 9e5 };
  });
  if (!spans.length || spans.includes(null)) return { short: text, long: text, period: null, order: 9e5 };
  return { short: spans.map(s => s.label).join(` ${W.to} `), long: spans.map(s => s.label + (s.stage ? ` (${s.stage})` : '')).join(` ${W.to} `), period: spans[0].period, order: spans[0].order };
}

const PLACE_ES = { 'United States': 'Estados Unidos', 'New Zealand': 'Nueva Zelanda', 'South Africa': 'Sudáfrica', France: 'Francia', Morocco: 'Marruecos', Peru: 'Perú', Panama: 'Panamá', Oregon: 'Oregón', 'New Mexico': 'Nuevo México', 'North Carolina': 'Carolina del Norte', 'South Dakota': 'Dakota del Sur', 'West Virginia': 'Virginia Occidental', 'Orange Free State': 'Estado Libre de Orange',
  Germany: 'Alemania', 'United Kingdom': 'Reino Unido', England: 'Inglaterra', Scotland: 'Escocia', Wales: 'Gales', Ireland: 'Irlanda', Canada: 'Canadá', Mexico: 'México', Brazil: 'Brasil', Russia: 'Rusia', Spain: 'España', Italy: 'Italia', Belgium: 'Bélgica', Switzerland: 'Suiza', Luxembourg: 'Luxemburgo', Netherlands: 'Países Bajos', Hungary: 'Hungría', Poland: 'Polonia', 'Czech Republic': 'República Checa', Turkey: 'Turquía', Lebanon: 'Líbano', Sweden: 'Suecia', Norway: 'Noruega', Denmark: 'Dinamarca', Greenland: 'Groenlandia', Japan: 'Japón', Egypt: 'Egipto', Algeria: 'Argelia', Tunisia: 'Túnez', Niger: 'Níger', Kenya: 'Kenia', Ethiopia: 'Etiopía', Kazakhstan: 'Kazajistán', Pennsylvania: 'Pensilvania', 'New Jersey': 'Nueva Jersey', 'New York': 'Nueva York', 'South Carolina': 'Carolina del Sur', 'North Dakota': 'Dakota del Norte',
  USA: 'Estados Unidos', UK: 'Reino Unido', Holland: 'Holanda', Czechia: 'Chequia', Ukraine: 'Ucrania', Kyrgyzstan: 'Kirguistán', Antarctica: 'Antártida', 'Svalbard and Jan Mayen': 'Svalbard y Jan Mayen',
  Bavaria: 'Baviera', Bayern: 'Baviera', Hessen: 'Hesse', 'Rhineland-Palatinate': 'Renania-Palatinado', 'North Rhine-Westphalia': 'Renania del Norte-Westfalia', 'Nordrhein-Westfalen': 'Renania del Norte-Westfalia', 'Baden-Württemberg': 'Baden-Wurtemberg', 'Baden-Wuerttemberg': 'Baden-Wurtemberg', Niedersachsen: 'Baja Sajonia', Saarland: 'Sarre', Limburg: 'Limburgo', Gelderland: 'Güeldres', Skåne: 'Escania', Skane: 'Escania', Rhineland: 'Renania',
  'Basse-Normandie': 'Baja Normandía', Auvergne: 'Auvernia', 'Rhône-Alpes': 'Ródano-Alpes', Bordeaux: 'Burdeos', Paris: 'París', Prague: 'Praga', 'St. Petersburg': 'San Petersburgo', Veneto: 'Véneto', 'South Moravian Region': 'Región de Moravia Meridional', 'Leicestershire and Warwickshire': 'Leicestershire y Warwickshire',
  'British Columbia': 'Columbia Británica', 'Nova Scotia': 'Nueva Escocia', Newfoundland: 'Terranova', 'Kenai Peninsula': 'Península de Kenai', 'Gaspe Peninsula': 'Península de Gaspé', 'Western Australia': 'Australia Occidental', 'Southwest Japan': 'suroeste de Japón', 'Hyogo Prefecture': 'Prefectura de Hyogo', 'Northern Cape': 'Cabo del Norte', 'Cape Prov': 'Provincia del Cabo', 'southern Namibia': 'sur de Namibia', 'Espiritu Santo': 'Espíritu Santo', 'Northeastern Part': 'parte nororiental', 'Osaka and Hokkaido': 'Osaka y Hokkaido', 'Awaji Island': 'Isla Awaji', 'Tenere Desert': 'Desierto del Teneré', 'Anti Atlas Mountains': 'Antiatlas',
  'Seymour Island': 'Isla Seymour', 'Snow Hill Island': 'Isla Cerro Nevado', 'central Transantarctic Mountains': 'centro de los montes Transantárticos', 'southern Victoria Land': 'sur de la Tierra de Victoria', 'Queen Maud Range': 'Montañas de la Reina Maud' };
// Some places in the catalog were cut out of a longer description. Checked against the source on 28 December 2026: these are not where the
// fossil was found (the author's other collections, authors of a paper, an institute, the museum's town, where a replica stands), so they
// are left out, or replaced where the source names the place. The others only have the start of the next sentence behind them.
// Once the catalog is corrected, none of this applies any more.
const WRONG_PLACE = { 'San Francisco, Paris': null, 'Bishop, Scofield': null, 'Geological Sciences, Polish Academy': null, 'Geology, Geophysics': null, 'Norman, OK. For': null, 'Knuthenborg Safaripark, Denmark. The': null, 'Poland, Germany': null,
  'Metasequoia, M': 'Alberta, Canada', 'Japan, New': 'Awaji Island, Hyogo Prefecture, Japan', 'Brazil, Araripe, Germany': 'Araripe, Brazil' };
const NEXT_SENTENCE = /\. (Specimen|The|This|Data|Bulletin|PeerJ|Pliocene\. On|UWZP\d*|NHM R\d*)\b.*$/;
const NO_PLACE = /^(Espagne|pal\.?|carr\.|ESP|BY|Earth|unrecorded|unknown or invalid)$/;
// Museum records carry codes ("Eichstätt =loc<BY<D, pal."), field labels ("Township: ") and the same name twice. Those go; the names stay.
function readPlace(text) {
  if (text && Object.hasOwn(WRONG_PLACE, text)) text = WRONG_PLACE[text];
  if (!text) return null;
  let parts = text.replace(NEXT_SENTENCE, '').replace(/\s*\[=[^\]]*\]/g, '').replace(/\b(Nearest Named Place|Township): /g, '').split(/, |; |\|/)
    .map(p => p.replace(/\s*=\S.*$/, '').replace(/\s*[\w.-]*<.*$/, '').replace(/^\[(.+)\]$/, '$1').trim()).filter(p => p && !NO_PLACE.test(p));
  if (parts.length > 1 && /^(North America|South America|Africa|Europe|Asia|Oceania)$/.test(parts.at(-1))) parts.pop();
  if (LANG === 'es') parts = parts.map(p => PLACE_ES[p] ?? p.replace(/^(.+) County$/, 'Condado de $1').replace(/^(.+) Province$/, 'Provincia de $1').replace(/^(.+) State$/, 'Estado de $1').replace(/^Isle of /, 'Isla de ').replace(/^[Nn]ear (?=[A-Z])/, 'cerca de '));
  const names = parts.map(fold), last = names.length - 1;
  return cap(parts.filter((p, i) => i === last || (names[i] !== names[last] && names.indexOf(names[i]) === i)).join(', ')) || null;
}

// A piece without a number is described in English. The set phrases are translated; names of animals, people and museums stay.
const SPECIMEN_ES = [[/^Not stated at the source$/, 'No indicado en la fuente'], [/^Skull cast of /, 'Réplica del cráneo de '], [/^Skull cast,? /, 'Réplica de un cráneo, '], [/^Skull of a juvenile$/, 'Cráneo de un ejemplar joven'], [/^Skull of /, 'Cráneo de '], [/^Skull reconstruction, /, 'Reconstrucción de un cráneo, '], [/^Skull mount, exhibition at the /, 'Montaje de un cráneo, exposición en el '], [/^Skull,? (?![a-z])/, 'Cráneo, '], [/^Cast of /, 'Réplica de '], [/^Cast, /, 'Réplica, '], [/^Tail club, /, 'Maza de la cola, '], [/^Front limb, /, 'Extremidad anterior, '], [/^Front foot of /, 'Pie delantero de '], [/^Foot of /, 'Pie de '], [/^Claw of /, 'Garra de '], [/^Tooth of /, 'Diente de '], [/^Replica skeleton, /, 'Réplica de un esqueleto, '], [/^Reconstructed skull, /, 'Cráneo reconstruido, '], [/ \(cast\)$/, ' (réplica)'], [/^(SPbU|Sauriermuseum Aathal) cast$/, 'Réplica, $1'], [/ \(holotype\)$/, ' (holotipo)'], [/, holotype$/, ', holotipo'], [/, skull and neck$/, ', cráneo y cuello'], [/, mounted skeleton of the dodo, /, ', esqueleto montado del dodo, '], [/, seen from above$/, ', visto desde arriba'], [/, displayed at the /, ', expuesto en el ']];
const readSpecimen = s => (LANG === 'es' && s ? SPECIMEN_ES.reduce((t, [from, to]) => t.replace(from, to), s) : s);

// ── Small helpers ────────────────────────────────────────────────────────────────────────────────
// Text always goes in as text, never as HTML, because it comes from a fetched file.
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat().filter(k => k != null && k !== false));
  return n;
}
const ICONS = { in: 'M12 5v14M5 12h14', out: 'M5 12h14', reset: 'M4 5v5h5M4.6 10A8 8 0 1 1 4 13.5', full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', off: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5', prev: 'M14.5 5l-7 7 7 7', next: 'M9.5 5l7 7-7 7' };
function icon(name) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICONS[name]); s.append(p);
  return s;
}
const out = (url, label) => el('a', { href: url, target: '_blank', rel: 'noopener', 'aria-label': `${label} (${W.newTab})` }, label);
const $ = id => document.getElementById(id);
const say = text => { $('g3d-say').textContent = text; };

// ── State lives in the address, so every view can be shared and Back works ───────────────────────
const indexBox = $('g3d-index'), modelBox = $('g3d-model'), listBox = $('g3d-list');
let models = null, shown = [], cards = new Map(), placed = '', indexScroll = 0, indexUrl = HOME, viewer = null;
const filters = { q: '', piece: '', age: '', sort: 'piece' };

function readFilters() {
  const p = new URLSearchParams(location.search);
  filters.q = p.get('q') ?? '';
  filters.piece = p.get('piece') ?? '';
  filters.age = p.get('age') ?? '';
  filters.sort = Object.hasOwn(SORTS, p.get('sort') ?? '') ? p.get('sort') : 'piece';
}
function filterUrl() {
  const p = new URLSearchParams();
  if (filters.q.trim()) p.set('q', filters.q.trim());
  if (filters.piece) p.set('piece', filters.piece);
  if (filters.age) p.set('age', filters.age);
  if (filters.sort !== 'piece') p.set('sort', filters.sort);
  const s = p.toString();
  return HOME + (s && `?${s}`);
}
const modelUrl = m => `${HOME}?m=${encodeURIComponent(m.key)}`;

// ── Index ────────────────────────────────────────────────────────────────────────────────────────
const ageKey = m => m.age?.period ?? 'none';
const matches = (m, skip) => (skip === 'piece' || !filters.piece || m.code === filters.piece) && (skip === 'age' || !filters.age || ageKey(m) === filters.age)
  && fold(filters.q).split(/\s+/).every(w => m.text.includes(w));

function card(m) {
  const twin = models.some(o => o !== m && o.genus === m.genus && o.piece === m.piece && o.detail === m.detail);   // tell equal-looking cards apart
  return el('a', { class: 'mcard', href: modelUrl(m), 'data-key': m.key },
    el('span', { class: 'mcard-pic' },
      el('img', { src: m.thumb, alt: '', width: 512, height: 512, loading: 'lazy', decoding: 'async', onerror: e => e.target.remove() }),
      m.badge && el('span', { class: 'mcard-badge' }, m.badge)),
    el('span', { class: 'mcard-name', style: `--n:${m.genus.length}` }, m.genus),
    el('span', { class: 'mcard-piece' }, m.piece + (m.detail ? ` · ${m.detail}` : '')),
    m.age && el('span', { class: 'mcard-age' }, m.age.short),
    m.titled && el('span', { class: 'mcard-age' }, `${W.titled}: ${m.titled}`),   // why a search for the museum's name finds this one
    twin && m.numbered && el('span', { class: 'mcard-age' }, m.specimen));
}

function chips(name, legend, options) {
  return el('fieldset', { class: `chips chips-${name}` }, el('legend', {}, legend),
    el('div', { class: 'chips-row' }, options.map(([value, label]) => el('label', { class: 'chip' },
      el('input', { type: 'radio', name, value, onchange: () => { filters[name] = value; apply(); } }), el('span', {}, label, ' ', el('b', { 'data-count': value }))))));
}

function buildIndex() {
  const codes = [...RANK, 'other'].filter(c => models.some(m => m.code === c));
  const ages = PERIODS.filter(p => models.some(m => ageKey(m) === p)).map(p => [p, period(p)]);
  if (models.some(m => ageKey(m) === 'none')) ages.push(['none', W.notStated]);
  const search = el('input', { type: 'search', id: 'g3d-q', placeholder: W.searchHint, autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search', oninput: e => { filters.q = e.target.value; apply(); } });
  const sort = el('select', { id: 'g3d-sort', onchange: e => { filters.sort = e.target.value; apply(); } }, Object.entries(W.sorts).map(([v, t]) => el('option', { value: v }, t)));
  cards = new Map(models.map(m => [m.key, card(m)])); placed = '';
  listBox.replaceChildren(
    el('form', { class: 'tools', role: 'search', onsubmit: e => { e.preventDefault(); search.blur(); } },
      el('div', { class: 'field field-q' }, el('label', { for: 'g3d-q' }, W.search), search),
      chips('piece', W.piece, [['', W.all], ...codes.map(c => [c, W.pieces[c]])]),
      chips('age', W.age, [['', W.all], ...ages])),
    el('div', { class: 'results' }, el('p', { id: 'g3d-count', role: 'status' }), el('label', { for: 'g3d-sort' }, W.sort), sort),
    el('div', { class: 'mgrid', id: 'g3d-grid' }, [...cards.values()]),
    el('div', { class: 'empty', id: 'g3d-empty', hidden: true }));
}

function apply(keepUrl) {
  shown = models.filter(m => matches(m)).sort(SORTS[filters.sort]);
  $('g3d-q').value !== filters.q && ($('g3d-q').value = filters.q);
  $('g3d-sort').value = filters.sort;
  for (const name of ['piece', 'age']) {
    const pool = models.filter(m => matches(m, name));
    for (const input of listBox.querySelectorAll(`input[name=${name}]`)) {
      const n = input.value ? pool.filter(m => (name === 'piece' ? m.code : ageKey(m)) === input.value).length : pool.length;
      input.checked = input.value === filters[name];
      if (keepUrl && input.checked && input.value) input.closest('.chips-row').scrollLeft = input.parentNode.offsetLeft - 40;   // a shared address may pick one that is out of sight
      input.disabled = !n && !input.checked;
      input.parentNode.querySelector('b').textContent = n;
    }
  }
  // Cards move only when the order changes. A search or a filter just hides some, which keeps typing quick in a long list.
  if (placed !== filters.sort) { placed = filters.sort; $('g3d-grid').append(...[...models].sort(SORTS[placed]).map(m => cards.get(m.key))); }
  const keep = new Set(shown.map(m => m.key));
  for (const [key, node] of cards) if (node.hidden === keep.has(key)) node.hidden = !node.hidden;
  for (const m of shown.slice(0, 10)) cards.get(m.key).querySelector('img')?.setAttribute('loading', 'eager');
  $('g3d-count').textContent = W.count(shown.length, models.length, new Set(models.map(m => m.genus)).size);
  const empty = $('g3d-empty');
  empty.hidden = shown.length > 0;
  if (!shown.length) {
    const guess = nearest(filters.q);
    empty.replaceChildren(el('p', {}, W.none, guess && ` ${W.suggest} `, guess && el('button', { type: 'button', class: 'linkish', onclick: () => { Object.assign(filters, { q: guess, piece: '', age: '' }); apply(); } }, guess), guess && '?'),
      el('button', { type: 'button', class: 'btn', onclick: () => { Object.assign(filters, { q: '', piece: '', age: '' }); apply(); $('g3d-q').focus(); } }, W.clear));
  }
  indexUrl = filterUrl();
  if (!keepUrl) history.replaceState(null, '', indexUrl);
  languageLinks();
}

// "estegosaurio" → Stegosaurus. Only asked when a search finds nothing.
function nearest(q) {
  const a = fold(q.trim());
  if (a.length < 4) return null;
  const best = [...new Set(models.flatMap(m => [m.genus, museumGenus(m)]).filter(Boolean))].map(g => [distance(a, fold(g)), g]).sort((x, y) => x[0] - y[0])[0];
  return best[0] <= Math.max(1, Math.floor(a.length / 3)) ? best[1] : null;
}
function distance(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

// ── One model ────────────────────────────────────────────────────────────────────────────────────
function findModel(id) {
  const key = id.toLowerCase();
  // The whole address first; a genus alone (?m=bison) opens its best piece, the same one the app shows.
  const exact = models.find(m => m.key === key) ?? models.filter(m => m.genus.toLowerCase() === key).sort(inGenus)[0];
  if (exact) return exact;
  // An address from before the catalog corrected a genus: the specimen in it is still the same, or the name is the museum's.
  const before = models.filter(m => /^[a-z]+$/.test(key.slice(0, -m.slug.length - 1)) && key.endsWith(`-${m.slug.toLowerCase()}`));
  return (before.length === 1 ? before[0] : models.filter(m => museumGenus(m)?.toLowerCase() === key).sort(inGenus)[0]) ?? null;
}

function modelPage(m) {
  const row = (label, ...value) => value[0] && el('div', {}, el('dt', {}, label), el('dd', {}, ...value));
  const name = m.piece + (m.detail ? ` · ${m.detail}` : '');
  const order = shown.includes(m) ? shown : [...models].sort(SORTS[filters.sort]);
  const at = order.indexOf(m);
  const step = (o, dir) => o ? el('a', { class: `step step-${dir}`, href: modelUrl(o), rel: dir }, dir === 'prev' && icon('prev'), el('span', {}, el('small', {}, W[dir]), o.genus), dir === 'next' && icon('next')) : el('span');
  const more = morePieces(m);
  const posts = READ[m.genus] ?? [];
  const share = el('button', { type: 'button', class: 'btn btn-quiet share', onclick: async () => {
    try { await navigator.clipboard.writeText(location.origin + modelUrl(m)); share.textContent = W.shared; say(W.shared); setTimeout(() => { share.textContent = W.share; }, 2500); } catch { prompt(W.share, location.origin + modelUrl(m)); }
  } }, W.share);
  place = row(W.place, m.place);
  origin = [
    row(W.credit, m.credit),
    row(W.licence, m.licence && (m.licenceUrl ? out(m.licenceUrl, m.licence) : m.licence)),
    row(W.changes, m.changes && el('span', { lang: 'en' }, m.changes)),
    row(W.source, m.source && out(m.source, /^https:\/\/n2t\.net\//.test(m.source) ? W.museumRecord : W.viewSource)),
  ].filter(Boolean);
  const stage = el('div', { class: 'stage' }), about = el('section', { class: 'genus', hidden: true });
  modelBox.replaceChildren(
    el('p', { class: 'crumb' }, el('a', { href: LANG === 'es' ? '/es/' : '/' }, 'PaleoDex'), ' → ', el('a', { href: indexUrl, 'data-back': '' }, W.allModels), ` → ${m.genus}`),
    el('div', { class: 'one' },
      el('header', { class: 'one-head' }, el('h1', { tabindex: '-1', style: `--n:${m.genus.length}` }, m.genus), el('p', { class: 'one-piece' }, name), el('p', { class: 'one-kind' }, m.made), m.doubt && el('p', { class: 'one-kind' }, m.doubt)),
      el('div', { class: 'one-view' }, stage, el('div', { class: 'under' }, el('nav', { class: 'steps' }, step(order[at - 1], 'prev'), step(order[at + 1], 'next')), share)),
      el('dl', { class: 'facts one-facts' },
        row(W.size, m.metres && metres(m.metres)),
        row(W.specimen, m.specimen),
        row(W.titled, m.titled),
        row(W.ageRow, m.age?.long, m.age?.period && timeline(m.age.period)),
        place),
      el('dl', { class: 'facts one-below' })),
    about,
    posts.length ? el('section', { class: 'also' }, el('h2', {}, W.read), el('div', { class: posts.length > 1 ? 'reads' : 'reads reads-one' }, posts.map(teaser))) : '',
    more.pieces.length ? el('section', { class: 'also' }, el('h2', {}, more.title), el('div', { class: 'mgrid' }, more.pieces.map(card))) : '');
  fit();
  viewer = openViewer(stage, m, name);
  aboutGenus(about, m.genus);
}

// The cards at the end of the page come in sixes, which fill rows of six, three and two (see .also .mgrid). First every other piece of
// the same genus. Then the same type of piece, one per genus before any genus comes twice: the same part (claw, lower jaw) first, then the
// nearest age, then the nearest place. Only if the type runs out, other types by age and place. The catalog names no animal groups, so
// none are used, and the title says "similar" only when every added piece is of the same type.
function morePieces(m) {
  const family = models.filter(o => o !== m && o.genus === m.genus).sort(inGenus), here = m.place?.split(', ') ?? [];
  const part = o => (o.piece === m.piece && o.detail === m.detail ? 0 : 1);
  const years = o => (o.age?.period && m.age?.period ? Math.abs(o.age.order - m.age.order) : 1e6);
  const near = o => o.place?.split(', ').filter(p => here.includes(p)).length ?? 0;
  const rest = models.filter(o => o.genus !== m.genus).sort((a, b) => part(a) - part(b) || years(a) - years(b) || near(b) - near(a) || byPiece(a, b));
  const same = rest.filter(o => o.code === m.code), different = rest.filter(o => o.code !== m.code), seen = new Set();
  const once = o => !seen.has(o.genus) && seen.add(o.genus);
  const added = [...new Set([...same.filter(once), ...same, ...different.filter(once), ...different])].slice(0, Math.max(6, Math.ceil(family.length / 6) * 6) - family.length);
  const title = [family.length && W.more(m.genus), added.length && (added.every(o => o.code === m.code) ? W.similar : W.others)].filter(Boolean).join(` ${W.and} `);
  return { pieces: [...family, ...added], title: cap(title) };
}

// The facts stand beside the viewer, and the viewer grows with them as far as the first screen allows. When they are taller than that,
// the credit moves to a row of its own below. If that is not enough licence and source follow, then the place. So no hole opens under the viewer.
let place = null, origin = [];
function fit() {
  const one = modelBox.querySelector('.one');
  if (!one || one.querySelector('.is-full')) return;
  const facts = one.querySelector('.one-facts'), below = one.querySelector('.one-below'), under = one.querySelector('.under');
  const tooTall = () => facts.getBoundingClientRect().bottom - under.getBoundingClientRect().bottom > 32;
  facts.append(...[place, ...origin].filter(Boolean));
  if (!matchMedia('(min-width:901px)').matches || !tooTall()) return;
  below.append(origin[0]);
  if (tooTall()) below.append(...origin);
  if (tooTall() && place) below.prepend(place);
}
addEventListener('resize', fit);
document.fonts.ready.then(fit);

// The whole card opens the post: the link in its title is stretched over it. The picture is decoration, the title says what it is about.
function teaser(key) {
  const p = POSTS[key], [title, text] = p[LANG], [by, licence, file] = p.photo ?? [], at = w => `/3d/read/${key}-${w}.webp`;
  return el('article', { class: 'read' },
    el('div', { class: 'read-pic' }, el('img', { src: at(640), srcset: `${at(640)} 640w, ${at(1200)} 1200w`, sizes: '(max-width:900px) 90vw, 570px', width: 1200, height: 800, alt: '', loading: 'lazy', decoding: 'async' })),
    el('div', { class: 'read-text' },
      el('h3', {}, el('a', { href: BLOG + p.at }, title)),
      el('p', {}, text),
      el('div', { class: 'read-foot' }, el('p', { class: 'read-go', 'aria-hidden': 'true' }, W.open, icon('next')),
        by && el('p', { class: 'read-credit' }, W.photo, out(`https://commons.wikimedia.org/wiki/File:${file}`, by), ', ', out(`https://creativecommons.org/licenses/${licence}/`, `CC ${licence.toUpperCase().replace('/', ' ')}`), W.cropped))));
}

// ── About the genus: the app's quotations from Wikipedia, word for word ──────────────────────────
// One small file per language, asked for when the first model is opened. The model never waits for it: no text, no block.
let texts = null;
async function aboutGenus(box, genus) {
  try {
    texts ??= fetch(`/3d/genus-${LANG}.json`, { cache: 'no-cache', signal: AbortSignal.timeout(20000) }).then(r => (r.ok ? r.json() : Promise.reject(r.status)));
    const file = await texts, t = file.schema === 1 && Object.hasOwn(file.genera, genus) ? file.genera[genus] : null;
    if (!t || !box.isConnected) return;
    const lang = t.lang === LANG ? null : t.lang;   // English text on the Spanish page says so, to readers and to screen readers
    const [before, between, after] = W.excerpt, cut = JSON.stringify(t).includes('[…]');
    const version = t.version && W.version(new Date(t.version).toLocaleDateString(LANG, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }));
    const parts = t.sections.map(s => {
      if (!s.more) return el('div', {}, el('h3', { lang }, s.heading), el('p', { lang }, s.short));
      const rest = el('span', { hidden: true }, ` ${s.more}`), head = el('h3', { lang }, s.heading);
      const button = el('button', { type: 'button', class: 'linkish', 'aria-expanded': 'false', 'aria-label': `${W.unfold}: ${s.heading}`, onclick: () => {
        const open = rest.hidden, word = open ? W.fold : W.unfold;
        rest.hidden = !open;
        button.textContent = word; button.setAttribute('aria-label', `${word}: ${s.heading}`); button.setAttribute('aria-expanded', String(open));
        if (!open && head.getBoundingClientRect().top < 80) head.scrollIntoView({ block: 'start', behavior: 'instant' });   // a long text just closed above the reader
      } }, W.unfold);
      return el('div', {}, head, el('p', { lang }, s.short, rest), button);
    });
    box.replaceChildren(
      el('h2', {}, W.about(genus)),
      el('p', { class: 'genus-note' }, [W.aboutNote, t.under && W.under(genus, t.under), lang && W.inEnglish].filter(Boolean).join(' ')),
      el('p', { class: 'genus-source' }, before, out(t.url, LANG === 'es' ? `«${t.title}»` : `“${t.title}”`), version, between, out(file.licence + (LANG === 'es' ? 'deed.es' : ''), 'CC BY-SA 4.0'), after, !version && ` ${W.changed}`, cut && ` ${W.cut}`),
      t.lead ? el('p', { class: 'genus-lead', lang }, t.lead) : '',
      parts.length ? el('div', { class: 'genus-parts' }, parts) : '');
    box.hidden = false;
  } catch { texts = null; }   // the next model asks again
}

function timeline(p) {
  const i = PERIODS.indexOf(p), last = PERIODS.length - 1, room = LANG === 'es' ? 4 : 3;   // the Spanish words at the two ends are longer
  const at = i === 0 ? 'left:0;transform:none' : i === last ? 'right:0;transform:none' : `left:${((i + 0.5) / PERIODS.length * 100).toFixed(1)}%`;
  return el('span', { class: 'time' },
    el('span', { class: 'time-bar', 'aria-hidden': 'true' }, PERIODS.map(x => el('i', { class: x === p ? 'on' : null, title: period(x) }))),
    el('span', { class: 'time-ends' }, el('span', { class: i < room && 'gone' }, W.older), el('b', { style: at }, period(p)), el('span', { class: i > last - room && 'gone' }, W.younger)));
}

// ── The viewer. One at a time: closing it removes the model from memory. ─────────────────────────
function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
}

function openViewer(stage, m, name) {
  let mv = null, finished = false, closed = false, attempt = 0, timer = 0, pct = 0, quiet = 0, drawn = false, seconds = 0;
  const bar = el('i'), status = el('p', { class: 'cover-text' }), note = el('p', { class: 'cover-note' });
  const cover = el('div', { class: 'cover' }, el('img', { src: m.thumb, alt: '', onerror: e => e.target.remove() }), el('div', { class: 'cover-foot' }, status, note, el('div', { class: 'track' }, bar)));
  const problem = el('div', { class: 'problem', hidden: true });
  const tool = (ic, label, act) => el('button', { type: 'button', class: 'tool', 'aria-label': label, title: label, onclick: act }, icon(ic));
  const fullBtn = tool('full', W.full, () => setFull(!stage.classList.contains('is-full')));
  const hint = matchMedia('(pointer: coarse)').matches ? W.hintTouch : W.hintMouse;
  const tools = el('div', { class: 'toolbar' }, el('span', { class: 'hint' }, hint),
    tool('in', W.zoomIn, () => mv?.zoom(3)), tool('out', W.zoomOut, () => mv?.zoom(-3)), tool('reset', W.reset, reset), fullBtn);
  const scene = el('div', { class: 'scene' }, cover, problem);
  stage.replaceChildren(scene, tools);

  function setFull(on) {
    stage.classList.toggle('is-full', on);
    document.documentElement.classList.toggle('g3d-full', on);
    fullBtn.replaceChildren(icon(on ? 'off' : 'full'));
    fullBtn.setAttribute('aria-label', on ? W.fullOff : W.full); fullBtn.title = on ? W.fullOff : W.full;
    if (mv) mv.touchAction = on ? 'none' : 'pan-y';   // in the page, an up-down swipe must still scroll the page
    if (!on) fit();   // the window may have changed size meanwhile
  }
  const onKey = e => { if (e.key === 'Escape') setFull(false); };
  document.addEventListener('keydown', onKey);

  async function reset() {
    if (!mv) return;
    // The viewer ignores a view equal to the last one it was given, so hand it the present one first.
    mv.cameraOrbit = mv.getCameraOrbit().toString(); mv.cameraTarget = mv.getCameraTarget().toString(); mv.fieldOfView = `${mv.getFieldOfView()}deg`;
    await mv.updateComplete;
    mv.cameraOrbit = m.orbit; mv.cameraTarget = 'auto auto auto'; mv.fieldOfView = 'auto';
  }

  function show(code) {
    clearInterval(timer);
    mv?.remove(); mv = null;
    tools.classList.add('off');
    cover.classList.add('still');
    problem.replaceChildren(el('p', { role: 'alert' }, W.error[code]), code === 'webgl' ? '' : el('button', { type: 'button', class: 'btn', onclick: () => {
      // The viewer library can only start once per page, so those two failures need a fresh page.
      if (code === 'viewer' || code === 'graphics') location.reload(); else start();
    } }, W.retry));
    problem.hidden = false;
    if (code === 'offline') addEventListener('online', () => { if (!closed && !problem.hidden) start(); }, { once: true });
  }
  // One error per attempt. A dropped connection can break the download before the browser says it is offline, so wait a moment.
  function fail(code, n) {
    if (closed || finished || n !== attempt) return;
    finished = true;
    let sent = false;
    const report = () => { if (sent || closed || n !== attempt) return; sent = true; show(code !== 'graphics' && navigator.onLine === false ? 'offline' : code); };
    if (code === 'graphics' || navigator.onLine === false) return report();
    addEventListener('offline', report, { once: true });
    setTimeout(report, 1500);
  }

  async function start() {
    const n = ++attempt;
    clearInterval(timer);
    finished = false; pct = 0; quiet = 0; seconds = 0;
    problem.hidden = true; cover.hidden = false; cover.classList.remove('still'); tools.classList.add('off');
    note.textContent = ''; progress(0);
    if (!hasWebGL()) { finished = true; return show('webgl'); }
    // Slow is fine, stuck is not: give up after 25 s without progress, counting only seconds in which the page was drawn.
    (function frame() { drawn = true; if (!closed && !finished && n === attempt) requestAnimationFrame(frame); })();
    timer = setInterval(() => {
      if (finished) return clearInterval(timer);
      if (!drawn) { quiet = 0; return; }
      drawn = false;
      if (++seconds === 8) { note.textContent = W.slow; say(W.slow); }
      if (++quiet > 25) fail('stalled', n);
    }, 1000);
    try {
      self.ModelViewerElement = self.ModelViewerElement || { dracoDecoderLocation: DECODER };
      await import(VIEWER);
      customElements.get('model-viewer').modelCacheSize = 0;   // keep no closed model in memory
    } catch { return fail('viewer', n); }
    if (closed || n !== attempt) return;
    mv = el('model-viewer', { 'camera-controls': '', 'disable-tap': '', 'interaction-prompt': 'none', 'shadow-intensity': '0.6', loading: 'eager', 'touch-action': stage.classList.contains('is-full') ? 'none' : 'pan-y',
      alt: `${m.genus}. ${name}`, 'camera-orbit': m.orbit,
      // Screen-reader words in the page's language; the twelve "view from" positions stay silent, as in the app.
      a11y: JSON.stringify({ 'interaction-prompt': hint, ...Object.fromEntries(['', 'upper-', 'lower-'].flatMap(p => ['front', 'right', 'back', 'left'].map(s => [p + s, '']))) }),
      onprogress: e => { const p = Math.round(e.detail.totalProgress * 100); if (n === attempt && p !== pct) { quiet = 0; progress(p); } },
      onload: () => { if (closed || finished || n !== attempt) return; finished = true; cover.hidden = true; tools.classList.remove('off'); say(W.loaded); },
      onerror: e => { const lost = e.detail?.type === 'webglcontextlost'; if (lost && finished && n === attempt) finished = false; fail(lost ? 'graphics' : 'model', n); } },
      // The library puts an invisible dot in the exact centre, and a press on it does not turn the model. This empties it.
      el('span', { slot: 'pan-target' }));
    // A second try asks for the file again instead of reusing the copy that failed.
    mv.setAttribute('src', m.glb + (n > 1 ? `?try=${n}` : ''));
    scene.prepend(mv);
  }
  function progress(p) {
    pct = p;
    bar.style.transform = `scaleX(${p / 100})`;
    status.textContent = `${W.loading} · ${p}%` + (m.bytes ? ` · ${num(m.bytes / 1e6, 1)} MB` : '');
  }
  say(W.loading);
  start();
  return { close() { closed = true; clearInterval(timer); document.removeEventListener('keydown', onKey); setFull(false); mv?.remove(); mv = null; stage.replaceChildren(); } };
}

// ── Moving between the two views ─────────────────────────────────────────────────────────────────
const plainTitle = document.title, plainDescription = document.querySelector('meta[name=description]').content;
function languageLinks() {
  const q = location.search, set = (sel, attr, v) => document.querySelectorAll(sel).forEach(n => n.setAttribute(attr, v));
  set('.langsw a', 'href', (LANG === 'es' ? '/3d/' : '/es/3d/') + q);
  const m = new URLSearchParams(q).get('m'), tail = m ? `?m=${encodeURIComponent(m)}` : '';
  set('link[rel=canonical], link[rel=alternate][hreflang=' + LANG + ']', 'href', `https://paleodex.co${HOME}${tail}`);
  set('link[rel=alternate][hreflang=en], link[rel=alternate][hreflang=x-default]', 'href', `https://paleodex.co/3d/${tail}`);
  set('link[rel=alternate][hreflang=es]', 'href', `https://paleodex.co/es/3d/${tail}`);
}
function message(box, title, body, ...actions) { box.replaceChildren(el('div', { class: 'notice' }, el('h2', { tabindex: '-1' }, title), body && el('p', {}, body), actions)); }

function route(moved) {
  viewer?.close(); viewer = null;
  const id = new URLSearchParams(location.search).get('m');
  document.documentElement.classList.toggle('g3d-one', id !== null);
  if (id === null) {
    modelBox.replaceChildren();
    document.title = plainTitle; document.querySelector('meta[name=description]').content = plainDescription;
    readFilters(); apply(true);
    if (moved) scrollTo({ top: indexScroll, behavior: 'instant' });
    return;
  }
  const m = findModel(id);
  if (!m) {
    message(modelBox, W.noModel, W.noModelBody, el('a', { class: 'btn', href: HOME, 'data-back': '' }, W.allModels));
    document.title = `${W.noModel} — PaleoDex`;
  } else {
    if (id !== m.key) history.replaceState(null, '', modelUrl(m));
    modelPage(m);
    document.title = W.title(m.genus, m.called.toLowerCase());
    document.querySelector('meta[name=description]').content = W.describe(m.genus, cap(m.called), m.made) + (m.doubt ? ` ${m.doubt}` : '');
  }
  languageLinks();
  if (moved) { scrollTo({ top: 0, behavior: 'instant' }); modelBox.querySelector('h1, h2')?.focus({ preventScroll: true }); }
}

document.addEventListener('click', e => {
  const a = e.target.closest?.('a[href]');
  if (!a || !models || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin || url.pathname !== HOME || url.hash) return;
  e.preventDefault();
  if (!document.documentElement.classList.contains('g3d-one')) indexScroll = scrollY;
  history.pushState(null, '', url.pathname + url.search);
  route(true);
});
addEventListener('popstate', () => { if (models) route(true); });
// Remember where the list was when Back or Forward leaves it, too.
addEventListener('scroll', () => { if (!document.documentElement.classList.contains('g3d-one')) indexScroll = scrollY; }, { passive: true });

async function load() {
  const one = document.documentElement.classList.contains('g3d-one'), box = one ? modelBox : listBox;
  const host = new URL(BASE).hostname;
  // The test address must never serve the public site: say so plainly instead.
  if (/(^|\.)r2\.dev$/.test(host) && /(^|\.)paleodex\.co$/.test(location.hostname)) return message(box, W.notYet);
  box.replaceChildren(el('p', { class: 'wait', role: 'status' }, W.listLoading));
  try {
    const res = await fetch(`${BASE}/catalog.json`, { cache: 'no-cache', signal: AbortSignal.timeout(20000) });
    models = res.ok ? readCatalog(await res.json()) : null;
  } catch { models = null; }
  if (!models) {
    message(box, navigator.onLine === false ? W.listOffline : W.listFail, null, el('button', { type: 'button', class: 'btn', onclick: load }, W.retry));
    return;
  }
  history.scrollRestoration = 'manual';
  buildIndex();
  readFilters(); apply(true);
  route(false);
}
load();
