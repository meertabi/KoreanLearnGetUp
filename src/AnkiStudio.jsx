import React, { useEffect, useRef, useState } from 'react';
import {
  formatDue,
  getAllDecks,
  getAnkiQueue,
  getAnkiStats,
  getDeckCards,
  makeId,
  mergeAnkiBackup,
  normalizeAnkiState,
  reviewCard,
} from './anki.js';
import { parseApkg, parseTextCards } from './ankiImport.js';

const blankCard = { ko: '', roman: '', english: '', urdu: '', category: '' };

function downloadFile(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

export default function AnkiStudio({ state, onChange, notify, speak, Icon }) {
  const [selectedDeck, setSelectedDeck] = useState('eps-starter');
  const [studyMode, setStudyMode] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [newDeckTitle, setNewDeckTitle] = useState('');
  const [cardForm, setCardForm] = useState(blankCard);
  const [importBusy, setImportBusy] = useState(false);
  const [importError, setImportError] = useState('');
  const fileRef = useRef(null);
  const newDeckRef = useRef(null);
  const safeState = normalizeAnkiState(state);
  const decks = getAllDecks(safeState);
  const cards = getDeckCards(safeState, selectedDeck);
  const stats = getAnkiStats(safeState, selectedDeck);
  const queue = getAnkiQueue(safeState, selectedDeck);
  const currentCard = queue[0];
  const selectedDeckInfo = decks.find(deck => deck.id === selectedDeck) || decks[0];
  const matchingCards = cards.filter(card => `${card.ko} ${card.roman} ${card.english} ${card.urdu} ${card.category}`.toLowerCase().includes(query.toLowerCase()));
  const filteredCards = matchingCards.slice(0, 100);

  useEffect(() => { setFlipped(false); }, [currentCard?.id, selectedDeck]);
  useEffect(() => {
    if (!decks.some(deck => deck.id === selectedDeck)) setSelectedDeck(decks[0]?.id || 'eps-starter');
  }, [decks.length, selectedDeck]);

  const update = next => onChange(normalizeAnkiState(next));
  const chooseDeck = id => { setSelectedDeck(id); setStudyMode(true); setQuery(''); };
  const review = rating => {
    if (!currentCard) return;
    update(reviewCard(safeState, currentCard.id, rating));
    setFlipped(false);
    notify(`Review saved · ${currentCard.ko}`);
  };
  const ensureCustomDeck = next => {
    let deck = next.decks.find(item => item.id === selectedDeck);
    if (!deck) {
      deck = { id: makeId('deck'), title: 'My Korean Deck', description: '', source: 'My deck', license: 'My content', custom: true };
      next.decks.push(deck);
    }
    return deck;
  };
  const addDeck = event => {
    event.preventDefault();
    const title = newDeckTitle.trim();
    if (!title) return;
    const next = normalizeAnkiState(safeState);
    const deck = { id: makeId('deck'), title: title.slice(0, 100), description: '', source: 'My deck', license: 'My content', custom: true };
    next.decks.push(deck);
    update(next);
    setSelectedDeck(deck.id);
    setNewDeckTitle('');
    notify(`Deck ban gaya: ${title}`);
  };
  const addCard = event => {
    event.preventDefault();
    if (!cardForm.ko.trim() || (!cardForm.english.trim() && !cardForm.urdu.trim())) {
      notify('Korean word aur English/Urdu meaning dono zaroori hain');
      return;
    }
    const next = normalizeAnkiState(safeState);
    const deck = ensureCustomDeck(next);
    next.cards.push({
      id: makeId('card'), deckId: deck.id, ko: cardForm.ko.trim(), roman: cardForm.roman.trim(),
      english: cardForm.english.trim(), urdu: cardForm.urdu.trim(), category: cardForm.category.trim(),
      source: 'My card', license: 'My content',
    });
    update(next);
    setSelectedDeck(deck.id);
    setCardForm(blankCard);
    setShowAdd(false);
    notify('Card add ho gaya');
  };
  const deleteCard = card => {
    if (!safeState.cards.some(item => item.id === card.id)) return;
    if (!window.confirm(`Delete ${card.ko}?`)) return;
    const next = normalizeAnkiState(safeState);
    next.cards = next.cards.filter(item => item.id !== card.id);
    delete next.reviews[card.id];
    delete next.newCardLog[card.id];
    update(next);
    notify('Card delete ho gaya');
  };
  const deleteDeck = deck => {
    if (!deck.custom) return;
    if (!window.confirm(`Delete deck “${deck.title}” and its cards?`)) return;
    const next = normalizeAnkiState(safeState);
    const ids = new Set(next.cards.filter(card => card.deckId === deck.id).map(card => card.id));
    next.decks = next.decks.filter(item => item.id !== deck.id);
    next.cards = next.cards.filter(card => card.deckId !== deck.id);
    Object.keys(next.reviews).forEach(id => { if (ids.has(id)) delete next.reviews[id]; });
    Object.keys(next.newCardLog).forEach(id => { if (ids.has(id)) delete next.newCardLog[id]; });
    update(next);
    setSelectedDeck('eps-starter');
    notify('Deck delete ho gaya');
  };
  const importCards = (imported, filename) => {
    const next = normalizeAnkiState(safeState);
    const groups = new Map();
    for (const card of imported) {
      const deckTitle = (card.deckName || filename.replace(/\.[^.]+$/, '') || 'Imported Korean').slice(0, 100);
      if (!groups.has(deckTitle)) groups.set(deckTitle, []);
      groups.get(deckTitle).push(card);
    }
    let firstDeckId = null;
    for (const [deckTitle, group] of groups) {
      let deck = next.decks.find(item => item.title.toLowerCase() === deckTitle.toLowerCase());
      if (!deck) {
        deck = { id: makeId('deck'), title: deckTitle, description: `Imported from ${filename}`, source: filename, license: 'User-provided file — verify license', custom: true };
        next.decks.push(deck);
      }
      if (!firstDeckId) firstDeckId = deck.id;
      for (const card of group) {
        if (next.cards.length >= 10000) throw new Error('Custom card limit 10,000 hai. Pehle kuch cards delete karein.');
        next.cards.push({ ...card, id: makeId('card'), deckId: deck.id });
      }
    }
    update(next);
    setSelectedDeck(firstDeckId || selectedDeck);
    setShowImport(false);
    notify(`${imported.length} cards import hue`);
  };
  const handleFile = async event => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setImportBusy(true);
    setImportError('');
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error('File 5 MB se chhoti honi chahiye.');
      let result;
      if (/\.apkg$/i.test(file.name)) result = await parseApkg(file);
      else {
        const text = await file.text();
        if (/\.json$/i.test(file.name)) {
          const parsed = JSON.parse(text);
          if (parsed && !Array.isArray(parsed) && typeof parsed === 'object' && Array.isArray(parsed.decks) && Array.isArray(parsed.cards) && parsed.reviews && typeof parsed.reviews === 'object') {
            const next = mergeAnkiBackup(safeState, parsed);
            update(next);
            setShowImport(false);
            notify('Anki backup import ho gaya');
            return;
          }
        }
        result = parseTextCards(text, file.name);
      }
      importCards(result.cards, file.name);
      if (result.truncated) notify('File ke pehle 5,000 cards import hue');
    } catch (error) {
      setImportError(error.message || 'File import nahi ho saka.');
    } finally {
      setImportBusy(false);
    }
  };
  const exportDeck = () => {
    const rows = [['Korean', 'Romanization', 'English', 'Urdu', 'Category', 'Level'], ...cards.map(card => [card.ko, card.roman, card.english, card.urdu, card.category, card.level])];
    downloadFile(`${selectedDeckInfo?.title || 'anki'}-cards.csv`, rows.map(row => row.map(csvCell).join(',')).join('\n'), 'text/csv;charset=utf-8');
    notify('Deck CSV export ho gayi');
  };
  const exportBackup = () => {
    downloadFile('korean-eps-anki-backup.json', JSON.stringify(safeState, null, 2), 'application/json');
    notify('Anki backup download ho gayi');
  };

  return <div className="view anki-view">
    <div className="page-header"><div><div className="eyebrow">MY ANKI WORKSPACE</div><h1>Apna Korean Anki system</h1><p>Deck banao, words import karo aur spaced repetition se review karo.</p></div><div className="page-header-action anki-header-actions"><button className="btn btn-secondary" onClick={() => setShowImport(value => !value)}><Icon name="download" size={17} /> Import</button><button className="btn btn-secondary" onClick={exportBackup}><Icon name="layers" size={17} /> Backup</button></div></div>

    <div className="anki-stats">{[
      ['Total cards', stats.total, 'layers'], ['Due now', stats.due, 'target'], ['New cards', stats.fresh, 'sparkles'], ['Reviewed', stats.reviewed, 'check'],
    ].map(([label, value, icon]) => <div className="stat-card glass" key={label}><span className="stat-icon blue"><Icon name={icon} /></span><div><strong>{value}</strong><span>{label}</span></div></div>)}</div>

    <div className="anki-layout">
      <aside className="glass anki-deck-panel"><div className="card-heading"><div><span className="eyebrow">DECKS</span><h3>Apne decks</h3></div><button className="icon-btn small" onClick={() => newDeckRef.current?.focus()} aria-label="Add deck"><Icon name="plus" /></button></div><div className="anki-deck-list">{decks.map(deck => <button key={deck.id} className={selectedDeck === deck.id ? 'active' : ''} onClick={() => chooseDeck(deck.id)}><span><strong>{deck.title}</strong><small>{deck.cardCount} cards {deck.bundled ? '· bundled' : '· my deck'}</small></span>{selectedDeck === deck.id && <Icon name="check" size={16} />}</button>)}</div><form className="anki-new-deck" onSubmit={addDeck}><input ref={newDeckRef} value={newDeckTitle} onChange={event => setNewDeckTitle(event.target.value)} placeholder="Naya deck naam" aria-label="Naya deck naam" /><button className="btn btn-soft" type="submit">Banaye</button></form><label className="anki-daily-limit">Naye cards / din<input type="number" min="1" max="100" value={safeState.settings.newPerDay} onChange={event => update({ ...safeState, settings: { ...safeState.settings, newPerDay: Number(event.target.value) } })} /></label><p className="settings-note">Tano/NIKL data: CC BY-SA 4.0. <a href="/licenses/ANKI-DATA-NOTICE.md" target="_blank" rel="noreferrer">Attribution, changes aur license</a> dekhein.</p></aside>

      <section className="glass anki-workspace">
        <div className="anki-workspace-top"><div><span className="eyebrow">{selectedDeckInfo?.source || 'MY DECK'}</span><h2>{selectedDeckInfo?.title}</h2></div><div className="anki-mode-buttons"><button className={studyMode ? 'active' : ''} onClick={() => setStudyMode(true)}>Study</button><button className={!studyMode ? 'active' : ''} onClick={() => setStudyMode(false)}>Cards</button></div>{selectedDeckInfo?.custom && <button className="btn btn-danger anki-delete-deck" onClick={() => deleteDeck(selectedDeckInfo)}><Icon name="trash" size={16} /> Delete deck</button>}</div>
        {studyMode ? <div className="anki-study">
          {currentCard ? <><div className="anki-card-meta"><span className="status-badge">{currentCard.category || `Level ${currentCard.level || '—'}`}</span><span>{formatDue(safeState.reviews[currentCard.id]?.due)}</span></div><button className={`anki-flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(value => !value)}><span className="anki-card-side">{flipped ? 'MEANING' : 'KOREAN'}</span>{!flipped ? <><strong>{currentCard.ko}</strong>{currentCard.roman && <span>{currentCard.roman}</span>}</> : <><strong>{currentCard.english || currentCard.urdu}</strong>{currentCard.english && currentCard.urdu && <span>{currentCard.urdu}</span>}{currentCard.english && currentCard.urdu && <small>{currentCard.english}</small>}</>}<span className="anki-flip-hint">Tap to {flipped ? 'see Korean' : 'reveal meaning'}</span></button><div className="anki-card-actions"><button className="btn btn-secondary" onClick={() => speak(currentCard.ko)}><Icon name="volume" size={17} /> Suno</button><button className="btn btn-soft" onClick={() => setFlipped(value => !value)}>Flip card</button></div>{flipped && <div className="anki-rating"><span>Kitna yaad tha?</span><div><button onClick={() => review(0)}>Again</button><button onClick={() => review(1)}>Hard</button><button className="good" onClick={() => review(2)}>Good</button><button className="easy" onClick={() => review(3)}>Easy</button></div></div>}</> : <div className="empty-state"><Icon name="check" size={28} /><h3>Is deck mein abhi koi card due nahi</h3><p>Naye cards ke liye Cards tab use karein ya doosra deck chuno.</p><button className="btn btn-primary" onClick={() => setStudyMode(false)}>Cards dekhein</button></div>}
        </div> : <div className="anki-library"><div className="anki-library-tools"><label className="search-box"><Icon name="search" size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Korean, meaning ya category search…" /></label><button className="btn btn-primary" onClick={() => setShowAdd(true)}><Icon name="plus" size={17} /> Add card</button><button className="btn btn-secondary" onClick={exportDeck}><Icon name="download" size={17} /> CSV</button></div><div className="anki-card-list">{filteredCards.map(card => <div className="anki-list-card" key={card.id}><div><strong>{card.ko}</strong>{card.roman && <span>{card.roman}</span>}<p>{card.english || card.urdu}{card.english && card.urdu ? ` · ${card.urdu}` : ''}</p></div><div className="anki-list-actions">{card.source === 'My card' || safeState.cards.some(item => item.id === card.id) ? <button className="icon-btn small" onClick={() => deleteCard(card)} aria-label={`Delete ${card.ko}`}><Icon name="trash" size={15} /></button> : null}<button className="icon-btn small" onClick={() => speak(card.ko)} aria-label={`Listen ${card.ko}`}><Icon name="volume" size={15} /></button></div></div>)}</div>{filteredCards.length === 0 && <div className="empty-state"><Icon name="search" size={25} /><h3>Kuch nahi mila</h3><p>Doosra search ya naya card add karein.</p></div>}{matchingCards.length > filteredCards.length && <p className="settings-note">Pehle 100 matching results dikh rahe hain. Search se specific word dhoondo.</p>}</div>}
      </section>
    </div>

    {selectedDeckInfo?.id === 'tano-core' && <div className="info-banner anki-license"><Icon name="shield" /><div><strong>Open word data · CC BY-SA 4.0</strong><p>5,671 records Tano word list / National Institute of Korean Language se adapted hain. Example sentences, audio aur images included nahi hain. <a href="https://github.com/iryna-dolid/tano-word-list" target="_blank" rel="noreferrer">Source aur attribution</a>.</p></div></div>}

    {showAdd && <div className="sheet-backdrop" onClick={() => setShowAdd(false)}><section className="word-sheet anki-modal" role="dialog" aria-modal="true" aria-label="Add Anki card" onClick={event => event.stopPropagation()}><div className="sheet-handle" /><div className="sheet-header"><div><span className="eyebrow">NEW CARD</span><h2>Card add karein</h2></div><button className="icon-btn" onClick={() => setShowAdd(false)} aria-label="Close"><Icon name="x" /></button></div><form className="anki-form" onSubmit={addCard}><label>Korean word<input required value={cardForm.ko} onChange={event => setCardForm({ ...cardForm, ko: event.target.value })} placeholder="e.g. 철근" /></label><label>Romanization<input value={cardForm.roman} onChange={event => setCardForm({ ...cardForm, roman: event.target.value })} placeholder="cheol-geun" /></label><label>English meaning<textarea value={cardForm.english} onChange={event => setCardForm({ ...cardForm, english: event.target.value })} placeholder="rebar" /></label><label>Urdu meaning<textarea value={cardForm.urdu} onChange={event => setCardForm({ ...cardForm, urdu: event.target.value })} placeholder="ریبار" /></label><label>Category<input value={cardForm.category} onChange={event => setCardForm({ ...cardForm, category: event.target.value })} placeholder="Civil" /></label><button className="btn btn-primary btn-full" type="submit">Card save karein</button></form></section></div>}

    {showImport && <div className="sheet-backdrop" onClick={() => setShowImport(false)}><section className="word-sheet anki-modal" role="dialog" aria-modal="true" aria-label="Import Anki cards" onClick={event => event.stopPropagation()}><div className="sheet-handle" /><div className="sheet-header"><div><span className="eyebrow">IMPORT</span><h2>Apni Anki file layein</h2></div><button className="icon-btn" onClick={() => setShowImport(false)} aria-label="Close"><Icon name="x" /></button></div><p>CSV, TSV, JSON ya APKG upload karein. Sirf wahi files import karein jin ka aapke paas reuse permission ho; audio/images import nahi honge.</p><input ref={fileRef} type="file" accept=".csv,.tsv,.txt,.json,.apkg" onChange={handleFile} disabled={importBusy} />{importBusy && <p>File parhai ja rahi hai…</p>}{importError && <div className="auth-error" role="alert">{importError}</div>}<div className="anki-import-help"><strong>CSV headers</strong><p>korean, english, romanization, urdu, category, level</p><strong>Backup</strong><p>Apna pehle export kiya hua JSON backup bhi wapis import kar sakte hain.</p></div></section></div>}
  </div>;
}

