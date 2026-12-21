# Muhammad Yuter — work ledger

Personal portfolio, designed as a craftsman's ledger: paper, ink and one red pencil.
Hand-written HTML, CSS and JavaScript — no framework, no Tailwind, no build step needed locally.

- **Works** — every project as a numbered ledger entry (filter by kind, hover for a preview, click to open details and screenshots). Edit the `WORKS` array in `script.js` to add one.
- **Toolbox**, **Record**, **Write** — skills, history, contacts.
- Fonts: Instrument Serif, IBM Plex Mono, Caveat (Google Fonts).

Run locally:

```bash
python3 -m http.server 5173
```

## Deploying (Vercel)

If you still see `vite: command not found`, the project was left on the old **Vite** preset. After pushing this repo:

1. **Project → Settings → General → Build & Development**
2. Set **Framework Preset** to **Other** (or leave blank so `vercel.json` wins).
3. **Build Command** should be `npm run build` (or empty if you rely only on `vercel.json`).
4. **Output Directory** should be `dist`.

This repo includes `package.json` + `build-static.cjs` so the build only copies `index.html`, `style.css`, and `script.js` into `dist/`.

## Getting started

### Option 1: Open locally

1. Clone the repository (or download the folder).
2. Open `index.html` in a modern browser.

### Option 2: Local server (recommended)

Some browsers restrict certain APIs when opening files as `file://`. Use any static server, for example:

```bash
# Python 3
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080` (port may vary).

## Customisation

Content is driven by data objects at the top of **`script.js`**:

- **`SKILLS_DATA`** — categories, skill names, levels (0–100), Devicon class names
- **`PROJECTS_DATA`** — titles, tags, links, filter category (`web` | `ui` | `tool`)
- **`EXPERIENCE_DATA`** — roles, companies, dates, bullet points

Update **`index.html`** for your name, meta description, and section copy. Adjust look and feel in **`style.css`** (CSS variables are a good starting point).

## Project structure

```
Portfolio/
├── index.html    # Page structure & content
├── style.css     # Layout, themes, animations
├── script.js     # Data + interactivity (particles, nav, theme)
└── README.md
```

## Deployment

Push this repo to GitHub and enable **GitHub Pages** (Settings → Pages → deploy from `main`/`master` branch, root). Alternatively host the same files on **Netlify**, **Vercel**, or any static host.

## License

This project is open for personal use and learning. If you fork it, a star on the original repo is appreciated.

---

Built as a frontend developer portfolio template — fork, rebrand, and ship.
