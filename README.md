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

Update the `profile`, `projects`, `showcaseProjects`, `education`, and `experience` data in `src/App.jsx` with your own contact details and verified information. The detailed project showcase includes category filters; the full project directory lists the public GitHub repositories and can be filtered by search or language.

The showcase currently uses clearly labeled screenshot placeholders. Replace them with real project screenshots when available; do not present mockups as screenshots of the live projects.

The portfolio also includes an interactive command navigator, a static snapshot of selected public GitHub repositories (live contribution activity is linked to GitHub), and a “Currently Exploring” section. Its contact form opens an email draft; the Copy email button copies the address when clipboard access is available. There is no backend email delivery.

Certificate PDFs are stored in `public/certificates/`. Replace or remove those files and their entries in `src/App.jsx` if certificate details change. No resume PDF is included yet; the hero currently offers an email request instead of a download.

The contact form opens a prefilled email draft; the visitor must send it from their email app. The hero link currently lets visitors request a resume by email. When a PDF is ready, place it at `public/resume.pdf` and change that link in `src/App.jsx` to `/resume.pdf`.

The page title, search/social preview metadata, and description are in `index.html`. Add an Open Graph image there if you create a portfolio preview graphic.

## Deploy to Vercel

Push this project to a new GitHub repository, import that repository into Vercel, and use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

No environment variables are required.

## Notes

Project and profile links are intentionally easy to edit. Verify academic details, project descriptions, and live demo URLs before publishing.
