# System Design Roadmap Tracker

An interactive tracker for the 18-phase MERN → System Design learning plan
(Networking → Databases → Caching → Distributed Systems → Kubernetes → Cloud →
Patterns → Real system design problems). Built with React + Vite. Progress is
saved to your browser's `localStorage`, so it persists across reloads and
restarts on the same machine/browser.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build a static version

```bash
npm run build
npm run preview
```

`npm run build` outputs a static site to `dist/` that you can host anywhere
(Netlify, Vercel, GitHub Pages, S3 + CloudFront, or just open `dist/index.html`
directly in a browser).

## What's inside

- `src/data.js` — the roadmap content (tracks, phases, topic groups). Edit
  this file to add/remove phases or topics; the UI rebuilds itself from it.
- `src/usePersistentProgress.js` — the localStorage-backed state hook.
- `src/components/StatusBar.jsx` — the sticky header with overall %, the
  segmented progress rail (one segment per phase), and status filters.
- `src/components/PhaseCard.jsx` — a single collapsible phase with its
  checkable topic groups.

## Notes

- Click a phase header to expand/collapse it.
- "Mark entire phase complete" checks/unchecks every topic in that phase at
  once.
- "Reset progress" clears everything (with a confirmation prompt).
- The status filters (All / In progress / Operational / Queued) just filter
  which phases are shown — your data isn't touched.
- Progress is stored per-browser, per-device. It won't sync across devices or
  browsers unless you add a backend (e.g. swap `usePersistentProgress` for an
  API call).
