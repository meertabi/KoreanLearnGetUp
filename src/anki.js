import { ankiWords } from './ankiData.js';
import { vocabulary } from './data.js';

export const ANKI_STORAGE_KEY = 'eps-anki-v3';
export const DAY_MS = 24 * 60 * 60 * 1000;
export const DEFAULT_ANKI_STATE = {
  decks: [],
  cards: [],
  reviews: {},
  // The first review of a new card is logged so newPerDay is a real daily limit.
  newCardLog: {},
  settings: { newPerDay: 20 },
};

export const BUNDLED_DECKS = [
  {
    id: 'tano-core',
    title: 'Korean Core · 5,671 words',
    description: 'Tano / NIKL adapted word list with English glosses and levels.',
    source: 'Tano word list / National Institute of Korean Language',
    license: 'CC BY-SA 4.0',
    bundled: true,
  },
  {
    id: 'eps-starter',
    title: 'EPS Starter · academy words',
    description: 'Original daily, workplace, safety and civil vocabulary.',
    source: 'Korean EPS Academy',
    license: 'Original academy content',
    bundled: true,
  },
];

const tanoCards = ankiWords.map(([id, ko, roman, english, level, category, pos]) => ({
  id: `tano:${id}`,
  deckId: 'tano-core',
  ko,
  roman,
  english,
  level: Number(level),
  category,
  pos,
  source: 'Tano / NIKL',
  license: 'CC BY-SA 4.0',
}));

const starterCards = vocabulary.map((word, index) => ({
  id: `starter:${index}`,
  deckId: 'eps-starter',
  ko: word.ko,
  roman: word.roman,
  urdu: word.urdu,
  english: word.english,
  category: word.category,
  source: 'Korean EPS Academy',
}));

export const bundledCards = [...tanoCards, ...starterCards];
const bundledCardIds = new Set(bundledCards.map(card => card.id));
const bundledDeckIds = new Set(BUNDLED_DECKS.map(deck => deck.id));

const text = (value, max = 500) => String(value ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
const number = (value, fallback = 0, min = 0, max = Number.MAX_SAFE_INTEGER) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
};

export function ankiDateKey(timestamp = Date.now()) {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function normalizeAnkiState(raw) {
  const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const decks = [];
  const deckIds = new Set();
  if (Array.isArray(source.decks)) {
    for (const deck of source.decks.slice(0, 30)) {
      if (!deck || typeof deck !== 'object') continue;
      const id = text(deck.id || `custom-${decks.length}`, 100);
      if (!id || deckIds.has(id) || bundledDeckIds.has(id)) continue;
      deckIds.add(id);
      decks.push({
        id,
        title: text(deck.title || 'My deck', 100),
        description: text(deck.description || '', 300),
        source: text(deck.source || 'User deck', 200),
        license: text(deck.license || 'User-provided content — verify license', 200),
        custom: true,
      });
    }
  }
  const validDeckIds = new Set(decks.map(deck => deck.id));
  const cards = [];
  const cardIds = new Set();
  if (Array.isArray(source.cards)) {
    for (const card of source.cards.slice(0, 10000)) {
      if (!card || typeof card !== 'object') continue;
      const id = text(card.id || `custom-${cards.length}`, 150);
      const deckId = text(card.deckId, 100);
      if (!id || cardIds.has(id) || bundledCardIds.has(id) || !validDeckIds.has(deckId)) continue;
      const normalized = {
        id,
        deckId,
        ko: text(card.ko || card.front, 500),
        roman: text(card.roman || card.romanization, 200),
        english: text(card.english || card.back, 1000),
        urdu: text(card.urdu, 1000),
        category: text(card.category || card.tags, 200),
        level: number(card.level, 0, 0, 20),
        source: text(card.source || 'User import', 200),
        license: text(card.license || 'User-provided content — verify license', 200),
      };
      if (!normalized.ko || (!normalized.english && !normalized.urdu)) continue;
      cardIds.add(id);
      cards.push(normalized);
    }
  }

  const blockedKeys = new Set(['__proto__', 'constructor', 'prototype']);
  const reviews = {};
  if (source.reviews && typeof source.reviews === 'object' && !Array.isArray(source.reviews)) {
    for (const [key, value] of Object.entries(source.reviews).slice(0, 10000)) {
      const id = text(key, 150);
      if (!id || blockedKeys.has(id) || !value || typeof value !== 'object' || Array.isArray(value)) continue;
      reviews[id] = {
        due: number(value.due, 0, 0),
        ease: number(value.ease, 2.5, 1.3, 3),
        interval: number(value.interval, 0, 0, 36500),
        reps: number(value.reps, 0, 0, 100000),
        lapses: number(value.lapses, 0, 0, 100000),
        lastReview: number(value.lastReview, 0, 0),
      };
    }
  }

  const newCardLog = {};
  if (source.newCardLog && typeof source.newCardLog === 'object' && !Array.isArray(source.newCardLog)) {
    for (const [key, value] of Object.entries(source.newCardLog).slice(0, 10000)) {
      const id = text(key, 150);
      if (!id || blockedKeys.has(id) || !value || typeof value !== 'object') continue;
      const deckId = text(value.deckId, 100);
      const date = text(value.date, 10);
      if (!deckId || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
      newCardLog[id] = { deckId, date };
    }
  }

  return {
    decks,
    cards,
    reviews,
    newCardLog,
    settings: { newPerDay: number(source.settings?.newPerDay, 20, 1, 100) },
  };
}

export function getAllDecks(state) {
  const safe = normalizeAnkiState(state);
  const bundled = BUNDLED_DECKS.map(deck => ({
    ...deck,
    cardCount: bundledCards.filter(card => card.deckId === deck.id).length,
  }));
  const custom = safe.decks.map(deck => ({
    ...deck,
    cardCount: safe.cards.filter(card => card.deckId === deck.id).length,
  }));
  return [...bundled, ...custom];
}

export function getDeckCards(state, deckId) {
  const safe = normalizeAnkiState(state);
  if (deckId === 'tano-core' || deckId === 'eps-starter') {
    return bundledCards.filter(card => card.deckId === deckId);
  }
  return safe.cards.filter(card => card.deckId === deckId);
}

export function getCardById(state, cardId) {
  return bundledCards.find(card => card.id === cardId) || normalizeAnkiState(state).cards.find(card => card.id === cardId);
}

export function makeId(prefix = 'custom') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function rateCard(previous, rating, now = Date.now()) {
  const old = previous && typeof previous === 'object' ? previous : {};
  const ease = number(old.ease, 2.5, 1.3, 3);
  const interval = number(old.interval, 0, 0, 36500);
  const reps = number(old.reps, 0, 0, 100000);
  const lapses = number(old.lapses, 0, 0, 100000);
  const safeRating = Math.max(0, Math.min(3, Number(rating) || 0));
  let nextEase = ease;
  let nextInterval = interval;
  let nextReps = reps + 1;
  let nextLapses = lapses;
  let delay = DAY_MS;

  if (safeRating === 0) {
    nextEase = Math.max(1.3, ease - 0.2);
    nextInterval = 0;
    nextReps = 0;
    nextLapses += 1;
    delay = 10 * 60 * 1000;
  } else if (safeRating === 1) {
    nextEase = Math.max(1.3, ease - 0.15);
    nextInterval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
  } else if (safeRating === 2) {
    nextInterval = reps === 0 ? 1 : reps === 1 ? 3 : Math.max(2, Math.round(interval * ease));
  } else {
    nextEase = Math.min(3, ease + 0.15);
    nextInterval = reps === 0 ? 4 : reps === 1 ? 6 : Math.max(3, Math.round(interval * (ease + 0.15)));
  }
  nextInterval = Math.min(36500, nextInterval);
  return {
    due: safeRating === 0 ? now + delay : now + nextInterval * DAY_MS,
    ease: Number(nextEase.toFixed(2)),
    interval: nextInterval,
    reps: nextReps,
    lapses: nextLapses,
    lastReview: now,
  };
}

// Review a card and, on its first review, record it against today's new-card allowance.
export function reviewCard(state, cardId, rating, now = Date.now()) {
  const safe = normalizeAnkiState(state);
  const card = getCardById(safe, cardId);
  if (!card) return safe;
  const previous = safe.reviews[cardId];
  const reviews = { ...safe.reviews, [cardId]: rateCard(previous, rating, now) };
  const newCardLog = { ...safe.newCardLog };
  if (!previous?.lastReview) {
    newCardLog[cardId] = { deckId: card.deckId, date: ankiDateKey(now) };
  }
  return normalizeAnkiState({ ...safe, reviews, newCardLog });
}

export function getAnkiQueue(state, deckId, now = Date.now()) {
  const safe = normalizeAnkiState(state);
  const cards = getDeckCards(safe, deckId);
  const due = [];
  const fresh = [];
  for (const card of cards) {
    const review = safe.reviews[card.id];
    if (!review || !review.lastReview) fresh.push(card);
    else if (review.due <= now) due.push({ card, review });
  }
  due.sort((a, b) => a.review.due - b.review.due);

  const today = ankiDateKey(now);
  const cardIds = new Set(cards.map(card => card.id));
  const introducedToday = new Set();
  // Explicit log entries are authoritative for new reviews made by this version.
  for (const [cardId, entry] of Object.entries(safe.newCardLog)) {
    if (cardIds.has(cardId) && entry.deckId === deckId && entry.date === today) introducedToday.add(cardId);
  }
  // Conservative migration for backups made before newCardLog was added: a card
  // reviewed today without a log entry may have been introduced today.
  for (const card of cards) {
    const review = safe.reviews[card.id];
    if (review?.lastReview && !safe.newCardLog[card.id] && ankiDateKey(review.lastReview) === today) {
      introducedToday.add(card.id);
    }
  }
  const newLimit = Math.max(1, Number(safe.settings?.newPerDay) || 20);
  const remainingNew = Math.max(0, newLimit - introducedToday.size);
  return [...due.map(item => item.card), ...fresh.slice(0, remainingNew)];
}

export function getAnkiStats(state, deckId, now = Date.now()) {
  const safe = normalizeAnkiState(state);
  const cards = getDeckCards(safe, deckId);
  let due = 0;
  let fresh = 0;
  let reviewed = 0;
  for (const card of cards) {
    const review = safe.reviews[card.id];
    if (!review || !review.lastReview) fresh += 1;
    else {
      reviewed += 1;
      if (review.due <= now) due += 1;
    }
  }
  return { total: cards.length, due, fresh, reviewed };
}

// Merge a JSON backup without leaving reviews attached to old card IDs.
// Existing decks with the same title are reused; all imported cards get fresh IDs.
export function mergeAnkiBackup(currentRaw, backupRaw) {
  const next = normalizeAnkiState(currentRaw);
  const incoming = normalizeAnkiState(backupRaw);
  if (!incoming.decks.length && !incoming.cards.length && !Object.keys(incoming.reviews).length) {
    throw new Error('Backup mein koi valid Anki deck, card ya review nahi mila.');
  }

  const deckIdMap = new Map();
  const decksByTitle = new Map(next.decks.map(deck => [deck.title.toLowerCase(), deck]));
  for (const deck of incoming.decks) {
    const titleKey = deck.title.toLowerCase();
    let target = decksByTitle.get(titleKey);
    if (!target) {
      if (next.decks.length >= 30) throw new Error('Custom deck limit 30 hai. Pehle kuch decks delete karein.');
      target = { ...deck, id: makeId('deck') };
      next.decks.push(target);
      decksByTitle.set(titleKey, target);
    }
    deckIdMap.set(deck.id, target.id);
  }

  const cardIdMap = new Map();
  for (const card of incoming.cards) {
    const deckId = deckIdMap.get(card.deckId);
    if (!deckId) continue;
    if (next.cards.length >= 10000) throw new Error('Custom card limit 10,000 hai. Pehle kuch cards delete karein.');
    const id = makeId('card');
    cardIdMap.set(card.id, id);
    next.cards.push({ ...card, id, deckId });
  }

  const remapCardId = id => cardIdMap.get(id) || (bundledCardIds.has(id) ? id : null);
  for (const [oldId, review] of Object.entries(incoming.reviews)) {
    const id = remapCardId(oldId);
    if (id) next.reviews[id] = review;
  }
  for (const [oldId, entry] of Object.entries(incoming.newCardLog)) {
    const id = remapCardId(oldId);
    if (!id) continue;
    next.newCardLog[id] = { ...entry, deckId: deckIdMap.get(entry.deckId) || entry.deckId };
  }
  return normalizeAnkiState(next);
}

export function formatDue(timestamp) {
  if (!timestamp) return 'New';
  const diff = timestamp - Date.now();
  if (diff <= 0) return 'Due now';
  if (diff < 60 * 60 * 1000) return `In ${Math.max(1, Math.round(diff / 60000))} min`;
  if (diff < DAY_MS) return `In ${Math.round(diff / 3600000)} h`;
  return `In ${Math.round(diff / DAY_MS)} days`;
}

