import React, { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import {
  lessons,
  roadmap,
  vocabulary,
  practiceQuestions,
  resources,
  dailyPlan,
  interviewPhrases,
  aiModels,
  oerModules,
} from './data.js';
import AuthView from './AuthView.jsx';
import {
  auth,
  awaitPendingRegistration,
  db,
  ensureUserDocuments,
  handleFirestoreError,
  logoutUser,
  OperationType,
  persistenceReady,
  progressFingerprint,
  progressToUi,
  sanitizeSettings,
  sanitizeTheme,
  saveUserProfile,
  saveUserProgress,
} from './firebase.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home', path: 'dashboard' },
  { id: 'lessons', label: 'Lessons', icon: 'book', path: 'lessons' },
  { id: 'daily', label: '56-day plan', icon: 'calendar', path: 'daily' },
  { id: 'practice', label: 'Practice', icon: 'target', path: 'practice' },
  { id: 'interview', label: 'Interview', icon: 'hardhat', path: 'interview' },
  { id: 'tutor', label: 'AI Tutor', icon: 'sparkles', path: 'tutor' },
  { id: 'roadmap', label: '8-week map', icon: 'calendar', path: 'roadmap' },
  { id: 'resources', label: 'Resources', icon: 'library', path: 'resources' },
];

const THEMES = [
  { id: 'light', label: 'Light', icon: 'sun' },
  { id: 'night', label: 'Night', icon: 'moon' },
  { id: 'oled', label: 'OLED', icon: 'contrast' },
];

const DEFAULT_PROGRESS = {
  completed: [],
  minutes: 0,
  streak: 1,
  lastStudy: null,
  weekChecks: {},
  dayChecks: {},
  quizBest: 0,
  knownCards: [],
};

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readStored(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? { ...fallback, ...JSON.parse(value) } : fallback;
  } catch {
    return fallback;
  }
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => readStored(key, fallback));
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The app still works when storage is unavailable.
    }
  }, [key, value]);
  return [value, setValue];
}

function currentRoute() {
  return window.location.hash.replace(/^#\/?/, '') || 'dashboard';
}

function Icon({ name, size = 20, className = '' }) {
  const paths = {
    home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M9.5 20v-5h5v5"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h6"/></>,
    target: <><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/></>,
    calendar: <><rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M7 3v4M17 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></>,
    library: <><path d="M4 19.5V6a2 2 0 0 1 2-2h3v17H6a2 2 0 0 0-2 1.5zM9 4h3v17H9zM14 5l4-1 3 15-4 1z"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.6-1H3v-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3h4v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.15.38.37.72.7 1 .3.26.7.4 1.1.4h.09v4H21a1.7 1.7 0 0 0-1.6 1z"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
    moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"/>,
    contrast: <><circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 7a5 5 0 0 1 0 10"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    back: <><path d="M19 12H5M11 18l-6-6 6-6"/></>,
    play: <path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>,
    volume: <><path d="M11 5 6.5 9H3v6h3.5l4.5 4z"/><path d="M15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    flame: <path d="M12 22c4 0 7-3 7-7 0-3-1.5-5.5-4-8 .2 2-1 3.5-2 4 .2-4-2-7-5-9 .5 4-3 6-3 10 0 5 3 10 7 10z"/>,
    check: <path d="m5 12 4.5 4.5L19 7"/>,
    chevron: <path d="m9 5 7 7-7 7"/>,
    down: <path d="m6 9 6 6 6-6"/>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    external: <><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></>,
    x: <path d="m6 6 12 12M18 6 6 18"/>,
    rotate: <><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 20h16"/></>,
    headphones: <><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2zM20 14h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2z"/></>,
    sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></>,
    shield: <><path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    hardhat: <><path d="M4 15a8 8 0 0 1 16 0M3 15h18v4H3zM9 7V4h6v3"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></>,
    chat: <><path d="M21 12a8 8 0 0 1-8 8H5l-3 2 1-5a9 9 0 1 1 18-5z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  };
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.sparkles}</svg>;
}

function Brand({ compact = false }) {
  return <div className={`brand ${compact ? 'brand-compact' : ''}`}>
    <span className="brand-mark"><span>한</span><i /></span>
    {!compact && <span className="brand-copy"><strong>Korean EPS</strong><small>Academy</small></span>}
  </div>;
}

function ProgressRing({ value = 0, size = 116, label = 'progress' }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.max(0, Math.min(100, value)) / 100);
  return <div className="progress-ring" style={{ width: size, height: size }}>
    <svg viewBox="0 0 110 110" aria-hidden="true">
      <circle className="ring-track" cx="55" cy="55" r={radius} />
      <circle className="ring-value" cx="55" cy="55" r={radius} strokeDasharray={circumference} strokeDashoffset={offset} />
    </svg>
    <span><strong>{Math.round(value)}%</strong><small>{label}</small></span>
  </div>;
}

function PageHeader({ eyebrow, title, description, action }) {
  return <div className="page-header">
    <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {action && <div className="page-header-action">{action}</div>}
  </div>;
}

function Sidebar({ view, navigate }) {
  return <aside className="sidebar">
    <Brand />
    <div className="sidebar-label">YOUR WORKSPACE</div>
    <nav className="side-nav" aria-label="Main navigation">
      {NAV_ITEMS.map(item => <button key={item.id} className={`side-nav-item ${view === item.id || (view === 'lesson' && item.id === 'lessons') ? 'active' : ''}`} onClick={() => navigate(item.path)} aria-current={view === item.id ? 'page' : undefined}>
        <Icon name={item.icon} /><span>{item.label}</span>{view === item.id && <i className="nav-active-dot" />}
      </button>)}
    </nav>
    <div className="sidebar-spacer" />
    <div className="sidebar-focus glass">
      <span className="focus-icon"><Icon name="hardhat" size={22} /></span>
      <strong>Civil / construction focus</strong>
      <p>Rebar, concrete, safety aur worksite Korean.</p>
      <button onClick={() => navigate('lesson/construction')}>Week 6 lesson <Icon name="arrow" size={15} /></button>
    </div>
    <button className="side-nav-item settings-link" onClick={() => navigate('settings')}><Icon name="settings" /><span>Settings</span></button>
    <div className="sidebar-foot">Made for consistent daily practice <span>✦</span></div>
  </aside>;
}

function Topbar({ view, theme, cycleTheme, navigate, progress, user, profile, onOpenAuth }) {
  const title = view === 'lesson' ? 'Lesson reader' : NAV_ITEMS.find(item => item.id === view)?.label || 'Settings';
  const displayName = profile?.username || user?.displayName || '';
  const initial = (displayName.trim().charAt(0) || 'A').toUpperCase();
  return <header className="topbar">
    <div className="topbar-title"><span className="mobile-brand"><Brand compact /></span><div><span className="topbar-kicker">KOREAN EPS ACADEMY</span><h2>{title}</h2></div></div>
    <div className="topbar-actions">
      <button className="streak-pill" onClick={() => navigate('roadmap')} title="Your study streak"><Icon name="flame" size={17} /><span>{progress.streak || 1} day streak</span></button>
      <button className="icon-btn theme-toggle" onClick={cycleTheme} aria-label={`Theme: ${theme}. Click to change`} title={`Theme: ${theme}`}><Icon name={THEMES.find(item => item.id === theme)?.icon || 'sun'} /></button>
      {user ? (
        <button className="icon-btn avatar-button" onClick={() => navigate('settings')} aria-label={`Account: ${displayName || 'Learner'}`} title={displayName || 'Account'}>{initial}</button>
      ) : (
        <button className="login-pill" onClick={onOpenAuth}>Login</button>
      )}
    </div>
  </header>;
}

function BottomNav({ view, navigate }) {
  return <nav className="bottom-nav" aria-label="Mobile navigation">
    {NAV_ITEMS.map(item => <button key={item.id} className={view === item.id || (view === 'lesson' && item.id === 'lessons') ? 'active' : ''} onClick={() => navigate(item.path)}><Icon name={item.icon} size={21} /><span>{{ '8-week map': 'Map', '56-day plan': '56 days', 'AI Tutor': 'AI Tutor', 'Interview': 'Interview' }[item.label] || item.label}</span></button>)}
  </nav>;
}

function LessonCard({ lesson, completed, onOpen, large = false }) {
  return <button className={`lesson-card ${large ? 'lesson-card-large' : ''}`} onClick={onOpen}>
    <span className="lesson-cover" style={{ '--lesson-color': lesson.color }}><span className="cover-korean">{lesson.cover}</span><span className="cover-week">WEEK {String(lesson.week).padStart(2, '0')}</span><span className="cover-line" /></span>
    <span className="lesson-card-body"><span className="lesson-meta"><span>{lesson.category}</span><span><Icon name="clock" size={14} /> {lesson.duration} min</span></span><strong>{lesson.title}</strong><span className="lesson-summary">{lesson.summary}</span><span className="lesson-card-footer"><span className={`status-badge ${completed ? 'done' : ''}`}>{completed ? <><Icon name="check" size={13} /> Completed</> : lesson.level}</span><span className="round-arrow"><Icon name="arrow" size={17} /></span></span></span>
  </button>;
}

function Dashboard({ progress, settings, navigate, openWord }) {
  const completed = progress.completed || [];
  const nextLesson = lessons.find(lesson => !completed.includes(lesson.id)) || lessons[0];
  const percent = Math.round((completed.length / lessons.length) * 100);
  const currentWeek = roadmap.find(week => week.week === nextLesson.week) || roadmap[0];
  const dailyWords = vocabulary.filter(word => ['Civil', 'Safety', 'Work'].includes(word.category)).slice(0, 5);
  return <div className="view dashboard-view">
    <section className="hero glass">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="status-dot" /> EPS-TOPIK · PAKISTAN</div>
        <h1>2 mahino mein<br /><span>Korean, test ke liye.</span></h1>
        <p>Zero se shuru karke Hangul, daily life aur construction Korean tak — ek clear, daily plan ke saath.</p>
        <div className="hero-actions"><button className="btn btn-primary" onClick={() => navigate(`lesson/${nextLesson.id}`)}>Aaj ka lesson shuru karein <Icon name="arrow" size={18} /></button><button className="btn btn-secondary" onClick={() => navigate('practice')}><Icon name="target" size={18} /> Mock practice</button></div>
        <div className="hero-meta"><span><Icon name="clock" size={16} /> {settings.dailyGoal} min / day</span><span><Icon name="hardhat" size={16} /> Civil focus</span><span><Icon name="sparkles" size={16} /> Beginner friendly</span></div>
      </div>
      <div className="hero-visual">
        <div className="hero-grid-pattern" />
        <svg className="hero-construction" viewBox="0 0 340 250" aria-hidden="true"><path d="M28 212h284M58 212V98l56-38 56 38v114M114 60v152M58 134h112M198 212V132h92v80M198 164h92M222 132v80M260 132v80" /><path d="M36 88h42M36 72h28M276 92h40M276 76h28" /></svg>
        <div className="hero-korean">안녕하세요</div>
        <div className="hero-roman">Annyeonghaseyo</div>
        <div className="hero-urdu">السلام علیکم</div>
        <div className="hero-ring"><ProgressRing value={percent} size={104} label="plan" /></div>
        <span className="visual-caption">SMALL DAILY STEPS · BIG RESULT</span>
      </div>
    </section>

    <section className="stats-grid" aria-label="Your progress">
      <div className="stat-card glass"><span className="stat-icon blue"><Icon name="flame" /></span><div><strong>{progress.streak || 1}</strong><span>day streak</span></div><small>Keep it going</small></div>
      <div className="stat-card glass"><span className="stat-icon green"><Icon name="clock" /></span><div><strong>{progress.minutes || 0}</strong><span>minutes</span></div><small>This plan</small></div>
      <div className="stat-card glass"><span className="stat-icon purple"><Icon name="book" /></span><div><strong>{completed.length}<em>/{lessons.length}</em></strong><span>lessons</span></div><small>{percent}% complete</small></div>
      <div className="stat-card glass"><span className="stat-icon orange"><Icon name="target" /></span><div><strong>{progress.quizBest || 0}<em>%</em></strong><span>best score</span></div><small>Practice smart</small></div>
    </section>

    <div className="dashboard-section-heading"><div><div className="eyebrow">CONTINUE WHERE YOU LEFT OFF</div><h2>Apka agla step</h2></div><button className="text-button" onClick={() => navigate('lessons')}>All lessons <Icon name="arrow" size={16} /></button></div>
    <LessonCard lesson={nextLesson} completed={completed.includes(nextLesson.id)} onOpen={() => navigate(`lesson/${nextLesson.id}`)} large />

    <div className="dashboard-lower-grid">
      <section className="glass today-plan">
        <div className="card-heading"><div><span className="eyebrow">TODAY · {settings.dailyGoal} MINUTES</span><h3>Ek simple daily rhythm</h3></div><span className="soft-icon"><Icon name="sparkles" /></span></div>
        <div className="timeline-list">
          <div className="timeline-item"><span className="timeline-time">05<span>min</span></span><div><strong>Hangul / vocabulary</strong><p>Letters ya flashcards — consistent raho.</p></div><Icon name="book" size={18} /></div>
          <div className="timeline-item"><span className="timeline-time">15<span>min</span></span><div><strong>Lesson + audio</strong><p>Korean suno, phir apni awaz mein bolo.</p></div><Icon name="headphones" size={18} /></div>
          <div className="timeline-item"><span className="timeline-time">15<span>min</span></span><div><strong>Mini practice</strong><p>Reading ya listening questions.</p></div><Icon name="target" size={18} /></div>
          <div className="timeline-item"><span className="timeline-time">10<span>min</span></span><div><strong>Review</strong><p>Jo galat hua, usse dobara dekho.</p></div><Icon name="rotate" size={18} /></div>
        </div>
        <button className="btn btn-full btn-soft" onClick={() => navigate(`lesson/${nextLesson.id}`)}>Is plan ko shuru karein <Icon name="arrow" size={17} /></button>
      </section>

      <section className="glass week-snapshot">
        <div className="card-heading"><div><span className="eyebrow">YOUR 8-WEEK MAP</span><h3>Week {currentWeek.week} · {currentWeek.title}</h3></div><button className="icon-btn small" onClick={() => navigate('roadmap')} aria-label="Open roadmap"><Icon name="arrow" size={17} /></button></div>
        <p className="muted-copy">{currentWeek.roman}</p>
        <div className="week-dots">{roadmap.map(week => <button key={week.week} className={`${week.week === currentWeek.week ? 'current' : ''} ${week.week < currentWeek.week ? 'past' : ''}`} onClick={() => navigate('roadmap')} aria-label={`Week ${week.week}`}><span>{week.week < currentWeek.week ? <Icon name="check" size={13} /> : week.week}</span><small>W{week.week}</small></button>)}</div>
        <div className="week-focus-card"><span className="focus-icon"><Icon name="hardhat" size={21} /></span><div><strong>{currentWeek.title}</strong><p>{currentWeek.tasks[0]} · {currentWeek.tasks[1]}</p></div></div>
        <button className="text-button full-width" onClick={() => navigate('roadmap')}>Poora roadmap dekhein <Icon name="arrow" size={16} /></button>
      </section>
    </div>

    <section className="vocab-strip-section"><div className="dashboard-section-heading"><div><div className="eyebrow">QUICK REVIEW</div><h2>Aaj ke construction words</h2></div><button className="text-button" onClick={() => navigate('practice')}>Flashcards <Icon name="arrow" size={16} /></button></div><div className="vocab-chips">{dailyWords.map(word => <button key={word.ko} className="vocab-chip glass" onClick={() => openWord(word)}><span className="chip-korean">{word.ko}</span><span>{word.roman}</span><small>{word.english}</small></button>)}</div></section>
  </div>;
}

function Lessons({ progress, navigate }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(lessons.map(lesson => lesson.category))];
  const visible = filter === 'All' ? lessons : lessons.filter(lesson => lesson.category === filter);
  return <div className="view"><PageHeader eyebrow="LEARNING PATH" title="Lessons" description="Hangul se EPS-TOPIK strategy tak — har lesson mein Korean, romanization, Urdu aur audio practice." action={<span className="header-count">{lessons.length} lessons</span>} />
    <div className="filter-row">{categories.map(category => <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="lesson-grid">{visible.map(lesson => <LessonCard key={lesson.id} lesson={lesson} completed={(progress.completed || []).includes(lesson.id)} onOpen={() => navigate(`lesson/${lesson.id}`)} />)}</div>
    <div className="info-banner"><Icon name="sparkles" /><div><strong>Beginner se shuru karein</strong><p>Agar Korean bilkul nahi aati, pehle Week 1 ka Hangul lesson complete karein. Har din sirf 30–45 minute kaafi hain.</p></div></div>
  </div>;
}

function ReaderBlock({ block, openWord, speak, showRomanization, showUrdu }) {
  if (block.type === 'text') return <section className="reader-block"><h2>{block.heading}</h2><p>{block.body}</p></section>;
  if (block.type === 'grammar') return <section className="grammar-block"><span className="grammar-label">GRAMMAR NOTE</span><h2>{block.heading}</h2><p>{block.body}</p></section>;
  if (block.type === 'words') return <section className="reader-block"><h2>{block.heading}</h2><div className="word-grid">{block.items.map(item => <button className="word-card" key={`${block.heading}-${item.ko}`} onClick={() => openWord(item)}><span className="word-korean">{item.ko}</span>{showRomanization && <span className="word-roman">{item.roman}</span>}{showUrdu && <span className="word-urdu">{item.urdu}</span>}<Icon name="plus" size={14} /></button>)}</div></section>;
  return <section className="dialogue-block"><div className="dialogue-top"><span className="dialogue-korean">{block.ko}</span><button className="icon-btn audio-button" onClick={() => speak(block.ko)} aria-label={`Listen to ${block.ko}`}><Icon name="volume" /></button></div>{showRomanization && <p className="dialogue-roman">{block.roman}</p>}{showUrdu && <p className="dialogue-urdu">{block.urdu}</p>}{block.note && <p className="dialogue-note">{block.note}</p>}</section>;
}

function LessonDetail({ id, progress, navigate, openWord, speak, settings, onToggleComplete }) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) return <div className="view"><PageHeader eyebrow="NOT FOUND" title="Lesson nahi mila" /><button className="btn btn-primary" onClick={() => navigate('lessons')}>Lessons par wapas jayein</button></div>;
  const completed = (progress.completed || []).includes(lesson.id);
  const index = lessons.findIndex(item => item.id === lesson.id);
  const next = lessons[index + 1];
  return <div className="view reader-view">
    <button className="back-link" onClick={() => navigate('lessons')}><Icon name="back" size={17} /> All lessons</button>
    <section className="reader-header glass"><div className="reader-cover" style={{ '--lesson-color': lesson.color }}><span>{lesson.cover}</span><small>WEEK {String(lesson.week).padStart(2, '0')}</small></div><div className="reader-header-copy"><div className="eyebrow">{lesson.category} · {lesson.level}</div><h1>{lesson.title}</h1><p>{lesson.summary}</p><div className="reader-header-meta"><span><Icon name="clock" size={16} /> {lesson.duration} min</span><span><Icon name="book" size={16} /> {lesson.blocks.length} sections</span><span className={completed ? 'completed-text' : ''}>{completed ? <><Icon name="check" size={16} /> Completed</> : 'In progress'}</span></div></div><button className="icon-btn reader-audio" onClick={() => speak(lesson.blocks.find(block => block.ko)?.ko || lesson.vocab[0])} aria-label="Listen to lesson"><Icon name="headphones" size={23} /></button></section>
    <div className="reader-layout"><article className="reader-paper glass">{lesson.blocks.map((block, i) => <ReaderBlock key={i} block={block} openWord={openWord} speak={speak} showRomanization={settings.showRomanization} showUrdu={settings.showUrdu} />)}</article>
      <aside className="reader-side"><div className="glass side-card"><span className="eyebrow">LESSON GOAL</span><h3>Is lesson ke baad</h3><p>{lesson.summary}</p><div className="goal-check"><Icon name="check" size={16} /> Korean + romanization</div><div className="goal-check"><Icon name="check" size={16} /> Urdu meaning</div><div className="goal-check"><Icon name="check" size={16} /> Audio practice</div></div><div className="glass side-card"><span className="eyebrow">WORD BANK</span><h3>Is lesson ke words</h3><div className="side-vocab">{lesson.vocab.map(word => { const item = vocabulary.find(v => v.ko === word) || { ko: word, roman: '', urdu: '' }; return <button key={word} onClick={() => openWord(item)}>{item.ko}<Icon name="plus" size={13} /></button>; })}</div></div></aside>
    </div>
    <div className="reader-actions"><button className={`btn ${completed ? 'btn-secondary' : 'btn-primary'}`} onClick={() => onToggleComplete(lesson)}><Icon name={completed ? 'rotate' : 'check'} size={18} />{completed ? 'Mark as incomplete' : 'Lesson complete karein'}</button>{next ? <button className="btn btn-secondary" onClick={() => navigate(`lesson/${next.id}`)}>Next: {next.title} <Icon name="arrow" size={17} /></button> : <button className="btn btn-secondary" onClick={() => navigate('practice')}>Ab practice karein <Icon name="target" size={17} /></button>}</div>
  </div>;
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function prepareQuestions(questions) {
  return questions.map((question, questionIndex) => {
    const count = question.options.length;
    const shift = questionIndex % count;
    return {
      ...question,
      options: question.options.map((_, optionIndex) => question.options[(optionIndex + shift) % count]),
      answer: (question.answer - shift + count) % count,
    };
  });
}

function QuizRunner({ session, onExit, onRestart, onFinish, speak }) {
  const { questions, type } = session;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(session.duration || (type === 'all' ? 3000 : type === 'reading' || type === 'listening' ? 1500 : 600));
  const [showHint, setShowHint] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const current = questions[index];
  const correctCount = answers.filter(answer => answer.correct).length;
  const finishRef = useRef(false);

  useEffect(() => {
    if (finished) return undefined;
    const timer = window.setInterval(() => setSeconds(value => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  useEffect(() => {
    if (seconds === 0 && !finished && !finishRef.current) {
      finishRef.current = true;
      setFinished(true);
      onFinish(answers.filter(answer => answer.correct).length, questions.length);
    }
  }, [seconds, finished, answers, onFinish, questions.length]);

  const checkAnswer = () => {
    if (selected === null || checked) return;
    const correct = selected === current.answer;
    setChecked(true);
    setAnswers(previous => [...previous, { id: current.id, selected, correct }]);
    setShowTranscript(true);
  };

  const nextQuestion = () => {
    if (index === questions.length - 1) {
      finishRef.current = true;
      setFinished(true);
      onFinish(correctCount, questions.length);
      return;
    }
    setIndex(index + 1);
    setSelected(null);
    setChecked(false);
    setShowHint(false);
    setShowTranscript(false);
  };

  if (finished) {
    const score = Math.round((correctCount / questions.length) * 100);
    return <div className="view quiz-finish"><div className="finish-card glass"><span className="finish-icon"><Icon name={score >= 70 ? 'sparkles' : 'target'} size={30} /></span><div className="eyebrow">PRACTICE COMPLETE</div><h1>{score >= 70 ? 'Shabash! Achha kaam.' : 'Achhi shuruat — review karein.'}</h1><p>{type === 'listening' ? 'Listening' : type === 'reading' ? 'Reading' : 'Full EPS mock'} set ka score</p><ProgressRing value={score} size={150} label="score" /><div className="finish-score"><strong>{correctCount}/{questions.length}</strong><span>correct answers</span></div><div className="finish-actions"><button className="btn btn-primary" onClick={onRestart}><Icon name="rotate" size={17} /> Dobara practice</button><button className="btn btn-secondary" onClick={onExit}>Practice menu</button></div><p className="finish-note">Yeh original learning questions hain, official EPS-TOPIK questions nahi. Options learning language mein hain; official CBT mein Korean options honge.</p></div></div>;
  }

  return <div className="view quiz-view"><div className="quiz-topbar"><button className="back-link" onClick={onExit}><Icon name="back" size={17} /> Exit</button><div><span className="eyebrow">{type === 'listening' ? 'LISTENING PRACTICE' : type === 'reading' ? 'READING PRACTICE' : 'FULL EPS MOCK'}</span><strong>Question {index + 1} of {questions.length}</strong></div><span className={`timer-pill ${seconds < 60 ? 'urgent' : ''}`}><Icon name="clock" size={16} /> {formatTime(seconds)}</span></div><div className="quiz-progress"><span style={{ width: `${((index + (checked ? 1 : 0)) / questions.length) * 100}%` }} /></div>
    <section className="question-card glass"><div className="question-meta"><span className="status-badge">{current.type === 'listening' ? '듣기 · Listening' : '읽기 · Reading'}</span><button className="text-button" onClick={() => setShowHint(!showHint)}>{showHint ? 'Hide hint' : 'Need a hint?'}</button></div>{showHint && <div className="hint-box"><Icon name="sparkles" size={17} /><span>Pehle Korean text ko dhyan se padho / suno. Numbers, time aur safety words par khas dhyan do.</span></div>}
      {current.type === 'listening' ? <div className="listening-card"><button className="listen-main" onClick={() => speak(current.text)}><span className="listen-icon"><Icon name="headphones" size={28} /></span><span><strong>Audio suniye</strong><small>Browser Korean pronunciation use karta hai</small></span><Icon name="play" size={20} /></button>{(showTranscript || checked) && <div className="transcript"><span>TRANSCRIPT</span><p className="korean-text">{current.text}</p><button className="text-button" onClick={() => speak(current.text)}><Icon name="volume" size={15} /> Dobara suno</button></div>}</div> : <div className="reading-passage"><span className="passage-label">READ THE SENTENCE</span><p className="korean-text">{current.text}</p></div>}
      <h2 className="question-prompt">{current.question}</h2><div className="options-list">{current.options.map((option, optionIndex) => { const isCorrect = optionIndex === current.answer; const isSelected = selected === optionIndex; const state = checked ? isCorrect ? 'correct' : isSelected ? 'wrong' : '' : isSelected ? 'selected' : ''; return <button key={option} className={`option-button ${state}`} disabled={checked} onClick={() => setSelected(optionIndex)}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span className="option-text">{option}</span>{checked && isCorrect && <Icon name="check" size={19} />}{checked && isSelected && !isCorrect && <Icon name="x" size={19} />}</button>; })}</div>
      {checked && <div className={`answer-feedback ${selected === current.answer ? 'success' : 'error'}`}><span>{selected === current.answer ? <Icon name="check" /> : <Icon name="x" />}</span><div><strong>{selected === current.answer ? 'Sahi jawab!' : 'Thoora sa review karein'}</strong><p>{current.explanation}</p></div></div>}
      <div className="question-actions">{!checked ? <button className="btn btn-primary" disabled={selected === null} onClick={checkAnswer}>Jawab check karein <Icon name="arrow" size={17} /></button> : <button className="btn btn-primary" onClick={nextQuestion}>{index === questions.length - 1 ? 'Score dekhein' : 'Agla question'} <Icon name="arrow" size={17} /></button>}<span className="muted-copy">Answer {index + 1} / {questions.length}</span></div>
    </section></div>;
}

function Flashcards({ progress, onKnown, notify }) {
  const [category, setCategory] = useState('All');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const categories = ['All', ...new Set(vocabulary.map(word => word.category))];
  const deck = category === 'All' ? vocabulary : vocabulary.filter(word => word.category === category);
  const card = deck[Math.min(index, deck.length - 1)] || vocabulary[0];
  const known = progress.knownCards || [];
  const move = direction => { setIndex((index + direction + deck.length) % deck.length); setFlipped(false); };
  const markKnown = value => { onKnown(card.ko, value); notify(value ? `${card.ko} known cards mein add hua` : `${card.ko} review deck mein rahega`); move(1); };
  const exportCsv = () => {
    const rows = [['Korean', 'Romanization', 'Urdu', 'English', 'Category'], ...deck.map(word => [word.ko, word.roman, word.urdu, word.english, word.category])];
    const csv = rows.map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'korean-eps-flashcards.csv'; link.click(); URL.revokeObjectURL(url);
    notify('Flashcards CSV download ho gayi');
  };
  return <div className="view"><PageHeader eyebrow="SPACED REVIEW" title="Flashcards" description="Korean word dekho, phir card flip karke Urdu aur English meaning yaad karo." action={<button className="btn btn-secondary" onClick={exportCsv}><Icon name="download" size={17} /> Export CSV</button>} />
    <div className="filter-row">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => { setCategory(item); setIndex(0); setFlipped(false); }}>{item}</button>)}</div>
    <div className="flashcard-layout"><div><button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)} aria-label="Flip flashcard"><span className="flashcard-top"><span className="status-badge">{card.category}</span><span>{flipped ? 'MEANING' : 'TAP TO FLIP'}</span></span><span className="flashcard-content">{!flipped ? <><strong className="flashcard-korean">{card.ko}</strong><span className="flashcard-roman">{card.roman}</span></> : <><strong className="flashcard-urdu">{card.urdu}</strong><span className="flashcard-english">{card.english}</span></>}</span><span className="flashcard-bottom"><Icon name="rotate" size={16} /> {flipped ? 'Word par wapas jayein' : 'Click karke meaning dekhein'}</span></button><div className="flashcard-controls"><button className="icon-btn" onClick={() => move(-1)} aria-label="Previous card"><Icon name="back" /></button><span>{Math.min(index + 1, deck.length)} / {deck.length}</span><button className="icon-btn" onClick={() => move(1)} aria-label="Next card"><Icon name="arrow" /></button></div></div>
      <aside className="glass flashcard-side"><span className="eyebrow">REVIEW STATUS</span><h3>{known.length} known words</h3><p>Known cards ko agle din dobara review karein. Sirf yaad rakhne ke bajaye bolne ki practice bhi zaroori hai.</p><div className="flashcard-actions"><button className="btn btn-secondary" onClick={() => markKnown(false)}><Icon name="rotate" size={17} /> Phir dekhein</button><button className="btn btn-primary" onClick={() => markKnown(true)}><Icon name="check" size={17} /> Yaad tha</button></div><div className="info-banner compact"><Icon name="headphones" /><div><strong>Audio bhi suno</strong><p>Word par click karke pronunciation practice karein.</p></div></div></aside>
    </div></div>;
}

function Practice({ progress, navigate, speak, onFinishQuiz, onKnown, notify }) {
  const [session, setSession] = useState(null);
  const [cardsOpen, setCardsOpen] = useState(false);
  const startQuiz = type => {
    const selectedQuestions = type === 'all' ? practiceQuestions : practiceQuestions.filter(question => question.type === type);
    const questions = prepareQuestions(selectedQuestions);
    const duration = type === 'all' ? 3000 : type === 'reading' || type === 'listening' ? 1500 : 600;
    setSession({ id: Date.now(), type, questions, duration });
  };
  const finishQuiz = (correct, total) => {
    const score = Math.round((correct / total) * 100);
    onFinishQuiz(score);
  };
  if (session) return <QuizRunner key={session.id} session={session} onExit={() => setSession(null)} onRestart={() => startQuiz(session.type)} onFinish={finishQuiz} speak={speak} />;
  if (cardsOpen) return <Flashcards progress={progress} onKnown={onKnown} notify={notify} />;
  return <div className="view"><PageHeader eyebrow="PRACTICE LAB" title="Practice banaiye aapki strength" description="20 reading + 20 listening original practice questions, timed full mock aur flashcards." action={<span className="header-count">{practiceQuestions.length} questions</span>} />
    <div className="practice-grid"><button className="practice-option glass" onClick={() => startQuiz('reading')}><span className="practice-option-icon blue"><Icon name="book" size={25} /></span><span className="eyebrow">READING</span><h3>Reading drills</h3><p>Signs, sentences aur short text par 20 original questions · 25 min.</p><span className="practice-option-footer">20 questions <Icon name="arrow" size={17} /></span></button><button className="practice-option glass" onClick={() => startQuiz('listening')}><span className="practice-option-icon purple"><Icon name="headphones" size={25} /></span><span className="eyebrow">LISTENING</span><h3>Listening drills</h3><p>Browser audio ke saath 20 short conversations · 25 min.</p><span className="practice-option-footer">20 questions <Icon name="arrow" size={17} /></span></button><button className="practice-option featured glass" onClick={() => startQuiz('all')}><span className="practice-option-icon orange"><Icon name="target" size={25} /></span><span className="eyebrow">FULL EPS MOCK</span><h3>40-question mock</h3><p>20 reading + 20 listening ka timed mix. Official format ke mutabiq 50 minutes.</p><span className="practice-option-footer">50 min timer <Icon name="arrow" size={17} /></span></button><button className="practice-option glass" onClick={() => setCardsOpen(true)}><span className="practice-option-icon green"><Icon name="layers" size={25} /></span><span className="eyebrow">FLASHCARDS</span><h3>Word review</h3><p>{vocabulary.length} daily, work, safety aur civil words.</p><span className="practice-option-footer">Open deck <Icon name="arrow" size={17} /></span></button></div>
    <div className="practice-bottom-grid"><section className="glass score-card"><div className="card-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h3>Best full mock score</h3></div><ProgressRing value={progress.quizBest || 0} size={82} label="best" /></div><p>Har attempt ke baad score save hota hai. Galat questions ka explanation dobara padhein.</p><button className="text-button" onClick={() => startQuiz('all')}>Mock test shuru karein <Icon name="arrow" size={16} /></button></section><section className="glass official-note"><span className="focus-icon"><Icon name="shield" size={22} /></span><div><span className="eyebrow">IMPORTANT</span><h3>Official practice bhi zaroori</h3><p>Is website ke questions original learning practice hain; options Roman Urdu/English mein hain. Real exam format ke liye HRD Korea ke official open tests use karein.</p><button className="text-button" onClick={() => navigate('resources')}>Official resources <Icon name="external" size={15} /></button></div></section></div>
  </div>;
}

function Roadmap({ progress, navigate, onToggleWeek }) {
  const completedWeeks = Object.values(progress.weekChecks || {}).filter(Boolean).length;
  const nextLesson = lessons.find(lesson => !(progress.completed || []).includes(lesson.id)) || lessons[0];
  return <div className="view"><PageHeader eyebrow="8-WEEK ACCELERATOR" title="Apka 2-month road map" description="Har week ek clear goal. Roz 30–60 minute, consistent practice ke saath apni progress track karein." action={<div className="roadmap-progress"><ProgressRing value={Math.round((completedWeeks / 8) * 100)} size={82} label="weeks" /></div>} />
    <div className="roadmap-banner glass"><span className="focus-icon"><Icon name="calendar" size={23} /></span><div><strong>Abhi aap Week {nextLesson.week} par hain</strong><p>{roadmap[nextLesson.week - 1].roman} · {nextLesson.title}</p></div><button className="btn btn-primary" onClick={() => navigate(`lesson/${nextLesson.id}`)}>Continue <Icon name="arrow" size={16} /></button></div>
    <div className="roadmap-list">{roadmap.map(week => { const lesson = lessons.find(item => item.week === week.week); const checks = progress.weekChecks || {}; const weekDone = checks[`week-${week.week}`] || week.tasks.every((_, index) => checks[`${week.week}-${index}`]); const isCurrent = week.week === nextLesson.week; return <section key={week.week} className={`roadmap-week glass ${isCurrent ? 'current' : ''} ${weekDone ? 'done' : ''}`}><div className="week-number"><span>{weekDone ? <Icon name="check" size={22} /> : String(week.week).padStart(2, '0')}</span><small>WEEK</small></div><div className="week-content"><div className="week-title-row"><div><span className="eyebrow">{isCurrent ? 'CURRENT WEEK' : `WEEK ${week.week}`}</span><h3>{week.title}</h3><p>{week.roman}</p></div>{lesson && <button className="text-button" onClick={() => navigate(`lesson/${lesson.id}`)}>Lesson <Icon name="arrow" size={15} /></button>}</div><div className="task-list">{week.tasks.map((task, index) => { const key = `${week.week}-${index}`; const checked = Boolean(checks[key]); return <button key={task} className={`task-row ${checked ? 'checked' : ''}`} onClick={() => onToggleWeek(key)} aria-pressed={checked}><span className="task-checkbox">{checked && <Icon name="check" size={14} />}</span><span>{task}</span></button>; })}</div><button className={`week-complete-button ${weekDone ? 'done' : ''}`} onClick={() => onToggleWeek(`week-${week.week}`)}><Icon name={weekDone ? 'rotate' : 'check'} size={15} />{weekDone ? 'Week mark as pending' : 'Mark week complete'}</button></div></section>; })}</div>
    <div className="info-banner"><Icon name="sparkles" /><div><strong>Consistency beats intensity</strong><p>Roz thoda practice karein. Agar ek din miss ho jaye to agle din se wapas shuru karein — streak todna mat.</p></div></div>
  </div>;
}

function Resources() {
  const [query, setQuery] = useState('');
  const visible = resources.filter(resource => `${resource.title} ${resource.description} ${resource.tag}`.toLowerCase().includes(query.toLowerCase()));
  const visibleModules = oerModules.filter(module => `${module.title} ${module.source} ${module.note}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="view"><PageHeader eyebrow="CURATED RESOURCES" title="Official + open learning library" description="Duniya bhar ke free resources, official Korean material aur Pakistan ke official EPS links — ek jagah." action={<label className="search-box"><Icon name="search" size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search resources…" aria-label="Search resources" /></label>} />
    <div className="resource-notice glass"><Icon name="shield" size={23} /><div><strong>Official material pehle, shortcuts nahi</strong><p>HRD Korea ka official textbook page KOGL Type 3 (attribution + no derivatives) batata hai; is website ne uska content adapt nahi kiya, sirf official links diye hain. Iowa OER ke liye CC BY-NC 4.0 attribution/noncommercial terms rakhe hain. YSK aur doosre resources ke item-level licenses check karein. Practice questions original hain.</p></div></div>
    <div className="resource-grid">{visible.map(resource => <a className="resource-card glass" key={resource.url} href={resource.url} target="_blank" rel="noreferrer"><div className="resource-card-top"><span className={`resource-icon ${resource.kind.toLowerCase()}`}><Icon name={resource.kind === 'Audio' ? 'headphones' : resource.kind === 'Tool' ? 'layers' : resource.kind === 'Official' ? 'shield' : 'book'} size={22} /></span><span className="resource-kind">{resource.kind}</span><Icon name="external" size={17} /></div><h3>{resource.title}</h3><p>{resource.description}</p><span className="resource-tag">{resource.tag}</span></a>)}</div>
    <section className="study-library"><div className="dashboard-section-heading"><div><div className="eyebrow">RESOURCE-BASED STUDY MATERIAL</div><h2>Original notes, real sources</h2><p>Har module ke saath source, license aur practice prompts — sirf link library nahi.</p></div><span className="header-count">{visibleModules.length} modules</span></div><div className="module-grid">{visibleModules.map(module => <details className="module-card glass" key={module.id}><summary><span><strong>{module.title}</strong><small>{module.license}</small></span><Icon name="down" size={18} /></summary><div className="module-body"><p className="module-source">{module.source}</p><p>{module.note}</p>{module.items.map(item => <div className="module-item" key={item.heading}><h4>{item.heading}</h4><p>{item.body}</p>{item.ko && <div className="module-example"><strong>{item.ko}</strong>{item.roman && <span>{item.roman}</span>}{item.urdu && <span>{item.urdu}</span>}</div>}</div>)}<a className="text-button" href={module.url} target="_blank" rel="noreferrer">Open official source <Icon name="external" size={15} /></a></div></details>)}</div></section>
    {visible.length === 0 && visibleModules.length === 0 && <div className="empty-state glass"><Icon name="search" size={28} /><h3>Kuch nahi mila</h3><p>Doosra search term try karein.</p></div>}
    <div className="pakistan-callout glass"><div><span className="eyebrow">PAKISTAN · OFFICIAL ROUTE</span><h3>Test dates aur registration ke liye OEC check karein</h3><p>OEC Pakistan ke official EPS recruitment channel ke taur par kaam karta hai. Agent ya guaranteed job ke daavon se bachin.</p></div><a className="btn btn-primary" href="https://jobs.oec.gov.pk/" target="_blank" rel="noreferrer">OEC portal kholin <Icon name="external" size={17} /></a></div>
  </div>;
}

function DailyPlan({ progress, navigate, onToggleDay, speak, settings }) {
  const [week, setWeek] = useState(1);
  const checks = progress.dayChecks || {};
  const doneCount = Object.values(checks).filter(Boolean).length;
  const nextDay = dailyPlan.find(day => !checks[day.day]) || dailyPlan[0];
  const weekDays = dailyPlan.filter(day => day.week === week);
  const weekLesson = lessons.find(lesson => lesson.week === week);
  return <div className="view"><PageHeader eyebrow="56-DAY STUDY CALENDAR" title="Roz ka ek chhota step" description="8 weeks × 7 days. Har din Korean phrase, audio aur ek practical task — consistency par focus." action={<div className="roadmap-progress"><ProgressRing value={Math.round((doneCount / 56) * 100)} size={82} label="days" /></div>} />
    <div className="roadmap-banner glass"><span className="focus-icon"><Icon name="calendar" size={23} /></span><div><strong>{doneCount === 56 ? 'Poora 56-day plan complete!' : `Agla step: Day ${nextDay.day} · ${nextDay.title}`}</strong><p>{nextDay.ko} · {nextDay.urdu}</p></div><button className="btn btn-primary" onClick={() => nextDay && navigate(`lesson/${lessons.find(lesson => lesson.week === nextDay.week)?.id || 'hangul'}`)}>Day {nextDay.day} lesson <Icon name="arrow" size={16} /></button></div>
    <div className="filter-row week-filter">{roadmap.map(item => <button key={item.week} className={week === item.week ? 'active' : ''} onClick={() => setWeek(item.week)}>Week {item.week}</button>)}</div>
    <div className="daily-plan-heading"><div><span className="eyebrow">WEEK {week}</span><h2>{roadmap[week - 1].title}</h2><p>{roadmap[week - 1].roman}</p></div>{weekLesson && <button className="btn btn-secondary" onClick={() => navigate(`lesson/${weekLesson.id}`)}>Week lesson <Icon name="arrow" size={16} /></button>}</div>
    <div className="daily-grid">{weekDays.map(day => { const checked = Boolean(checks[day.day]); return <article key={day.day} className={`daily-card glass ${checked ? 'done' : ''}`}>
      <div className="daily-card-top"><span className="day-number">DAY {String(day.day).padStart(2, '0')}</span><button className={`day-check ${checked ? 'checked' : ''}`} onClick={() => onToggleDay(day.day)} aria-pressed={checked} aria-label={`Mark day ${day.day} ${checked ? 'pending' : 'complete'}`}>{checked ? <Icon name="check" size={16} /> : <span />}</button></div>
      <h3>{day.title}</h3><div className="daily-korean">{day.ko}</div>{settings.showRomanization && <p className="daily-roman">{day.roman}</p>}{settings.showUrdu && <p className="daily-urdu">{day.urdu}</p>}<p className="daily-task">{day.task}</p>
      <div className="daily-actions"><button className="text-button" onClick={() => speak(day.ko)}><Icon name="volume" size={15} /> Suno</button><button className="text-button" onClick={() => onToggleDay(day.day)}>{checked ? 'Pending karein' : 'Complete karein'}</button></div>
    </article>; })}</div>
    <div className="info-banner"><Icon name="sparkles" /><div><strong>Ye target hai, guarantee nahi</strong><p>2 mahine mein EPS-TOPIK ki achhi taiyari possible hai, lekin 89/100, selection ya visa ka promise nahi diya ja sakta. Official rules aur practice par dhyan dein.</p></div></div>
  </div>;
}

function Interview({ speak, notify }) {
  const [index, setIndex] = useState(0);
  const [challenge, setChallenge] = useState(null);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const audioUrlRef = useRef('');
  const phrase = interviewPhrases[index];
  const move = direction => { setIndex((index + direction + interviewPhrases.length) % interviewPhrases.length); };
  const makeChallenge = () => {
    const correct = interviewPhrases[Math.floor(Math.random() * interviewPhrases.length)];
    const others = interviewPhrases.filter(item => item.ko !== correct.ko).sort(() => Math.random() - 0.5).slice(0, 3);
    setChallenge({ correct, options: [correct, ...others].sort(() => Math.random() - 0.5) });
    setSelected(null); setChecked(false);
  };
  const checkChallenge = () => {
    if (selected === null || checked || !challenge) return;
    setChecked(true); setAttempts(value => value + 1);
    if (selected === challenge.correct.ko) setScore(value => value + 1);
  };
  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { notify('Is browser mein recording support nahi hai'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = event => { if (event.data.size) chunksRef.current.push(event.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        const nextUrl = URL.createObjectURL(blob);
        audioUrlRef.current = nextUrl;
        setAudioUrl(nextUrl);
        stream.getTracks().forEach(track => track.stop());
      };
      recorder.start(); setRecording(true); setAudioUrl('');
    } catch { notify('Microphone access nahi mila. Browser settings check karein.'); }
  };
  const stopRecording = () => { if (recorderRef.current?.state === 'recording') recorderRef.current.stop(); setRecording(false); };
  useEffect(() => () => {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
    streamRef.current?.getTracks().forEach(track => track.stop());
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
  }, []);
  return <div className="view"><PageHeader eyebrow="SECOND-ROUND PREPARATION" title="Interview aur skills practice" description="Self-introduction, attitude, tools aur safety — official second-round areas ke mutabiq practice." action={<span className="header-count">{interviewPhrases.length} phrases</span>} />
    <div className="interview-grid"><section className="glass interview-phrase-card"><div className="card-heading"><div><span className="eyebrow">PHRASE {index + 1} / {interviewPhrases.length}</span><h3>Apni awaz mein bolo</h3></div><button className="icon-btn" onClick={() => speak(phrase.ko)} aria-label="Listen to interview phrase"><Icon name="volume" /></button></div><div className="interview-korean">{phrase.ko}</div><p className="dialogue-roman">{phrase.roman}</p><p className="dialogue-urdu">{phrase.urdu}</p><p className="dialogue-note">{phrase.english} · {phrase.note}</p><div className="flashcard-controls"><button className="icon-btn" onClick={() => move(-1)} aria-label="Previous phrase"><Icon name="back" /></button><span>{index + 1} / {interviewPhrases.length}</span><button className="icon-btn" onClick={() => move(1)} aria-label="Next phrase"><Icon name="arrow" /></button></div></section>
      <section className="glass voice-card"><span className="eyebrow">VOICE PRACTICE</span><h3>Aapka self-introduction</h3><p>Apna naam aur background badal kar phrase bolo, phir apni awaz suno.</p><div className="voice-actions"><button className={`btn ${recording ? 'btn-danger' : 'btn-primary'}`} onClick={recording ? stopRecording : startRecording}><Icon name={recording ? 'x' : 'play'} size={17} />{recording ? 'Stop recording' : 'Record my voice'}</button>{audioUrl && <audio controls src={audioUrl} aria-label="Your recorded introduction" />}</div><p className="settings-note">Recording browser mein hi rehti hai; isay kisi server par upload nahi kiya jata.</p></section></div>
    <section className="glass interview-quiz"><div className="card-heading"><div><span className="eyebrow">INTERVIEW DRILL</span><h3>Kya kahenge?</h3></div>{challenge && <span className="status-badge">{score}/{attempts} correct</span>}</div>{!challenge ? <div className="empty-state"><Icon name="chat" size={28} /><h3>Ek chhota challenge</h3><p>Urdu prompt padho aur sahi Korean phrase chuno.</p><button className="btn btn-primary" onClick={makeChallenge}>Challenge shuru karein <Icon name="arrow" size={17} /></button></div> : <><p className="quiz-prompt">{challenge.correct.urdu}</p><div className="options-list">{challenge.options.map((option, optionIndex) => { const isCorrect = option.ko === challenge.correct.ko; const isSelected = selected === option.ko; const state = checked ? isCorrect ? 'correct' : isSelected ? 'wrong' : '' : isSelected ? 'selected' : ''; return <button key={option.ko} className={`option-button ${state}`} disabled={checked} onClick={() => setSelected(option.ko)}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span className="option-text">{option.ko}<small>{option.english}</small></span>{checked && isCorrect && <Icon name="check" size={19} />}</button>; })}</div>{checked && <div className={`answer-feedback ${selected === challenge.correct.ko ? 'success' : 'error'}`}><div><strong>{selected === challenge.correct.ko ? 'Sahi jawab!' : 'Dobara suno aur practice karo'}</strong><p>{challenge.correct.ko} — {challenge.correct.english}</p></div></div>}<div className="question-actions">{!checked ? <button className="btn btn-primary" disabled={selected === null} onClick={checkChallenge}>Jawab check karein</button> : <button className="btn btn-primary" onClick={makeChallenge}>Agla challenge <Icon name="arrow" size={17} /></button>}</div></>}</section>
    <div className="info-banner"><Icon name="shield" /><div><strong>Official interview bhi verify karein</strong><p>HRD Korea ke mutabiq second round mein physical fitness, interview aur basic skills ho sakte hain. Selection aur visa alag process hain; is page se koi outcome guarantee nahi hota.</p></div></div>
  </div>;
}

function AITutor({ notify, userInitial = 'L' }) {
  const [model, setModel] = useState(aiModels[0].id);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Assalam-o-alaikum! Main aapka Korean tutor hoon. Hangul, grammar, construction words ya interview — kya practice karein? Roman Urdu mein bhi pooch sakte hain.' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);
  const send = async (text = input) => {
    const clean = text.trim();
    if (!clean || loading) return;
    const nextMessages = [...messages, { role: 'user', content: clean }];
    setMessages(nextMessages); setInput(''); setLoading(true);
    try {
      const response = await fetch('/api/ai/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model, messages: nextMessages }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Tutor abhi available nahi hai');
      setMessages([...nextMessages, { role: 'assistant', content: data.reply, model: data.model }]);
      if (data.fallback) notify(`Default model unavailable tha; ${data.model} use kiya gaya`);
    } catch (error) {
      setMessages([...nextMessages, { role: 'assistant', content: `Maaf kijiye, abhi tutor connect nahi ho paya. ${error.message} Settings → Secrets mein A2AGENT_API_KEY check karein.` }]);
    } finally { setLoading(false); }
  };
  const quickPrompts = ['Hangul samjhaiye', 'Rebar ke 5 words dijiye', 'Mock interview shuru karein', 'Urdu mein grammar samjhaiye'];
  return <div className="view tutor-view"><PageHeader eyebrow="SERVER-SIDE AI TUTOR" title="Aapka Korean study partner" description="Roman Urdu, English ya simple Korean mein poochhein. AI key server par secure rahti hai." action={<span className="header-count"><Icon name="lock" size={14} /> Secret protected</span>} />
    <div className="tutor-layout"><section className="glass tutor-chat"><div className="tutor-chat-top"><div><span className="status-dot" /><strong>Korean EPS Tutor</strong><small>{model}</small></div><button className="text-button" onClick={() => setMessages([{ role: 'assistant', content: 'Naya chat shuru. Hangul, grammar, construction words ya interview — kya practice karein?' }])}><Icon name="rotate" size={15} /> Naya chat</button></div><div className="chat-messages" aria-live="polite">{messages.map((message, messageIndex) => <div key={messageIndex} className={`chat-message ${message.role}`}><span className="chat-avatar">{message.role === 'assistant' ? '한' : userInitial}</span><div><p>{message.content}</p>{message.model && <small>{message.model}</small>}</div></div>)}{loading && <div className="chat-message assistant"><span className="chat-avatar">한</span><div className="typing">Tutor soch raha hai…</div></div>}<div ref={chatEndRef} /></div><div className="quick-prompts">{quickPrompts.map(prompt => <button key={prompt} onClick={() => send(prompt)} disabled={loading}>{prompt}</button>)}</div><form className="chat-composer" onSubmit={event => { event.preventDefault(); send(); }}><textarea value={input} onChange={event => setInput(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send(); } }} placeholder="Apna sawal likhein…" rows={2} aria-label="Message AI tutor" /><button className="btn btn-primary" type="submit" disabled={!input.trim() || loading}><Icon name="send" size={18} /> Bhejiye</button></form></section>
      <aside className="tutor-side"><section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">MODEL</span><h3>Tutor configuration</h3></div><Icon name="settings" /></div><label className="model-label" htmlFor="tutor-model">AI model</label><select id="tutor-model" value={model} onChange={event => setModel(event.target.value)}>{aiModels.map(item => <option key={item.id} value={item.id}>{item.label} — {item.id}</option>)}</select><p className="settings-note">Default: <strong>MiniMax-M3.1-Flash</strong>. Fallbacks: <strong>deepseek-v4.1-flash-1214</strong> aur <strong>qwen3.6-flash</strong>. Model availability aur Korean quality test karni zaruri hai.</p></section><section className="glass settings-card"><span className="eyebrow">HOW IT WORKS</span><h3>Safe by design</h3><div className="goal-check"><Icon name="lock" size={15} /> Key sirf server environment variable</div><div className="goal-check"><Icon name="check" size={15} /> Browser sirf /api/ai/tutor call karta hai</div><div className="goal-check"><Icon name="check" size={15} /> Koi key chat ya page source mein nahi</div><p className="settings-note">AI jawab practice support hai, official HRD material nahi. Score, passing, selection ya visa ki guarantee nahi hai.</p></section></aside></div>
  </div>;
}

function Settings({ theme, setTheme, settings, setSettings, progress, onReset, user, profile, onOpenAuth, onLogout }) {
  const displayName = profile?.username || user?.displayName || 'Learner';
  const initial = (displayName.trim().charAt(0) || 'L').toUpperCase();
  return <div className="view"><PageHeader eyebrow="PREFERENCES" title="Settings" description={user ? 'Aapka progress cloud mein automatically save ho raha hai.' : 'Apna experience personalize karein. Cloud backup ke liye login karein.'} />
    <div className="settings-layout">
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">ACCOUNT & CLOUD SYNC</span><h3>{user ? 'Signed in' : 'Guest mode'}</h3></div><Icon name="shield" /></div>
        {user ? (
          <>
            <div className="account-summary-row">
              <div className="account-identity">
                <span className="account-avatar-lg">{initial}</span>
                <div>
                  <strong>{displayName}</strong>
                  <small>Progress hamesha cloud mein safe hai</small>
                </div>
              </div>
            </div>
            <button className="btn btn-secondary btn-full" onClick={onLogout}>Log out</button>
            <p className="settings-note">Jab tak aap log out nahi karte, aap is device par logged in rahenge.</p>
          </>
        ) : (
          <>
            <p className="muted-copy" style={{ marginTop: 0 }}>Sirf username aur password se register karein taake aapka progress kabhi lose na ho.</p>
            <button className="btn btn-primary btn-full" onClick={onOpenAuth}>Register / Login karein</button>
          </>
        )}
      </section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">APPEARANCE</span><h3>Theme</h3></div><Icon name="sun" /></div><div className="theme-options">{THEMES.map(item => <button key={item.id} className={theme === item.id ? 'active' : ''} onClick={() => setTheme(item.id)}><span className={`theme-preview ${item.id}`}><i /><i /><i /></span><span><Icon name={item.icon} size={17} />{item.label}</span>{theme === item.id && <Icon name="check" size={16} />}</button>)}</div></section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">STUDY PLAN</span><h3>Daily goal</h3></div><Icon name="clock" /></div><div className="setting-row"><div><strong>Minutes per day</strong><p>Dashboard mein aapka daily rhythm update hoga.</p></div><select value={settings.dailyGoal} onChange={event => setSettings({ ...settings, dailyGoal: Number(event.target.value) })}><option value={30}>30 min</option><option value={45}>45 min</option><option value={60}>60 min</option></select></div><div className="setting-row"><div><strong>Romanization</strong><p>Korean words ke neeche roman spelling dikhayein.</p></div><button className={`toggle ${settings.showRomanization ? 'on' : ''}`} onClick={() => setSettings({ ...settings, showRomanization: !settings.showRomanization })} aria-pressed={settings.showRomanization}><span /></button></div><div className="setting-row"><div><strong>Urdu translations</strong><p>Lessons mein Urdu meanings dikhayein.</p></div><button className={`toggle ${settings.showUrdu ? 'on' : ''}`} onClick={() => setSettings({ ...settings, showUrdu: !settings.showUrdu })} aria-pressed={settings.showUrdu}><span /></button></div></section>
      <section className="glass settings-card"><div className="card-heading"><div><span className="eyebrow">YOUR DATA</span><h3>Progress</h3></div><Icon name="layers" /></div><div className="data-stats"><div><strong>{(progress.completed || []).length}</strong><span>lessons complete</span></div><div><strong>{progress.minutes || 0}</strong><span>minutes studied</span></div><div><strong>{(progress.knownCards || []).length}</strong><span>known cards</span></div></div><button className="btn btn-danger" onClick={onReset}><Icon name="trash" size={17} /> Reset all progress</button><p className="settings-note">{user ? 'Is se aapke cloud account ka progress reset hoga.' : 'Is se lessons, streak, quiz score aur flashcard status reset honge.'}</p></section>
      <section className="glass settings-card about-card"><span className="brand-mark"><span>한</span><i /></span><div><span className="eyebrow">ABOUT THIS APP</span><h3>Korean EPS Academy</h3><p>Roman Urdu interface ke saath beginner-friendly 8-week plan. Official test rules, dates aur eligibility ke liye hamesha HRD Korea / OEC notices verify karein.</p><p className="settings-note">Practice questions original learning material hain — official EPS-TOPIK exam questions nahi.</p></div></section>
    </div>
  </div>;
}

function WordSheet({ word, onClose, speak }) {
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!word) return null;
  return <div className="sheet-backdrop" onClick={onClose}><section className="word-sheet" role="dialog" aria-modal="true" aria-label={`${word.ko} word details`} onClick={event => event.stopPropagation()}><div className="sheet-handle" /><div className="sheet-header"><div><span className="eyebrow">WORD LOOKUP</span><h2 className="sheet-korean">{word.ko}</h2>{word.roman && <p className="sheet-roman">{word.roman}</p>}</div><button className="icon-btn" onClick={onClose} aria-label="Close word details"><Icon name="x" /></button></div><div className="sheet-meaning"><span>URDU</span><strong>{word.urdu || '—'}</strong>{word.english && <p>{word.english}</p>}</div><div className="sheet-actions"><button className="btn btn-primary" onClick={() => speak(word.ko)}><Icon name="volume" size={18} /> Korean suno</button><button className="btn btn-secondary" onClick={onClose}>Close</button></div><p className="sheet-note">Tip: word ko zor se bolne ki practice karein, sirf padhein nahi.</p></section></div>;
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [theme, setThemeState] = useStoredState('eps-theme', 'light');
  const [settings, setSettingsState] = useStoredState('eps-settings', { dailyGoal: 45, showRomanization: true, showUrdu: true });
  const [progress, setProgressState] = useState(() => readStored('eps-progress', DEFAULT_PROGRESS));
  const [word, setWord] = useState(null);
  const [toast, setToast] = useState('');
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [cloudReady, setCloudReady] = useState(false);
  const [guestMode, setGuestMode] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const toastTimer = useRef(null);
  const saveTimerRef = useRef(null);
  const lastSyncedFingerprintRef = useRef('');
  const latestStateRef = useRef({ theme, settings, progress });

  useEffect(() => {
    latestStateRef.current = { theme, settings, progress };
  }, [theme, settings, progress]);

  // Cache progress per user (only after cloud sync finishes) or guest key so accounts never mix.
  useEffect(() => {
    if (user && !cloudReady) return;
    try {
      const storageKey = user ? `eps-progress-${user.uid}` : 'eps-progress';
      window.localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // App still works when storage is unavailable.
    }
  }, [progress, user, cloudReady]);

  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f7fb' : theme === 'night' ? '#0c111b' : '#000000');
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const notify = message => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3200);
  };

  // Subscribe to persistent Firebase Auth state.
  useEffect(() => {
    let active = true;
    let unsubscribeAuth = () => {};

    persistenceReady.finally(() => {
      if (!active) return;
      unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
        if (!active) return;
        window.clearTimeout(saveTimerRef.current);

        if (!firebaseUser) {
          setUser(null);
          setProfile(null);
          setCloudReady(false);
          lastSyncedFingerprintRef.current = '';
          setProgressState(readStored('eps-progress', DEFAULT_PROGRESS));
          setAuthReady(true);
          return;
        }

        setUser(firebaseUser);
        setGuestMode(false);
        setAuthModalOpen(false);
        setAuthReady(true);

        const cachedUserProgress = readStored(`eps-progress-${firebaseUser.uid}`, null);
        const guestProgress = readStored('eps-progress', DEFAULT_PROGRESS);
        const localSeed = cachedUserProgress || guestProgress;

        try {
          await awaitPendingRegistration();
          if (!active) return;
          const { profile: loadedProfile, progress: loadedProgress } = await ensureUserDocuments(
            firebaseUser,
            {
              theme: latestStateRef.current.theme,
              ...latestStateRef.current.settings,
            },
            localSeed,
          );
          if (!active) return;

          setProfile(loadedProfile);
          if (loadedProfile?.theme) setThemeState(sanitizeTheme(loadedProfile.theme));
          setSettingsState(sanitizeSettings(loadedProfile));
          const normalized = progressToUi(loadedProgress);
          lastSyncedFingerprintRef.current = progressFingerprint(normalized);
          setProgressState(normalized);
          setCloudReady(true);

          // Clear guest seed after it has been migrated into the authenticated account.
          if (!cachedUserProgress) {
            try {
              window.localStorage.removeItem('eps-progress');
            } catch {
              // ignore storage errors
            }
          }
        } catch (error) {
          console.error('Failed to sync user profile/progress:', error);
          if (active) {
            setCloudReady(false);
            notify('Cloud sync temporary unavailable hai — local backup active hai.');
          }
        }
      });
    });

    return () => {
      active = false;
      unsubscribeAuth();
      window.clearTimeout(saveTimerRef.current);
    };
  }, []);

  // Keep progress synchronized across tabs/devices while signed in.
  const activeUid = user?.uid;
  useEffect(() => {
    if (!authReady || !activeUid || !cloudReady) return undefined;
    const progressPath = `users/${activeUid}/progress/state`;
    const progressRef = doc(db, 'users', activeUid, 'progress', 'state');

    const unsubscribe = onSnapshot(
      progressRef,
      (snapshot) => {
        if (!snapshot.exists()) return;
        const remote = progressToUi(snapshot.data());
        const remoteFp = progressFingerprint(remote);
        if (remoteFp === lastSyncedFingerprintRef.current) return;
        lastSyncedFingerprintRef.current = remoteFp;
        setProgressState(remote);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, progressPath);
      },
    );

    return unsubscribe;
  }, [authReady, activeUid, cloudReady]);

  // Debounced cloud progress save (skips no-op writes to preserve Firestore quota).
  useEffect(() => {
    if (!activeUid || !cloudReady) return undefined;
    const currentFp = progressFingerprint(progress);
    if (currentFp === lastSyncedFingerprintRef.current) return undefined;

    window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      const latestFp = progressFingerprint(latestStateRef.current.progress);
      if (latestFp === lastSyncedFingerprintRef.current) return;
      saveUserProgress(activeUid, latestStateRef.current.progress)
        .then(() => {
          lastSyncedFingerprintRef.current = latestFp;
        })
        .catch((error) => {
          console.error('Progress sync failed:', error);
          notify('Progress save nahi ho saka — connection check karein.');
        });
    }, 1000);

    return () => window.clearTimeout(saveTimerRef.current);
  }, [progress, activeUid, cloudReady]);

  const setTheme = (nextTheme) => {
    const safe = sanitizeTheme(nextTheme);
    setThemeState(safe);
    if (activeUid && cloudReady) {
      saveUserProfile(activeUid, { theme: safe }).catch((error) => {
        console.error('Theme sync failed:', error);
      });
    }
  };

  const setSettings = (nextSettings) => {
    const safe = sanitizeSettings(nextSettings);
    setSettingsState(safe);
    if (activeUid && cloudReady) {
      saveUserProfile(activeUid, safe).catch((error) => {
        console.error('Settings sync failed:', error);
      });
    }
  };

  const setProgress = (updater) => {
    setProgressState(updater);
  };

  const navigate = path => { window.location.hash = `#/${path}`; if (currentRoute() === path) setRoute(path); };
  const speak = text => {
    if (!text || !('speechSynthesis' in window)) { notify('Is browser mein audio support nahi hai'); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.82;
    utterance.pitch = 1;
    const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith('ko'));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  };
  const openWord = item => {
    const normalized = typeof item === 'string' ? vocabulary.find(v => v.ko === item) || { ko: item, roman: '', urdu: '' } : item;
    setWord(normalized);
  };
  const markStudying = (minutes = 0) => {
    setProgress(previous => {
      const today = dateKey();
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
      const streak = previous.lastStudy === today ? (previous.streak || 1) : previous.lastStudy === dateKey(yesterday) ? (previous.streak || 1) + 1 : 1;
      return { ...previous, lastStudy: today, streak, minutes: (previous.minutes || 0) + minutes };
    });
  };
  const toggleComplete = lesson => {
    const completed = progress.completed || [];
    if (completed.includes(lesson.id)) {
      setProgress(previous => ({ ...previous, completed: (previous.completed || []).filter(id => id !== lesson.id) }));
      notify('Lesson incomplete mark hua');
      return;
    }
    markStudying(lesson.duration);
    setProgress(previous => ({ ...previous, completed: [...new Set([...(previous.completed || []), lesson.id])] }));
    notify(`${lesson.title} complete! ${lesson.duration} minutes add hue`);
  };
  const toggleWeek = key => {
    if (key.startsWith('week-')) {
      const week = key.replace('week-', '');
      const allTaskKeys = roadmap.find(item => String(item.week) === week)?.tasks.map((_, index) => `${week}-${index}`) || [];
      setProgress(previous => {
        const isDone = previous.weekChecks?.[`week-${week}`] || allTaskKeys.every(taskKey => previous.weekChecks?.[taskKey]);
        const nextChecks = { ...(previous.weekChecks || {}) };
        if (isDone) { delete nextChecks[`week-${week}`]; allTaskKeys.forEach(taskKey => delete nextChecks[taskKey]); }
        else { nextChecks[`week-${week}`] = true; allTaskKeys.forEach(taskKey => { nextChecks[taskKey] = true; }); }
        return { ...previous, weekChecks: nextChecks };
      });
      return;
    }
    setProgress(previous => {
      const nextChecks = { ...(previous.weekChecks || {}), [key]: !previous.weekChecks?.[key] };
      const week = key.split('-')[0];
      if (!nextChecks[key]) delete nextChecks[`week-${week}`];
      return { ...previous, weekChecks: nextChecks };
    });
  };
  const toggleDay = day => {
    const key = String(day);
    const current = Boolean(progress.dayChecks?.[key] ?? progress.dayChecks?.[day]);
    const nextValue = !current;
    setProgress(previous => {
      const dayChecks = { ...(previous.dayChecks || {}) };
      if (nextValue) dayChecks[key] = true;
      else {
        delete dayChecks[key];
        delete dayChecks[day];
      }
      return { ...previous, dayChecks };
    });
    if (nextValue) markStudying(5);
    notify(nextValue ? `Day ${day} complete — achhi consistency!` : `Day ${day} pending mark hua`);
  };
  const updateKnown = (ko, value) => {
    setProgress(previous => {
      const current = previous.knownCards || [];
      return { ...previous, knownCards: value ? [...new Set([...current, ko])] : current.filter(item => item !== ko) };
    });
  };
  const resetProgress = () => {
    if (window.confirm('Poora progress reset karna hai? Isse lessons, streak aur scores clear honge.')) {
      setProgress(DEFAULT_PROGRESS);
      notify('Progress reset ho gayi');
    }
  };
  const handleLogout = async () => {
    window.clearTimeout(saveTimerRef.current);
    try {
      await logoutUser();
      setGuestMode(false);
      notify('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      notify('Log out nahi ho saka. Dobara try karein.');
    }
  };
  const handleAuthSuccess = (result, action) => {
    if (result?.profile) setProfile(result.profile);
    if (result?.progress) {
      const normalized = progressToUi(result.progress);
      lastSyncedFingerprintRef.current = progressFingerprint(normalized);
      setProgressState(normalized);
    }
    setAuthModalOpen(false);
    setGuestMode(false);
    notify(action === 'register' ? 'Account ban gaya! Progress safe hai.' : 'Welcome back!');
  };
  const cycleTheme = () => setTheme(THEMES[(THEMES.findIndex(item => item.id === theme) + 1) % THEMES.length].id);

  if (!authReady) {
    return <div className="auth-loading-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="auth-loading-card glass">
        <span className="brand-mark"><span>한</span><i /></span>
        <span>Progress load ho raha hai…</span>
      </div>
    </div>;
  }

  if (!user && !guestMode) {
    return <AuthView
      initialMode="login"
      onSuccess={handleAuthSuccess}
      onSkipGuest={() => setGuestMode(true)}
      initialPrefs={{ theme, ...settings }}
      localProgress={progress}
    />;
  }

  const [view, param] = route.split('/');
  const completedCount = (progress.completed || []).length;
  const planPercent = Math.round((completedCount / lessons.length) * 100);

  const userInitial = ((profile?.username || user?.displayName || '').trim().charAt(0) || 'L').toUpperCase();

  let content;
  if (view === 'lesson') content = <LessonDetail id={param} progress={progress} navigate={navigate} openWord={openWord} speak={speak} settings={settings} onToggleComplete={toggleComplete} />;
  else if (view === 'lessons') content = <Lessons progress={progress} navigate={navigate} />;
  else if (view === 'daily') content = <DailyPlan progress={progress} navigate={navigate} onToggleDay={toggleDay} speak={speak} settings={settings} />;
  else if (view === 'practice') content = <Practice progress={progress} navigate={navigate} speak={speak} onFinishQuiz={score => setProgress(previous => ({ ...previous, quizBest: Math.max(previous.quizBest || 0, score) }))} onKnown={updateKnown} notify={notify} />;
  else if (view === 'interview') content = <Interview speak={speak} notify={notify} />;
  else if (view === 'tutor') content = <AITutor notify={notify} userInitial={userInitial} />;
  else if (view === 'roadmap') content = <Roadmap progress={progress} navigate={navigate} onToggleWeek={toggleWeek} />;
  else if (view === 'resources') content = <Resources />;
  else if (view === 'settings') content = <Settings theme={theme} setTheme={setTheme} settings={settings} setSettings={setSettings} progress={progress} onReset={resetProgress} user={user} profile={profile} onOpenAuth={() => setAuthModalOpen(true)} onLogout={handleLogout} />;
  else content = <Dashboard progress={progress} settings={settings} navigate={navigate} openWord={openWord} />;

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <Sidebar view={view} navigate={navigate} />
    <div className="main-column"><Topbar view={view} theme={theme} cycleTheme={cycleTheme} navigate={navigate} progress={progress} user={user} profile={profile} onOpenAuth={() => setAuthModalOpen(true)} /><main className="main-content" key={route}>{content}</main></div>
    <BottomNav view={view} navigate={navigate} />
    <WordSheet word={word} onClose={() => setWord(null)} speak={speak} />
    {authModalOpen && <AuthView isModal initialMode="login" onSuccess={handleAuthSuccess} onClose={() => setAuthModalOpen(false)} initialPrefs={{ theme, ...settings }} localProgress={progress} />}
    {toast && <div className="toast" role="status"><Icon name="check" size={17} />{toast}</div>}
    <div className="sr-only" aria-live="polite">Plan progress {planPercent} percent</div>
  </div>;
}
