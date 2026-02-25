# MD Spec Generator

A single-page React application that provides a user-friendly form interface for generating project specification markdown files. Each tab corresponds to a specification area (Git, Figma, Frontend, Backend, Cloud, QA) and upon submission, all filled-in specs are packaged into a zip file named `MDFiles_<datetime>.zip`.

## Features

- **Tabbed interface** — one tab per specification file (Git, Figma, Frontend, Backend, Cloud, QA)
- **Smart form controls** — dropdowns for single-option fields, checkboxes for multi-select, text inputs for free-form values
- **Conditional sections** — e.g., AWS/GCP/Azure fields appear only when the matching cloud provider is selected
- **Client-side generation** — no backend needed; everything runs in the browser
- **Zip download** — generates all 6 markdown files in a `MDFiles_<datetime>` folder inside a `.zip`
- **Cross-platform** — works on Windows, macOS, and Linux
- **Deployable** — to GitHub Pages, Vercel, Netlify, or any static hosting

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to GitHub Pages

1. Push the repo to GitHub.
2. Enable GitHub Pages in **Settings → Pages → Source: GitHub Actions**.
3. The included workflow at `.github/workflows/deploy.yml` will build and deploy on every push to `main`.

Or deploy manually:

```bash
npm run build
npm run deploy   # uses gh-pages package
```

## Deploy to Vercel / Netlify

Simply connect the repository. Both platforms auto-detect Vite projects:

- **Build command:** `npm run build`
- **Output directory:** `dist`

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | React 18 |
| Bundler | Vite 5 |
| Zip generation | JSZip |
| File download | FileSaver.js |
| Styling | Plain CSS (no external library) |

## Project Structure

```
md-generator/
├── src/
│   ├── components/
│   │   ├── FormRenderer.jsx    # Generic form renderer
│   │   └── FormRenderer.css
│   ├── tabs/
│   │   ├── gitTab.js           # Git schema + generator
│   │   ├── figmaTab.js         # Figma schema + generator
│   │   ├── frontendTab.js      # Frontend schema + generator
│   │   ├── backendTab.js       # Backend schema + generator
│   │   ├── cloudTab.js         # Cloud schema + generator
│   │   └── qaTab.js            # QA schema + generator
│   ├── utils/
│   │   └── download.js         # Zip + download logic
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## License

MIT
