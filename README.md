# Niraj Pingale — Portfolio V2

A responsive futuristic-dark developer portfolio built with React, Vite, Framer Motion and Lucide React.

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted folder in VS Code.
4. Open the terminal in that folder and run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Personalize before publishing

Search in `src/App.jsx` for `EDIT THIS` and update:
- Email address and social profile URLs.
- Education dates and current status.
- Project descriptions, GitHub URLs and live demo URLs.
- UROP/research title and description.
- Resume file path.

Place your PDF resume at `public/resume.pdf` to activate the Resume button.

## Deploy to Vercel

Push this project to a new GitHub repository, import that repository into Vercel, and use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

No environment variables are required.

## Notes

Project and profile links are intentionally easy to edit. Replace any placeholder links and verify all academic dates/details before publishing.
