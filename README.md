# haomiaoshi.com

React, TypeScript, Vite and Tailwind CSS.

- Edit all text in `src/content.ts`.
- Add articles to `notes` in the same file; the Writing section appears once it has an entry.
- Change theme colors in `src/index.css`.
- Run locally with `npm install` and `npm run dev`.

Pushing to `main` builds the site and deploys it to Hostinger (`.github/workflows/deploy.yml`).

Required repository secrets: `HOSTINGER_SSH_HOST`, `HOSTINGER_SSH_USER`, `HOSTINGER_SSH_KEY`, `HOSTINGER_KNOWN_HOSTS`.
