# Idea → Business Crystallizer

A workbook for prolific thinkers who need to translate raw insights into structured, testable business hypotheses.

## Quick Start

```bash
cd idea-crystallizer-app
npm install
npm run dev
```

Opens at `http://localhost:3000`. Your data auto-saves to localStorage.

## Data Persistence

- **Auto-save**: All inputs save to browser localStorage automatically (500ms debounce)
- **Export**: Click "Export JSON" to download your work as a `.json` file
- **Import**: Click "Import" to load a previously exported file
- **Reset**: Clears all data (export first!)

## Iterating with Claude Code

This project is designed to be iterated on with Claude Code or any AI coding assistant. Some natural next steps:

- **Multi-idea portfolio**: Store multiple ideas, compare priority scores side by side
- **Iteration log**: Track how hypotheses evolve after each validation step
- **Adaptive validation playbook**: Different validation steps for service vs. product vs. platform
- **Print/PDF export**: Generate a clean summary document
- **Collaboration**: Share crystallized ideas with co-founders or advisors

## Project Structure

```
idea-crystallizer-app/
├── index.html              # Entry point
├── package.json            # Dependencies (React + Vite)
├── vite.config.js          # Dev server config
└── src/
    ├── main.jsx            # React mount
    └── IdeaCrystallizer.jsx # The entire app (single component for now)
```

## Build for Production

```bash
npm run build     # Outputs to /dist
npm run preview   # Preview the production build locally
```

The built files in `/dist` can be deployed to any static host (Vercel, Netlify, GitHub Pages, etc.) or simply opened locally.
