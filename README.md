# Quizory — Online Quiz Management System

A premium, fully responsive quiz platform built with React 19, Vite, React Router,
Bootstrap 5, React Icons and React Toastify.

## Run it locally

```bash
cd quiz-app
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## What's inside

- **Auth**: name/email login stored in `localStorage` (`AuthContext`)
- **Quiz engine**: 5 categories (HTML, CSS, JavaScript, Bootstrap, React), 8 questions
  each, shuffled questions *and* shuffled options every attempt (`data/questions.js`,
  `pages/QuizScreen.jsx`)
- **Timer**: 15s per question with a circular "integrity ring" countdown
  (`components/Timer.jsx`, `hooks/useTimer.js`) — auto-advances on expiry, locks
  answers once selected, no going back
- **Scoring**: correct/wrong/skipped/percentage/grade/pass-fail + a results screen
  with confetti on high scores and a synthesized (no-asset) sound effect
- **Leaderboard**: stored in `localStorage`, sortable, searchable, filterable by
  category, medals for the top 3
- **Profile**: attempts, best/average score, recent history — all derived from the
  leaderboard filtered by the logged-in user's email
- **Dark mode** toggle, glassmorphism cards, and a scantron-style dot-grid background
  as the visual signature throughout

## Notes on a couple of implementation choices

- **PDF export**: implemented via the browser's native print dialog (styled for
  print) rather than an extra PDF dependency, so `npm install` stays lightweight.
- **Sound effects**: synthesized with the Web Audio API at runtime — no `.mp3`
  asset files to manage.
- All state persists in `localStorage` only, per the original spec — no backend
  required.
