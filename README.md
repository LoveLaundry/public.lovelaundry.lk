# Love Laundry

Official web application for **Love Laundry** — Hotel Linen Care, Commercial Laundry & Drop-off Points in Sri Lanka.

## Features

- **Theme System**: Crimson Red brand identity with WCAG AA compliant light & dark modes.
- **Bilingual Support**: English & Sinhala (`en` / `sin`) with instant runtime language switching.
- **Interactive UI & Motion**:
  - Parallax depth and GSAP scroll triggers
  - 3D perspective hover cards (`data-tilt`) & magnetic cursor attraction (`data-magnetic`)
  - Smooth scroll progress bar and ambient spotlight
  - Interactive map integration for drop-off locations
- **Tech Stack**: React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, GSAP, Lucide/Remix Icons.

## Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run test suite
npm test

# Build for production
npm run build
```

## Docker & VPS deployment

`Dockerfile`, `.dockerignore`, `docker-compose.yml` and `.env.example` are
provided. The image is a static nginx build of the site.

```bash
docker compose up -d --build
```

The site binds `127.0.0.1:${HTTP_PORT:-80}` → `80`; front it with a host
reverse proxy for TLS. GitHub Actions deploys on push to `main`:

- **Vercel** — when `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
  secrets are configured.
- **Any VPS** (Hostinger, AWS EC2, ...) — when `VPS_HOST`, `VPS_USER` and
  `VPS_SSH_KEY` secrets are set (`VPS_PORT` optional, default 22). The
  workflow rsyncs the repository to `VPS_DEPLOY_PATH` (variable, default
  `/opt/<repo>`) and runs `docker compose up -d --build --wait`. The server
  needs Docker Engine + the Compose plugin.


---
BEYOND Software Creation by T.D Rasindu Dulshan Siriwardhana
