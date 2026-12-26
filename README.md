# AlgoRecall — Adaptive DSA Learning & SDE Interview Prep Platform

AlgoRecall is a lightweight, offline-first DSA preparation and spaced repetition web app built with Vanilla JavaScript, HTML5, CSS (Obsidian Dark theme), and a zero-dependency Node.js server (`server.js`).

It combines **491 curated interview problems** across 16 canonical topics with **isolated multi-roadmap tracking**, **scientific spaced repetition (SRS)**, **mock interviews**, **progress analytics**, and **GitHub Secret Gist / JSON backup**.

---

## Key Features

### 1. Isolated Multi-Roadmap System + Overall Union Mode
- **Switchable roadmaps** with completely separate progress (`trackUserStates`) so solving a problem in one roadmap never mixes into another:
  - **90-Day Core Roadmap (NeetCode 150)** — lean dependency-ordered track (186 tagged problems, 3/day Days 1–6, 2/day Days 7–90, Sunday unseen-mock checks).
  - **120-Day Dual-Stream Roadmap** — Trees & BST → Graphs → DP → Greedy with concurrent foundation revision, buffer days, and a 30-day final phase.
  - **120-Day Pedagogical Roadmap** — sequential foundations → SDE-ready track.
  - **Custom Roadmaps** — user-created plans of any duration.
  - **Overall Performance (All Roadmaps)** — exact merged union across every roadmap (`ALL` badge, `X / 491` solved).
- **Generic shared operations** across all active roadmaps: `Set as Active`, `Refresh solved` (removes solved item & pulls next unsolved forward without duplicates), `Mark for Later` (topic-wise queue), `Advance Day` rollover, compaction, and `Reset to Original`.
- **Smart auto-heal** on startup for stale zero-solved roadmap states and `Remove all` in Revision resets the active roadmap cleanly to Day 1 (`On track`).

### 2. Curated Problem Library (491 Problems)
- **Catalog:** `491` curated problems (`140` Easy, `275` Medium, `76` Hard) across `16` canonical topics.
- **Sheet coverage:** Striver A2Z (`478`), NeetCode 150 (`186`), Striver SDE (`168`), Blind 75 (`80`).
- **Focused UI:** single-row filter bar (`Sheets`, `Topics`, `Difficulties`, `Platforms`, `Statuses`, `Bookmarks`), subtopic-grouped by default, zero platform/company badge clutter.
- **Fast workflow:** click a **problem title** to open it externally and auto-start the live solve timer; toggle the **checkbox** to mark Done/Undone.

### 3. Scientific Spaced Repetition (SRS) & Revision Queue
- Leitner 5-stage interval matrix with Ebbinghaus retention tracking, confidence scoring, hint/editorial gating, and anti-inflation mastery criteria.
- **`Solved Only — Skip Revision`** rating option saves trivial problems as `Solved` without adding them to the Revision Queue. (Re-rating normally later resumes SRS scheduling.)
- **`Top 5 today`** focus cap to prevent overdue review burnout.
- **3 unseen same-pattern practice** recommendations in problem details to test true pattern transfer.

### 4. Progress & Interview Readiness Analytics
- **`Active Roadmap | Overall`** scope toggle paired with time-window filters (`All Time`, `90 Days`, `30 Days`, `7 Days`).
- Tracks unique solved, attempted, topic mastery, retention, day-wise study time, mock interview performance, and active roadmap task completion.

### 5. Offline-First Web App & Backup Safety
- **Offline Service Worker (`sw.js`)** + `manifest.json` (network-first for HTML so Render deploys stay fresh; stale-while-revalidate for static assets; skips `/api/*`).
- **GitHub Secret Gist auto-backup** (local-only token in `algorecall_github_gist_cfg_v1`, never exported) + manual JSON Backup/Restore.
- **Smart-merge** preserves `dsa120Roadmap`, `core90Roadmap`, `pedagogical120Roadmap`, object-map `customRoadmaps`, `completedDays`, and isolated per-track `trackUserStates`.
- **Optional Supabase Cloud Sync** schema & RLS migrations under `supabase/`.
- **Clean in-app UX:** reusable confirmation modal (`#modal-app-confirm`) and non-blocking toasts (`#global-action-toast`) — no native `alert()`/`confirm()` popups.

---

## Repository Structure

```text
dsa/
├── index.html                        # Single-page app shell, views, and modals
├── server.js                         # Zero-dep Node.js HTTP server (gzip/deflate, security headers, 0.0.0.0:$PORT)
├── sw.js                             # Offline Service Worker
├── manifest.json                     # PWA manifest
├── render.yaml / Dockerfile          # Render & container deployment configs
├── css/
│   ├── styles.css                    # Master stylesheet served to browser
│   ├── tokens.css / base.css         # Modular design tokens & base rules
│   ├── layout.css / components.css   # Modular layout & shared UI components
│   └── views.css                     # Modular view-specific styles (parity checked via scripts/sync-css.js)
├── assets/                           # App icons (algorecall.ico, icon-192.png, icon-512.png)
├── js/
│   ├── app.js                        # Main orchestrator, routing, timers, modals, toasts, Gist backup
│   ├── roadmap-engine.js             # Active track switching, trackUserStates isolation, Overall union, Refresh solved
│   ├── roadmap-120-engine.js         # Generic roadmap operations, compaction, rollover, plan editor
│   ├── srs-engine.js                 # Leitner 5-stage SRS, skip_revision support, retention math
│   ├── revision-session-controller.js# Revision queue filtering, metrics, and session lifecycle
│   ├── analytics-engine.js           # Overview, topic mastery, retention, readiness, roadmap progress
│   ├── storage-engine.js             # Export/import bundles & per-track smart-merge
│   ├── learner-repository.js         # Local storage repository with multi-user namespaces
│   ├── views/                        # roadmap-view.js, analytics-view.js, patterns-view.js, mock-interview-view.js
│   └── data/                         # default-sheets.js (491), roadmap-120-curriculum.js, patterns-data.js, prerequisite-graph.js
├── scripts/                          # sync-css.js, audit_topics.py, build_catalog.py, QA & security scripts
├── supabase/                         # Optional PostgreSQL migrations & RLS tests
├── docs/                             # Architecture guides & stage contracts
└── test/                             # Automated Node.js test suites
```

---

## Quick Start

### Prerequisites
- Node.js 18+ (tested on Node.js 24)

### Run Locally
```bash
npm start
```
Serves the app at `http://localhost:3000`.

### Run Tests & Checks
```bash
# Master regression suite (46 suites, 457 tests)
node test/run-all-tests.js

# Bug fix regression suite (18 tests)
node test/regression-fixes-test.js

# Targeted feature suites
node test/roadmap-library-editor-test.js    # 14 tests
node test/problems-library-integration-test.js  # 12 tests
node test/progress-analytics-test.js        # 27 tests

# Verify master css/styles.css matches modular css/*.css
node scripts/sync-css.js
```

---

## Deployment (Render / Docker / Node)

- `server.js` binds to `process.env.HOST || '0.0.0.0'` and listens on `process.env.PORT || 3000`, so Render port detection works out of the box.
- `/test`, `/scripts`, `/scratch`, `/docs`, `/supabase`, and dotfiles are blocked from HTTP serving with `403`.
- Static HTML/CSS/JS responses are served with `gzip` / `deflate` compression.
- **After deploying updates**, do a hard refresh (`Ctrl + Shift + R`) in your browser to load the latest versioned assets and service worker.

### Backup & Data Safety
Because AlgoRecall is local-first in the browser:
1. Open **Settings → GitHub Secret Gist Backup** to enable automatic encrypted-over-HTTPS backup to your own private Gist (your token stays strictly local and is never included in exports).
2. Periodically keep a manual JSON **Backup** file.
