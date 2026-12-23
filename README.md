# StudyHub

StudyHub: past questions, handouts, tutors, CBT practice, and study groups for students, all in one place.

## Project Structure

```text
StudyHub/
├── index.html                  # Landing page
├── package.json                # Local dev server scripts
├── serve.json                  # Static server config
├── .editorconfig               # Editor formatting defaults
├── .gitignore                  # Git ignore rules
├── assets/
│   └── images/
│       ├── hero-bg.png         # Landing hero background
│       └── studyhub-logo.svg   # Brand logo
├── css/
│   ├── landing.css             # Landing page styles
│   ├── app.css                 # Shared signed-in app shell styles
│   ├── auth.css                # Shared authentication page styles
│   └── pages/                  # Per-page styles (loaded after app.css or auth.css)
├── js/
│   ├── landing.js              # Landing page interactivity
│   ├── core/                   # Supabase client, sync, notifications, study timer, search
│   │   ├── supabase-config.js
│   │   ├── sync.js
│   │   ├── notify.js
│   │   ├── study.js
│   │   └── search.js
│   ├── shared/                 # Shared UI modules (sidebar, panels, dropdowns, confirm dialog)
│   │   ├── sidebar.js
│   │   ├── panels.js
│   │   ├── dropdown.js
│   │   └── confirm.js
│   └── pages/                  # Per-page scripts
└── pages/                      # App & auth pages (dashboard, courses, quizzes, forum, login, etc.)
```

## Getting Started

### Run with the local dev server (recommended)

```bash
npm install
npm run dev
```

Then open `http://localhost:5500` in your browser.

### Open directly

Since StudyHub is a static site with no build step, you can also open `index.html` directly in a browser.

## Supabase Configuration

- Client settings live in `js/core/supabase-config.js` (publishable key only — never put `sb_secret_...` keys in client files).
- **Password reset redirect URL:** Make sure `<your-origin>/pages/reset-password.html` (for example `http://localhost:5500/pages/reset-password.html` locally and your production URL when deployed) is added to **Authentication → URL Configuration → Redirect URLs** in your Supabase dashboard.

## Customization

- **Landing page theme:** Edit the `:root` CSS variables in `css/landing.css`.
- **App theme (light/dark):** Edit the `:root` and `:root[data-theme=dark]` CSS variables in `css/app.css`.
- **Auth pages:** Edit `css/auth.css`.
