# Abdulbasit Portfolio

Next.js 15 (App Router), Tailwind CSS, framer-motion, lucide-react.

## Run locally

```bash
npm install
npm run dev
```

## Verify before deploying

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy

1. Push this folder to a new GitHub repository.
2. Import the repository in Vercel. The Next.js preset needs no extra settings.
3. Add the domain `www.abdulbasitabubakar.cv` under Project Settings, Domains.

## Where to edit things

All projects, services, insights, socials and page copy live in `src/data/portfolio.ts`.

To add a real screenshot to a project:

1. Save the image as `public/images/work/<project-slug>.webp` (lowercase, hyphenated).
2. In `src/data/portfolio.ts`, add `image: "/images/work/<project-slug>.webp"` to that project.

Projects without an image show a clean editorial placeholder card.

## Routes

`/`, `/work`, `/services`, `/about`, `/insights`, `/contact`, `/executive-cv`
