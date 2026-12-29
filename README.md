# Korean EPS Academy

A professional, mobile-first **2-month EPS-TOPIK learning website** for a Pakistani beginner with a civil/construction background. The interface is in Roman Urdu, with Korean text, approximate romanization, Urdu meanings, audio pronunciation and original practice material.

## What is included

- **8-week / 56-day learning path:** Hangul → greetings → grammar → daily life → workplace Korean → construction vocabulary → safety → EPS-TOPIK revision.
- **8 reader-style lessons** with Korean, romanization, Urdu translations, vocabulary cards and browser audio pronunciation.
- **Construction / civil vocabulary:** rebar, concrete, cement, scaffolding, welding, grinder, piping, wiring, measurement and assembly.
- **Practice lab:** 10 reading questions, 10 listening questions and a 20-question mini mock with a timer, hints, explanations and saved best score.
- **Flashcards:** 30 daily, work, safety and civil words; known/review status and CSV export for Anki or spreadsheets.
- **Progress tracking:** completed lessons, study minutes, streak, week tasks and quiz score saved in `localStorage`.
- **Professional UI:** responsive sidebar and mobile bottom navigation, glass surfaces, reader layout, bottom sheets, light/night/OLED themes, smooth transitions and reduced-motion support.
- **Curated resource library:** official HRD Korea material, Pakistan OEC, global free courses, dictionary and open-source Anki.

> **Important:** The questions in this app are original learning questions, not official EPS-TOPIK exam questions. Practice options are in Roman Urdu/English to support beginners; the official CBT uses Korean options. Official rules, dates, eligibility and schedules can change, so always verify them with HRD Korea and Pakistan OEC. This plan supports preparation but does not guarantee passing or employment.

## Run locally

Requirements: Node.js 20.19+ (or a current Node.js release) and npm.

```bash
cd korean-eps-academy
npm install
npm run dev
```

Open the local URL shown by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Google AI Studio deployment

This is a standard **React + Vite** frontend project. It does not require a backend, database, Firebase project or `GEMINI_API_KEY`.

### Recommended: import from GitHub

1. Push the contents of `korean-eps-academy/` to a GitHub repository.
2. Open [Google AI Studio Build mode](https://aistudio.google.com/apps).
3. In the prompt input area, open **Add files (+) → Import from GitHub** and select the repository.
4. Run the project and check the live preview. AI Studio can also edit the code directly in its Code tab.
5. When ready, click **Publish** in the top-right corner and follow the Cloud Run publishing flow.

AI Studio's current documentation describes GitHub import, ZIP export for local development, GitHub sync and publishing to Cloud Run. Publishing eligibility and limits depend on the account/project tier; see the official [Build mode documentation](https://aistudio.google.com/docs/aistudio-build-mode) and [Publishing documentation](https://ai.google.dev/gemini-api/docs/aistudio-deploying).

### Alternative: ZIP / local development

Download the project ZIP, extract it, and import the folder into your preferred code editor. Run `npm install` and `npm run dev`, or use `npm run build` for a static production bundle. If you use a different host, configure it for a Vite React app with build command `npm run build` and output directory `dist`.

## Audio note

Pronunciation uses the browser's **Web Speech API** with `ko-KR`. Korean voice availability depends on the device/browser. If no Korean voice is installed, use the official HRD Korea textbook audio and open-test audio linked in **Resources**. No audio or API key is sent to a third-party service by this app.

## Research and source library

Research was consolidated into the app's **Resources** screen. Key sources checked on 29 December 2026:

- [HRD Korea EPS-TOPIK official portal](https://epstopik.hrdkorea.or.kr/epstopik/home/main/mainPage.do?lang=en)
- [Official standard textbooks and listening files](https://epstopik.hrdkorea.or.kr/epstopik/book/std/standardBookList.do?lang=en) — Volume 1 daily-life Korean and Volume 2 workplace Korean, revised 2024 edition.
- [Official EPS-TOPIK open practice tests](https://epstopik.hrdkorea.or.kr/epstopik/book/pub/publicWorkBookList.do?lang=en) — reading, listening, answers/scripts and audio.
- [Pakistan OEC job/EPS portal](https://jobs.oec.gov.pk/) — use official announcements for the current Pakistan round.
- [How to Study Korean](https://www.howtostudykorean.com/) — free structured global grammar/vocabulary lessons and Anki packages.
- [Online King Sejong Institute](https://www.iksi.or.kr/lms/main/crseElrList.do) — government-backed online Korean courses, including Korean for foreign workers.
- [National Institute of Korean Language dictionary](https://stdict.korean.go.kr/) — official dictionary and pronunciation.
- [Talk To Me In Korean](https://talktomeinkorean.com/) — global listening/conversation lessons.
- [Anki](https://apps.anki.net/) — open-source spaced-repetition flashcards.
- [K-MOOC](https://www.k-mooc.kr/) — open online university courses.

HRD Korea's textbook download page identifies the material under a KOGL license requiring attribution and no derivative changes. This project therefore **links to the official downloads rather than copying textbook content**. All lesson text, vocabulary explanations and practice questions in this project are original.

## Design references

The supplied Dropbox reference and the `meertabi/only-aqua` reading app were used only as high-level interaction references: restrained spring-like easing, press feedback, glass surfaces, reader typography, bottom sheets, word lookup, Urdu translation and light/night/OLED themes. This is an original implementation; no third-party source code is bundled.

## Verification performed

- `npm run build` — production build passed with Vite 8.4.6 and zero npm audit vulnerabilities.
- Browser smoke tests at desktop and mobile sizes — dashboard, 8 lessons, reader, word sheet, quiz, flashcards, theme switch and mobile navigation passed.
- Flow tests — lesson progress saved, 10/10 quiz scoring, quiz restart, roadmap task/week saving passed.
- No browser console or page errors were reported during the smoke tests.

## Project structure

```text
korean-eps-academy/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/favicon.svg
└── src/
    ├── App.jsx       # UI, routing, progress, quiz and flashcards
    ├── data.js       # Original lessons, roadmap, vocabulary, questions and resources
    ├── main.jsx
    └── styles.css    # Responsive design system and themes
```
