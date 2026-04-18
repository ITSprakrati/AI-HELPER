# ⚡ DevWorkspace

> A developer productivity suite for Indian developers — AI helper, snippet manager, and learning tracker.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Setup

```bash
# 1. Unzip and enter the folder
cd devworkspace

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
http://localhost:5173
```

---

## ⚙️ Configuration

### Adding your Anthropic API Key

1. Go to **Settings** (⚙️ in sidebar)
2. Paste your Anthropic API key (`sk-ant-...`)
3. Get a key at: https://console.anthropic.com
4. Click **Save Settings**

> ✅ Your API key is stored **locally** in your browser. Never sent anywhere except Anthropic's API.

---

## 🧩 Features

### 🤖 AI Code Helper
- Ask coding questions in natural language
- Multi-turn conversation (remembers context)
- Code syntax highlighting with copy button
- Quick prompt suggestions
- Uses **Claude** (claude-sonnet-4-20250514)

### 📂 Snippet Manager
- Save code snippets with title + language tag
- 10+ language support with color coding
- Expand/collapse view
- Copy to clipboard
- Search by title or language

### 📈 Learning Tracker
- Add topics you want to learn
- Mark as completed / pending
- Category tags (Frontend, Backend, DSA, etc.)
- Progress bar with percentage
- Quick-add suggestions

### ⚙️ Settings
- Set your name
- Manage API key
- View data stats
- Clear all local data

---

## 🛠️ Tech Stack

| Tool | Version |
|------|---------|
| React | 18 |
| Vite | 5 |
| Tailwind CSS | 3 |
| React Router | 6 |
| Claude API | claude-sonnet-4-20250514 |

---

## 📁 Project Structure

```
devworkspace/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── AppContext.jsx        # Global state + localStorage
    ├── components/
    │   ├── Layout.jsx            # Page layout with sidebar
    │   ├── Sidebar.jsx           # Nav sidebar
    │   └── useToast.js           # Toast notification hook
    └── pages/
        ├── AIHelper.jsx          # AI chat interface
        ├── Snippets.jsx          # Snippet manager
        ├── LearningTracker.jsx   # Progress tracker
        └── Settings.jsx          # Settings page
```

---

## 🇮🇳 Design

Inspired by the Indian tricolor 🧡🤍💚 — saffron energy, green growth, and pure hustle.

*Made with ❤️ in India*
