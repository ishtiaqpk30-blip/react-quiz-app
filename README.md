# Quizory — Online Quiz Management System

A modern, fully responsive **Online Quiz Management System** built with **React 19**.
Timed questions, instant scoring, a live leaderboard, dark mode, and a
glassmorphism UI inspired by professional online examination platforms.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- 🔐 **Login system** — name & email, validated, saved in `localStorage`
- 📊 **Dashboard** — total quizzes, total questions, highest score, last attempt
- 🗂️ **5 quiz categories** — HTML, CSS, JavaScript, Bootstrap, React
- 📋 **Instructions screen** — rules explained before every quiz
- ⏱️ **15-second timer per question** — circular animated countdown ("integrity ring")
- 🔀 **Randomized questions & options** — shuffled on every attempt
- 🚫 **No going back** — once answered/timed out, the question locks
- ✅ **Auto-next** — moves on automatically when time runs out or an answer is picked
- 📈 **Result page** — correct / wrong / skipped / percentage / grade / pass-fail
- 🎉 **Confetti + sound effects** — on high scores (no external assets needed)
- 🏆 **Leaderboard** — sortable, searchable, filterable by category, top-3 medals
- 👤 **Student profile** — total attempts, best/average score, quiz history
- 🌗 **Dark mode toggle**
- 💾 **100% local** — all data lives in `localStorage`, no backend required
- 📱 **Fully responsive** — mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI library |
| Vite | Build tool & dev server |
| React Router DOM | Routing |
| Bootstrap 5 | Grid & base utilities |
| React Icons | Icon set |
| React Toastify | Toast notifications |
| Local Storage | Data persistence |

---

## 📂 Folder Structure

```
quiz-app/
├── src/
│   ├── components/     # Reusable UI pieces (Navbar, Timer, QuestionCard, ...)
│   ├── pages/           # Route-level pages (Dashboard, QuizScreen, Result, ...)
│   ├── context/         # AuthContext, QuizContext (global state)
│   ├── hooks/           # useTimer custom hook
│   ├── data/            # Local question bank (questions.js)
│   ├── utils/           # storage.js, helpers.js, sound.js
│   ├── App.jsx          # Route definitions
│   ├── main.jsx         # App entry point
│   └── index.css        # Design tokens & global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

---

## 🎮 How It Works

1. **Sign in** with your name and email (no password needed — stored locally).
2. Land on the **Dashboard** and pick **Start Quiz**.
3. Choose a **category**, read the **instructions**, and begin.
4. Answer each question within **15 seconds** — the ring timer counts down.
5. Get your **result** instantly: score, percentage, grade, pass/fail.
6. Check your rank on the **Leaderboard**, or review your history on your **Profile**.

---

## 🧩 Implementation Notes

- **PDF export** uses the browser's native print dialog (styled for print) instead
  of an extra dependency, keeping `npm install` lightweight.
- **Sound effects** are synthesized at runtime with the Web Audio API — no `.mp3`
  files to manage.
- All state (login, leaderboard, theme, results) persists in `localStorage` only.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to
discuss what you'd like to change.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋 Author

Built as a portfolio-ready quiz management system project.
