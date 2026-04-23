ThatAspect.com — marketing website for **ThatAspect Ltd. Co.**

## Overview

- **Framework**: Next.js (App Router) + TypeScript + TailwindCSS
- **Purpose**: Investor-ready holding company website (Home, About, Portfolio, Services, Subsidiaries, Contact)
- **Contact form**: Uses Resend via a server action (requires `RESEND_API_KEY`)

## Local development

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Environment variables

- Copy `.env.example` to `.env.local` and fill values.
- **`RESEND_API_KEY`**: required to enable contact email sending

## Deploy

- Deploy on Vercel or any Node-compatible hosting.
- Set `RESEND_API_KEY` in the deployment environment.

## CI

GitHub Actions runs `lint` and `build` on pushes and pull requests.

## Project structure

- `app/`: routes and page composition
- `components/`: shared UI components
- `data/`: structured content for portfolio/services/subsidiaries/team
- `public/assets/`: brand assets (logo, OG image, favicon)
- `styles/`: design tokens

