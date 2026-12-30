# Korean EPS Academy

A mobile-first Korean learning app for a Pakistan-based beginner with a civil/construction background. The interface is primarily Roman Urdu, with Korean text, approximate romanization, Urdu/English meanings, browser pronunciation, original practice material and a dedicated Anki workspace.

## Included

- **8-week / 56-day path:** 16 reader-style lessons, a 56-day calendar and an 8-week roadmap.
- **Practice lab:** 40 original questions (20 reading + 20 listening), timed practice, hints, explanations and a saved best mock score.
- **My Anki:** 53 academy starter cards plus 5,671 adapted Tano/NIKL records (5,724 bundled cards total), custom decks, card creation/deletion, CSV export, JSON backup, CSV/TSV/JSON/APKG text import and SM-2-like review scheduling.
- **Interview and tutor:** 10 interview phrases, voice practice and a server-side Korean study partner.
- **Resources and progress:** 18 curated resources, source/license notes, lesson/streak tracking and optional account progress sync.
- **Interface:** responsive sidebar/mobile navigation, light/night/OLED themes, word lookup and reduced-motion support.

> **Important:** Practice questions are original learning material, not official EPS-TOPIK exam questions. Official rules, dates, eligibility and schedules can change; verify them with HRD Korea and Pakistan OEC. This app does not guarantee a score, passing, selection, interview, employment or a visa.

## Run locally

Use a supported Node.js release (Vite requires Node `^20.19.0` or `>=22.12.0`). The project was built and browser-tested on Node `v20.20.2`.

```bash
cd KoreanLearnGetUp-remote
npm install
npm run dev
```

The development server listens on port **5173** by default. For production:

```bash
npm run build
npm start
```

The production server listens on port **8080** by default. Set `PORT` to override either default. The server binds to `0.0.0.0`.

## Accounts and progress

Guest mode works without an account. Account progress uses the Firebase configuration in `firebase-applet-config.json`; for a new deployment, replace it with your own Firebase web configuration.

To use username/password registration or Google sign-in, the Firebase project owner must enable the corresponding provider in **Firebase Console → Authentication → Sign-in method**. Deploy `firestore.rules` to the project before using account progress. The app includes owner-only progress rules; it does not use Cloud SQL.

Anki decks, cards and review history are stored in browser local storage. Signed-in users have a separate per-user Anki storage key, while guest users use the guest key. Use **Backup** in My Anki to download a JSON copy; clearing browser storage can remove local Anki data.

## AI tutor configuration

The tutor is a full-stack Express endpoint; a static-only deployment cannot provide it. Set the server environment variable without putting a real key in source code or chat:

```bash
A2AGENT_API_KEY=your_key_here
# Optional provider override:
A2AGENT_BASE_URL=https://api.a2agent.me/v1
```

The default model is `MiniMax-M3.1-Flash`, with `deepseek-v4.1-flash-1214` and `qwen3.6-flash` as fallbacks. Model availability and Korean answer quality must be tested with a real key. The browser does not expose model switching or API keys.

## Anki data and reuse terms

The adapted word dataset in `src/ankiData.js` contains 5,671 records derived from the Tano word list and National Institute of Korean Language dictionary sources. It is offered under **CC BY-SA 4.0**. Preserve the attribution, describe changes and share adaptations under the same license.

- Attribution and change notices: `licenses/`
- The same notices are also served from `public/licenses/` so they are included in production builds.
- Source: https://github.com/iryna-dolid/tano-word-list
- Dictionary source: https://krdict.korean.go.kr

The app bundles text fields only, not source example sentences, audio, images or other media. English glosses and any AI-assisted text should be reviewed before relying on them for formal study. Only import Anki files for which you have reuse permission; user-imported content remains the importer's responsibility.

## Verification

The following checks are available in this workspace:

- `npm run build` — production Vite build.
- Node assertions for bundled deck counts, CSV/TSV/JSON parsing, scheduling, daily new-card limits and JSON backup ID/review remapping.
- Playwright guest-mode checks for desktop/mobile layouts, deck/card creation, review queues, CSV export, JSON backup/reimport, multi-deck CSV, TSV/JSON/APKG import, card/deck deletion and tutor UI.
- Firestore error-payload checks confirm that UIDs, emails, document paths and raw provider messages are not exposed.
- `npm audit` — zero vulnerabilities after the dependency compatibility overrides.

A real Firebase account and a real A2Agent key are still required for end-to-end provider tests. No deployment or push was performed as part of this local verification.

## Project structure

```text
KoreanLearnGetUp-remote/
├── server.js                 # Express tutor API + Vite/static hosting
├── firebase-applet-config.json
├── firestore.rules
├── src/
│   ├── App.jsx               # UI, routing, account/progress integration
│   ├── AnkiStudio.jsx        # My Anki workspace
│   ├── anki.js               # decks, scheduling, queues and backup merging
│   ├── ankiImport.js         # CSV/TSV/JSON/APKG text import
│   ├── ankiData.js           # adapted Tano/NIKL text dataset
│   ├── data.js               # original curriculum and practice material
│   ├── firebase.js           # Firebase auth/progress helpers
│   └── styles.css            # responsive design system
├── licenses/                 # attribution and license notices
└── public/licenses/          # notices copied into dist by Vite
```

## Official references

- [HRD Korea EPS-TOPIK](https://epstopik.hrdkorea.or.kr/epstopik/home/main/mainPage.do?lang=en)
- [Pakistan OEC](https://jobs.oec.gov.pk/)
- [National Institute of Korean Language dictionary](https://stdict.korean.go.kr/)
- [Anki](https://apps.anki.net/)

