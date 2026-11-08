# portfolio_ui — Harshal Pawar

A single-page developer portfolio in a terminal / deployment-console visual
style — mint-green accent, Space Grotesk + JetBrains Mono, a CI/CD-style
preloader, a custom cursor, a live-drawn git-commit graph, and numbered
shell-command section headers. Structured the same way as the `brahmand_ui`
reference project: flat `src/store/<name>Slice.js` files, a central
`src/data/config.js`, component folders paired with CSS Modules, and
`utils/apiHelper.js` as the one place that talks out to anything external.

## Stack

- React 18 + Vite, React Router v7 (one real route — it's a single page)
- Redux Toolkit (`@reduxjs/toolkit`, `react-redux`) — project filter, contact-form status
- Ant Design 5 — `ConfigProvider` theming (dark/light algorithm follows the page theme)
- react-icons (`fa6` set)
- Contact form posts straight to FormSubmit.co's AJAX endpoint — no backend
  of our own to host or hold SMTP credentials for.

## Folder structure

```
portfolio_ui/
├── src/
│   ├── index.css                # design tokens (dark + light), reset, shared
│   │                             # utility classes: .btn, .eyebrow, .cursor,
│   │                             # .backdrop, [data-reveal]/[data-stagger]
│   ├── store/
│   │   ├── store.js
│   │   ├── uiSlice.js           # preloaderDone, mobile nav open
│   │   ├── projectsSlice.js     # project list + tag filter
│   │   └── contactSlice.js      # async thunk -> POST /api/contact
│   ├── data/
│   │   ├── config.js            # <-- EDIT: routes, section nav, resume path
│   │   ├── profile.js           # <-- EDIT: name, contact links, location
│   │   ├── experience.js        # <-- EDIT: work history + impact stats
│   │   ├── projects.js          # <-- EDIT: projects, live + github links
│   │   ├── skills.js            # <-- EDIT: stack.yaml content
│   │   └── credentials.js       # <-- EDIT: certifications + education
│   ├── utils/
│   │   ├── apiHelper.js         # contact service -> FormSubmit.co AJAX endpoint
│   │   └── helper.js            # scrollToSection, isValidEmail
│   ├── hooks/
│   │   ├── useTheme.js          # dark/light, persisted, no-flash on load
│   │   ├── useLiveClock.js      # ticking HH:MM:SS in Asia/Kolkata
│   │   ├── useScrollSpy.js      # active nav link while scrolling
│   │   ├── useReveal.js         # IntersectionObserver reveal-on-scroll
│   │   ├── useMagnetic.js       # magnetic-button pointer effect
│   │   ├── useTilt.js           # 3D tilt on the identity card
│   │   └── useDecode.js         # scramble->settle hero title text
│   ├── components/
│   │   ├── Backdrop/            # fixed grid + glow + grain layer
│   │   ├── CustomCursor/        # dot + ring + label, fine-pointer only
│   │   ├── Preloader/           # CI/CD-style deploy sequence
│   │   ├── Header/
│   │   ├── HeroSection/         # + HeroCanvas.jsx (ambient particle field)
│   │   ├── TechMarquee/
│   │   ├── AboutSection/        # identity card + "whoami" manifesto
│   │   ├── WorkSection/         # release timeline + impact stats
│   │   ├── ProjectsSection/     # project cards, enterprise vs personal
│   │   ├── StackSection/        # yaml block <-> card cross-highlight
│   │   ├── ContactSection/      # email/LinkedIn/resume + FormSubmit.co form
│   │   └── Footer/
│   └── pages/Home/Home.jsx      # assembles every section in order
└── public/resume/resume.pdf     # <-- REPLACE with your own PDF
```

## Running it

```bash
npm install
npm run dev   # starts Vite on :7002
```

`npm run build` produces a static `dist/` you can deploy anywhere (Vercel,
Netlify, GitHub Pages — fully static, no backend to host).

## Editing content

Everything personal lives in `src/data/*.js` — no component needs touching to
update your name, role, work history, projects, stack, certifications, or
resume file. Swap `public/resume/resume.pdf` for your own PDF and the
download/view buttons in the Contact section pick it up automatically.
