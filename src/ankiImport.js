const MAX_IMPORT_CARDS = 5000;

const clean = (value, max = 1000) => {
  let input = String(value ?? '');
  if (typeof document !== 'undefined' && /<[^>]+>/.test(input)) {
    try {
      input = new DOMParser().parseFromString(input, 'text/html').body.textContent || '';
    } catch {
      input = input.replace(/<[^>]*>/g, '');
    }
  } else {
    input = input.replace(/<[^>]*>/g, '');
  }
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
};

const headerKey = value => clean(value, 100).toLowerCase().replace(/[^a-z0-9]/g, '');

function parseDelimited(input, delimiter = ',') {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') { field += '"'; index += 1; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === delimiter) { row.push(field); field = ''; }
    else if (char === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (char !== '\r') field += char;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter(cells => cells.some(cell => clean(cell).length));
}

const aliases = {
  ko: ['korean', 'word', 'front', 'ko', 'hangul', 'vocab'],
  english: ['english', 'meaning', 'back', 'en', 'glossen', 'translation', 'englishmeaning'],
  urdu: ['urdu', 'urdumeaning', 'urdu translation'],
  roman: ['romanization', 'roman', 'romaji', 'pronunciation', 'romanised'],
  category: ['category', 'categories', 'tags', 'tag', 'topic'],
  level: ['level', 'grade', 'difficulty'],
};

function valueFrom(record, names) {
  const entries = Object.entries(record);
  for (const name of names) {
    const match = entries.find(([key]) => headerKey(key) === headerKey(name));
    if (match && clean(match[1]).length) return match[1];
  }
  return '';
}

function objectToCard(record, index) {
  const ko = clean(valueFrom(record, aliases.ko), 500);
  const english = clean(valueFrom(record, aliases.english), 1000);
  const urdu = clean(valueFrom(record, aliases.urdu), 1000);
  if (!ko || (!english && !urdu)) return null;
  return {
    id: clean(record.id || record.noteId || `import-${index}`, 150),
    ko,
    roman: clean(valueFrom(record, aliases.roman), 200),
    english,
    urdu,
    category: clean(valueFrom(record, aliases.category), 200),
    level: Number(valueFrom(record, aliases.level)) || 0,
    deckName: clean(record.deck || record.deckName || record.deck_name, 100),
    source: 'User import',
    license: 'User-provided file — verify license',
  };
}

function rowsToCards(rows) {
  if (!rows.length) return [];
  const first = rows[0].map(headerKey);
  const hasHeader = first.some(cell => aliases.ko.some(alias => headerKey(alias) === cell) || aliases.english.some(alias => headerKey(alias) === cell));
  const headers = hasHeader ? rows[0] : ['korean', 'english', 'romanization', 'urdu', 'category', 'level'];
  const data = hasHeader ? rows.slice(1) : rows;
  const cards = [];
  for (let index = 0; index < data.length && cards.length < MAX_IMPORT_CARDS; index += 1) {
    const record = {};
    headers.forEach((header, column) => { record[header] = data[index][column] ?? ''; });
    const card = objectToCard(record, index);
    if (card) cards.push(card);
  }
  return cards;
}

export function parseTextCards(input, filename = 'cards.csv') {
  const source = String(input || '');
  if (!source.trim()) throw new Error('File khaali hai.');
  let cards;
  if (/\.json$/i.test(filename) || /^[\[{]/.test(source.trim())) {
    const parsed = JSON.parse(source);
    const list = Array.isArray(parsed) ? parsed : parsed.cards || parsed.notes;
    if (!Array.isArray(list)) throw new Error('JSON mein cards/notes array nahi mila.');
    cards = list.slice(0, MAX_IMPORT_CARDS).map(objectToCard).filter(Boolean);
  } else {
    const delimiter = source.includes('\t') ? '\t' : source.includes(';') ? ';' : ',';
    cards = rowsToCards(parseDelimited(source, delimiter));
  }
  if (!cards.length) throw new Error('Koi valid Korean/meaning card nahi mila. Headers: korean, english, romanization, urdu.');
  return { cards, truncated: cards.length >= MAX_IMPORT_CARDS };
}

function resultRows(result) {
  if (!result?.length) return [];
  const [columns, ...values] = [result[0].columns, ...result[0].values];
  return values.map(row => Object.fromEntries(columns.map((column, index) => [column, row[index]])));
}

export async function parseApkg(file) {
  const [{ unzipSync }, { default: initSqlJs }, { default: wasmUrl }] = await Promise.all([
    import('fflate'),
    import('sql.js'),
    import('sql.js/dist/sql-wasm.wasm?url'),
  ]);
  const SQL = await initSqlJs({ locateFile: () => wasmUrl });
  const archive = unzipSync(new Uint8Array(await file.arrayBuffer()));
  const collection = archive['collection.anki2'] || archive['collection.anki21'];
  if (!collection) throw new Error('APKG mein collection.anki2 nahi mila. CSV export try karein.');
  const db = new SQL.Database(collection);
  try {
    let deckNames = {};
    try {
      const col = resultRows(db.exec('SELECT decks FROM col'))[0];
      if (col?.decks) {
        const decks = JSON.parse(col.decks);
        deckNames = Object.fromEntries(Object.entries(decks).map(([id, deck]) => [String(id), clean(deck.name || 'Imported deck', 100)]));
      }
    } catch { /* Older APKG files may not have deck metadata. */ }
    const notes = resultRows(db.exec('SELECT id, flds, tags FROM notes'));
    const noteMap = new Map(notes.map(note => [String(note.id), note]));
    const cardRows = resultRows(db.exec('SELECT id, nid, did FROM cards'));
    const cards = [];
    for (const row of cardRows.slice(0, MAX_IMPORT_CARDS)) {
      const note = noteMap.get(String(row.nid));
      if (!note) continue;
      const fields = String(note.flds || '').split('\u001f');
      const ko = clean(fields[0], 500);
      const english = clean(fields.slice(1).join(' / '), 1000);
      if (!ko || !english) continue;
      cards.push({
        id: `apkg:${row.id}`,
        ko,
        roman: '',
        english,
        urdu: '',
        category: clean(note.tags, 200),
        level: 0,
        deckName: deckNames[String(row.did)] || 'Imported APKG',
        source: 'User APKG import',
        license: 'User-provided file — verify license',
      });
    }
    if (!cards.length) throw new Error('APKG se text cards extract nahi hue. CSV export try karein.');
    return { cards, truncated: cardRows.length >= MAX_IMPORT_CARDS };
  } finally {
    db.close();
  }
}

